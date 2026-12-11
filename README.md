# Stupefy

**Write in Markdown. Publish beautifully.**

A modular, Markdown-first static site generator built in TypeScript and Node.js during **OpenCode '26** (13 December 2026 – 17 January 2027) and maintained beyond it.

## Quickstart (Local Development)

> **Prerequisites:** Node.js (Active or Maintenance LTS, see `.nvmrc`) and `pnpm`.

```bash
git clone https://github.com/<ORG>/Stupefy.git
cd Stupefy
pnpm install
pnpm build
pnpm test
```

Run the CLI locally from the workspace once implemented:

```bash
pnpm --filter @stupefy/cli exec stupefy --help
```

## Architecture & Docs

- [Architecture Overview](docs/architecture.md)
- [Getting Started](docs/getting-started.md)
- [Configuration Reference](docs/configuration.md)
- [Contributing Guide](CONTRIBUTING.md)

## Packages

| Package               | Responsibility                                                            |
| --------------------- | ------------------------------------------------------------------------- |
| `@stupefy/cli`        | Command-line interface (`init`, `build`, `dev`)                           |
| `@stupefy/core`       | Configuration, content discovery, URLs, assets, build orchestrator        |
| `@stupefy/markdown`   | Unified/remark/rehype Markdown pipeline, frontmatter, syntax highlighting |
| `@stupefy/renderer`   | Nunjucks template engine, layouts, partials                               |
| `@stupefy/dev-server` | Local HTTP server, Chokidar file watcher, WebSocket live reload           |
| `@stupefy/shared`     | Shared TypeScript interfaces, constants, and utilities                    |

## License

[MIT](LICENSE)
