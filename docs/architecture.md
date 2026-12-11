# Architecture Overview

Stupefy is structured as a modular `pnpm` monorepo with strict package boundaries enforced via ESLint and shared contracts defined in `@stupefy/shared`.

## 1. Overall Architecture

```mermaid
flowchart TD
  CLI["@stupefy/cli"] --> Core["@stupefy/core"]
  CLI --> DevServer["@stupefy/dev-server"]
  DevServer --> Core
  Core --> Markdown["@stupefy/markdown"]
  Core --> Renderer["@stupefy/renderer"]
  CLI --> Shared["@stupefy/shared"]
  DevServer --> Shared
  Core --> Shared
  Markdown --> Shared
  Renderer --> Shared
  Themes["themes/default (Nunjucks + CSS)"] -.-> Renderer
```

**Boundary rules:**

- `@stupefy/core` never imports from `@stupefy/cli`.
- `@stupefy/markdown` and `@stupefy/renderer` never import from each other.
- `@stupefy/shared` has zero dependencies on other workspace packages.

## 2. Content Processing Pipeline

```mermaid
flowchart LR
  Discover["Content Discovery (fast-glob)"] --> Frontmatter["Frontmatter Extraction (gray-matter)"]
  Frontmatter --> Filter["Draft Filtering & Type Classification"]
  Filter --> Parse["Markdown to MD-AST (unified + remark-parse + remark-gfm)"]
  Parse --> Transform["HTML-AST & Syntax Highlighting (remark-rehype + Shiki)"]
  Transform --> Output["HTML Body + Headings + Warnings"]
```

## 3. Build Lifecycle

```mermaid
flowchart TD
  Config["1. Load & Validate Config (cosmiconfig + zod)"] --> Discovery["2. Discover Markdown & Assets"]
  Discovery --> Metadata["3. Extract Frontmatter & Classify Posts/Pages"]
  Metadata --> Markdown["4. Convert Markdown to HTML"]
  Markdown --> Collections["5. Build Collections (Posts, Tags, Categories)"]
  Collections --> URLs["6. Generate Permalinks & Output Paths"]
  URLs --> Render["7. Render Layouts & Partials (Nunjucks)"]
  Render --> Write["8. Write Output HTML, Copy Static Assets, Emit SEO/RSS"]
  Write --> Report["9. Return BuildResult"]
```

## 4. Theme Rendering Flow

```mermaid
flowchart TD
  Doc["ContentDocument"] --> LayoutResolve["Resolve Layout (frontmatter.layout -> type default)"]
  LayoutResolve --> Context["Assemble TemplateContext (site, page, content, collections)"]
  Context --> Nunjucks["Nunjucks Engine (base layout inheritance + partials)"]
  Nunjucks --> SafeHTML["Safe Escaping Defaults"]
  SafeHTML --> HTML["Final HTML Page"]
```

## 5. Development Server Flow

```mermaid
sequenceDiagram
  participant User as Author
  participant Watcher as Chokidar Watcher
  participant Core as Core Build Orchestrator
  participant HTTP as Node HTTP Server
  participant Browser as Browser Client (ws)

  Core->>HTTP: Initial build written to outputDir
  Browser->>HTTP: GET / (serves HTML + dev reload client)
  Browser->>HTTP: WebSocket connect
  User->>Watcher: Edit Markdown / template / asset
  Watcher->>Core: Debounced rebuild trigger
  Core-->>HTTP: Updated outputDir
  HTTP-->>Browser: Reload notification via WebSocket
  Browser->>HTTP: Reload page
```
