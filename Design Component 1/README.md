# Axios Components + CLI

This package lets you:

1. Keep your components in one place
2. Publish them to npm
3. Pull a component into any project using a CLI command

## CLI commands

List available items from the registry:

```bash
axios-cli list
```

Add a component to your current project:

```bash
axios-cli add card
```

Add to a custom folder:

```bash
axios-cli add card --out src/components
```

Overwrite existing files:

```bash
axios-cli add card --out src/components --force
```

## Local testing

From this repo:

```bash
npm run cli:list
npm run cli:add -- card --out __tmp
```

## Publish to npm

1. Update the package name in `package.json` to your unique npm name.
2. Login:

```bash
npm login
```

3. Publish:

```bash
npm publish --access public
```

4. Use from anywhere:

```bash
npx <your-package-name> list
npx <your-package-name> add card
```

Note: `registry/components.json` is the source of truth for what the CLI can install.
