#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageRoot = path.resolve(__dirname, "..");
const registryFile = path.join(packageRoot, "registry", "components.json");

const HELP_TEXT = `
Usage:
  axios-cli list
  axios-cli add <name> [--out <folder>] [--force]

Examples:
  axios-cli list
  axios-cli add card
  axios-cli add card --out Components
  axios-cli add card --out src/components --force
`;

function toPosix(value) {
  return value.replace(/\\/g, "/");
}

function normalizeName(value) {
  return value.toLowerCase().replace(/[\s_-]/g, "");
}

function parseFlagValue(args, flag) {
  const index = args.indexOf(flag);
  if (index === -1) return undefined;
  if (index === args.length - 1) {
    throw new Error(`Missing value for ${flag}`);
  }
  return args[index + 1];
}

async function loadRegistry() {
  const raw = await fs.readFile(registryFile, "utf8");
  const parsed = JSON.parse(raw);
  if (!parsed || !Array.isArray(parsed.components)) {
    throw new Error("Registry format is invalid.");
  }
  return parsed;
}

function buildComponentMap(registry) {
  const map = new Map();
  for (const component of registry.components) {
    map.set(toPosix(component.path), component);
  }
  return map;
}

function resolveRelativeImport(fromPath, importValue, componentMap) {
  const fromDirectory = path.posix.dirname(fromPath);
  const base = path.posix.normalize(path.posix.join(fromDirectory, importValue));
  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    `${base}.js`,
    `${base}.jsx`,
    `${base}/index.ts`,
    `${base}/index.tsx`,
    `${base}/index.js`,
    `${base}/index.jsx`,
  ];

  for (const candidate of candidates) {
    if (componentMap.has(candidate)) {
      return candidate;
    }
  }

  return null;
}

function collectRequiredFiles(startPath, componentMap) {
  const selected = new Set();

  function walk(componentPath) {
    if (selected.has(componentPath)) return;

    selected.add(componentPath);
    const component = componentMap.get(componentPath);
    if (!component) return;

    for (const importValue of component.imports || []) {
      if (!importValue.startsWith(".")) continue;
      const resolvedPath = resolveRelativeImport(componentPath, importValue, componentMap);
      if (resolvedPath) walk(resolvedPath);
    }
  }

  walk(startPath);
  return [...selected];
}

function findComponent(registry, requestedName) {
  const target = normalizeName(requestedName);
  return registry.components.find((component) => {
    const byName = normalizeName(component.name) === target;
    const fileBaseName = normalizeName(path.basename(component.path, path.extname(component.path))) === target;
    return byName || fileBaseName;
  });
}

function printList(registry) {
  console.log(`Available items (${registry.total}):`);
  for (const component of registry.components) {
    console.log(`- ${component.name} (${component.kind}) -> ${component.path}`);
  }
}

async function copyFiles(pathsToCopy, sourceDir, outDir, force) {
  const copied = [];
  const skipped = [];

  for (const filePath of pathsToCopy) {
    const relativeToSource = path.posix.relative(sourceDir, filePath);
    if (relativeToSource.startsWith("..")) {
      throw new Error(`Cannot place file outside source root: ${filePath}`);
    }

    const sourceAbsolute = path.resolve(packageRoot, ...filePath.split("/"));
    const targetAbsolute = path.resolve(process.cwd(), outDir, ...relativeToSource.split("/"));

    await fs.mkdir(path.dirname(targetAbsolute), { recursive: true });

    let exists = false;
    try {
      await fs.access(targetAbsolute);
      exists = true;
    } catch {
      exists = false;
    }

    if (exists && !force) {
      skipped.push(targetAbsolute);
      continue;
    }

    await fs.copyFile(sourceAbsolute, targetAbsolute);
    copied.push(targetAbsolute);
  }

  return { copied, skipped };
}

async function run() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === "-h" || command === "--help" || command === "help") {
    console.log(HELP_TEXT.trim());
    return;
  }

  const registry = await loadRegistry();

  if (command === "list") {
    printList(registry);
    return;
  }

  if (command === "add") {
    const requestedName = args[1];
    if (!requestedName || requestedName.startsWith("-")) {
      throw new Error("Please provide a component name. Example: axios-cli add card");
    }

    const outDir = parseFlagValue(args, "--out") || registry.sourceDir || "Components";
    const force = args.includes("--force");
    const selectedComponent = findComponent(registry, requestedName);

    if (!selectedComponent) {
      const available = registry.components.map((item) => item.name).join(", ");
      throw new Error(`Component "${requestedName}" not found. Available: ${available}`);
    }

    const componentMap = buildComponentMap(registry);
    const filesToCopy = collectRequiredFiles(toPosix(selectedComponent.path), componentMap);
    const { copied, skipped } = await copyFiles(
      filesToCopy,
      toPosix(registry.sourceDir || "Components"),
      outDir,
      force
    );

    console.log(`Installed "${selectedComponent.name}" into ${outDir}`);
    if (copied.length > 0) {
      console.log("Created files:");
      for (const file of copied) {
        console.log(`- ${path.relative(process.cwd(), file)}`);
      }
    }
    if (skipped.length > 0) {
      console.log("Skipped existing files:");
      for (const file of skipped) {
        console.log(`- ${path.relative(process.cwd(), file)}`);
      }
      console.log("Tip: use --force to overwrite existing files.");
    }
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

run().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});
