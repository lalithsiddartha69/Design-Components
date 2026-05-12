import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

function getArg(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index === -1 || index === process.argv.length - 1) return fallback;
  return process.argv[index + 1];
}

const sourceDir = path.resolve(projectRoot, getArg("--src", "src/Components"));
const outputFile = path.resolve(projectRoot, getArg("--out", "registry/components.json"));

const VALID_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx"]);

async function getFilesRecursively(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await getFilesRecursively(absolute)));
      continue;
    }

    const ext = path.extname(entry.name);
    if (VALID_EXTENSIONS.has(ext)) {
      files.push(absolute);
    }
  }

  return files;
}

function uniqueSorted(values) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function extractExports(source) {
  const names = [];
  let hasDefault = false;

  const namedDeclaration =
    /export\s+(?:const|let|var|function|class|type|interface|enum)\s+([A-Za-z0-9_]+)/g;
  let match;
  while ((match = namedDeclaration.exec(source)) !== null) {
    names.push(match[1]);
  }

  const namedList = /export\s*\{([^}]+)\}/g;
  while ((match = namedList.exec(source)) !== null) {
    const specifiers = match[1]
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const aliasMatch = part.match(/^(.+?)\s+as\s+(.+)$/);
        return aliasMatch ? aliasMatch[2].trim() : part;
      });
    names.push(...specifiers);
  }

  hasDefault = /\bexport\s+default\b/.test(source);

  return {
    named: uniqueSorted(names),
    hasDefault,
  };
}

function extractImports(source) {
  const imports = [];
  const importRegex = /from\s+["']([^"']+)["']/g;
  let match;

  while ((match = importRegex.exec(source)) !== null) {
    imports.push(match[1]);
  }

  return uniqueSorted(imports);
}

function detectKind(relativePath) {
  const normalized = relativePath.replace(/\\/g, "/");
  if (normalized.includes("/lib/")) return "utility";
  return "component";
}

async function buildRegistry() {
  try {
    await fs.access(sourceDir);
  } catch {
    throw new Error(`Source directory not found: ${sourceDir}`);
  }

  const files = await getFilesRecursively(sourceDir);
  const components = [];

  for (const file of files) {
    const relativeToSource = path.relative(sourceDir, file).replace(/\\/g, "/");
    if (/^index\.(ts|tsx|js|jsx)$/.test(relativeToSource)) {
      continue;
    }

    const relativePath = path.relative(projectRoot, file).replace(/\\/g, "/");
    const source = await fs.readFile(file, "utf8");
    const { named, hasDefault } = extractExports(source);
    const imports = extractImports(source);
    const name = path.basename(file, path.extname(file));

    components.push({
      name,
      kind: detectKind(relativePath),
      path: relativePath,
      exports: {
        named,
        default: hasDefault,
      },
      imports,
    });
  }

  components.sort((a, b) => a.path.localeCompare(b.path));

  const registry = {
    generatedAt: new Date().toISOString(),
    sourceDir: path.relative(projectRoot, sourceDir).replace(/\\/g, "/"),
    total: components.length,
    components,
  };

  await fs.mkdir(path.dirname(outputFile), { recursive: true });
  await fs.writeFile(outputFile, JSON.stringify(registry, null, 2), "utf8");

  console.log(`Registry created at: ${path.relative(projectRoot, outputFile).replace(/\\/g, "/")}`);
  console.log(`Components indexed: ${components.length}`);
}

buildRegistry().catch((error) => {
  console.error("Failed to build registry.");
  console.error(error.message);
  process.exit(1);
});
