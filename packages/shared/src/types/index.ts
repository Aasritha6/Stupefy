/** Top-level user configuration for a Stupefy static site. */
export interface StupefyConfig {
  /** Site title displayed in templates, RSS, and SEO metadata. */
  title: string;
  /** Optional site description. */
  description?: string;
  /** Canonical base URL (e.g. "https://example.com"). */
  url?: string;
  /** Directory containing Markdown content relative to the project root. */
  contentDir: string;
  /** Directory where built static files are written. */
  outputDir: string;
  /** Directory containing static assets (CSS, JS, images). */
  assetsDir: string;
  /** Active theme name or path. */
  theme: string;
  /** Number of articles per paginated listing page. */
  postsPerPage: number;
  /** Whether draft documents are included in builds. */
  includeDrafts?: boolean;
  /** Primary navigation menu items. */
  navigation?: Array<{ label: string; url: string }>;
  /** Custom theme variables exposed as CSS custom properties. */
  themeConfig?: Record<string, string>;
}

/** Normalized representation of a Markdown post or static page. */
export interface ContentDocument {
  /** Deterministic unique document identifier. */
  id: string;
  /** Content classification. */
  type: "post" | "page";
  /** Document title from frontmatter or fallback. */
  title: string;
  /** URL-safe slug. */
  slug: string;
  /** Raw Markdown body (without frontmatter). */
  content: string;
  /** Rendered HTML body produced by the Markdown pipeline. */
  html?: string;
  /** Publication date for chronological sorting and feeds. */
  date?: Date;
  /** Tags associated with the document. */
  tags?: string[];
  /** Categories associated with the document. */
  categories?: string[];
  /** Whether the document is excluded from production builds by default. */
  draft?: boolean;
  /** Resolved permalink URL (e.g. "/posts/my-article/"). */
  permalink?: string;
  /** Source Markdown file path. */
  sourcePath?: string;
  /** Target output HTML path inside outputDir. */
  outputPath?: string;
  /** Optional layout template override from frontmatter. */
  layout?: string;
  /** Arbitrary frontmatter metadata. */
  metadata: Record<string, unknown>;
}

/** Shared state passed across stages of a single SSG build run. */
export interface BuildContext {
  /** Absolute path to the project root. */
  rootDir: string;
  /** Validated configuration for this build. */
  config: StupefyConfig;
  /** Discovered and processed content documents. */
  documents: ContentDocument[];
  /** Whether this build is running in development/watch mode. */
  isDev: boolean;
  /** Build start timestamp in milliseconds. */
  startedAt: number;
}

/** Summary returned by the build orchestrator and consumed by the CLI. */
export interface BuildResult {
  /** Whether the build completed without fatal errors. */
  success: boolean;
  /** Total number of HTML pages generated. */
  pagesGenerated: number;
  /** Total number of static assets copied. */
  assetsCopied: number;
  /** Non-fatal warnings emitted during the build. */
  warnings: string[];
  /** Fatal or stage errors recorded during the build. */
  errors: string[];
  /** Total build duration in milliseconds. */
  duration: number;
}

/** Theme metadata and layout locations loaded from a theme directory. */
export interface Theme {
  /** Theme identifier. */
  name: string;
  /** Absolute path to the theme root directory. */
  rootDir: string;
  /** Absolute path to the layouts directory. */
  layoutsDir: string;
  /** Absolute path to the partials directory. */
  partialsDir: string;
  /** Optional path to theme static assets. */
  assetsDir?: string;
  /** Default layout filenames by page kind. */
  defaultLayouts: {
    home: string;
    post: string;
    page: string;
    notFound?: string;
  };
}

/** Context object passed into every Nunjucks template render. */
export interface TemplateContext {
  /** Global site metadata and navigation. */
  site: {
    title: string;
    description?: string;
    url?: string;
    navigation?: Array<{ label: string; url: string }>;
    themeConfig?: Record<string, string>;
  };
  /** Document currently being rendered. */
  page: ContentDocument;
  /** Rendered HTML body for the current document. */
  content: string;
  /** Published collections available to listing and navigation templates. */
  collections?: {
    posts: ContentDocument[];
    pages: ContentDocument[];
    tags: Record<string, ContentDocument[]>;
    categories: Record<string, ContentDocument[]>;
  };
}

/** Result returned by the Markdown processor. */
export interface MarkdownProcessResult {
  /** Rendered HTML string. */
  html: string;
  /** Extracted headings for table-of-contents generation. */
  headings?: Array<{ depth: number; text: string; id: string }>;
  /** Non-fatal processing warnings. */
  warnings: string[];
}

/** Contract implemented by @stupefy/markdown. */
export interface MarkdownProcessor {
  /** Parse Markdown and transform it into HTML. */
  process(markdown: string, sourcePath?: string): Promise<MarkdownProcessResult>;
}

/** Contract implemented by @stupefy/renderer. */
export interface Renderer {
  /** Render a layout template with the supplied template context. */
  renderPage(layout: string, context: TemplateContext): Promise<string>;
}
