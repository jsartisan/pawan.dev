// Blog posts live as Markdown in `content/blog/<slug>.md` and are rendered at
// build time. Besides plain Markdown, a post can use two tags:
//
//   <Sandpack template="vanilla" previewOnly>   a live HTML/CSS/JS demo; its
//   ```lang filename [active]                    fenced blocks are the files
//   ...
//   ```
//   </Sandpack>
//
//   <Callout title="..." variant="info">...</Callout>   an aside box
//
// The tag names match the ones the posts were first written with.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Marked, type Tokens } from 'marked';
import { codeToHtml } from 'shiki';

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
};

export type DemoFile = {
  name: string;
  language: string;
  code: string;
  /** The file's code, syntax highlighted, as HTML. */
  html: string;
  active: boolean;
  /** Part of the demo, but not shown as a tab. */
  hidden: boolean;
};

/**
 * A demo frame's height, measured by `pnpm measure:demos`: at a phone width
 * (the post column at 342px) and at the full column width (624px).
 */
export type DemoHeight = { narrow: number; wide: number };

export type PostBlock =
  | { type: 'html'; html: string }
  | {
      type: 'demo';
      /** Changes whenever the demo's files change. */
      id: string;
      previewOnly: boolean;
      files: DemoFile[];
      height?: DemoHeight;
    }
  | { type: 'callout'; title?: string; blocks: PostBlock[] };

export type Post = PostMeta & { blocks: PostBlock[] };

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');
const DEMO_HEIGHTS_FILE = path.join(CONTENT_DIR, 'demo-heights.json');

// A demo's frame only learns its content height once the demo has run in the
// browser. Measured heights let the server render each frame at that height
// from the start, so nothing around it moves when it loads. A demo that was
// changed or added since the last measurement has no entry and falls back to
// a default height until `pnpm measure:demos` is run again.
function demoHeights(): Record<string, DemoHeight> {
  if (!fs.existsSync(DEMO_HEIGHTS_FILE)) return {};
  return JSON.parse(fs.readFileSync(DEMO_HEIGHTS_FILE, 'utf-8'));
}

function demoId(previewOnly: boolean, files: DemoFile[]) {
  const hash = createHash('sha256').update(String(previewOnly));
  for (const f of files) hash.update(`\0${f.name}\0${f.code}`);
  return hash.digest('hex').slice(0, 12);
}

function parseFrontmatter(raw: string) {
  const match = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/.exec(raw);
  if (!match) return { meta: {} as Record<string, string>, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    meta[line.slice(0, colon).trim()] = line
      .slice(colon + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
  }
  return { meta, body: match[2] };
}

function toMeta(slug: string, meta: Record<string, string>): PostMeta {
  return {
    slug,
    title: meta.title || 'Untitled',
    date: meta.date || '',
    description: meta.description || '',
  };
}

function slugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''));
}

function read(slug: string) {
  const file = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  return parseFrontmatter(fs.readFileSync(file, 'utf-8'));
}

export function getAllPosts(): PostMeta[] {
  return slugs()
    .map((slug) => toMeta(slug, read(slug)!.meta))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getAllSlugs(): string[] {
  return slugs();
}

export function formatPostDate(date: string, month: 'short' | 'long') {
  if (!date) return '';
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    month,
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const LANGUAGE_ALIASES: Record<string, string> = { '': 'text', txt: 'text' };

async function highlight(code: string, language: string) {
  const lang = LANGUAGE_ALIASES[language] ?? language;
  const options = {
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
  } as const;
  try {
    return await codeToHtml(code, { ...options, lang });
  } catch {
    return codeToHtml(code, { ...options, lang: 'text' });
  }
}

/** Language to highlight a demo file with, from its file name. */
function languageOf(name: string, fallback: string) {
  const ext = name.split('.').pop() ?? '';
  return (
    { html: 'html', css: 'css', js: 'js', ts: 'ts', jsx: 'jsx', tsx: 'tsx' }[
      ext
    ] ?? fallback
  );
}

type CodeToken = Tokens.Code & { highlighted?: string };

const markdown = new Marked({
  gfm: true,
  async: true,
  // Highlight fenced code before rendering (shiki is async).
  async walkTokens(token) {
    if (token.type !== 'code') return;
    const code = token as CodeToken;
    code.highlighted = await highlight(
      code.text,
      (code.lang ?? '').split(/\s+/)[0],
    );
  },
  renderer: {
    code(token) {
      return (token as CodeToken).highlighted ?? false;
    },
  },
});

function renderMarkdown(source: string): Promise<string> {
  return markdown.parse(source, { async: true });
}

async function parseDemo(inner: string): Promise<DemoFile[]> {
  const files: DemoFile[] = [];
  const fence = /```(\w*)\s+(\S+)((?:[ \t]+\w+)*)[ \t]*\n([\s\S]*?)```/g;
  for (const match of inner.matchAll(fence)) {
    const [, lang, name, flags, code] = match;
    const language = languageOf(name, lang);
    const trimmed = code.replace(/\s+$/, '');
    files.push({
      name: name.replace(/^\//, ''),
      language,
      code: trimmed,
      html: await highlight(trimmed, language),
      active: /\bactive\b/.test(flags),
      hidden: /\bhidden\b/.test(flags),
    });
  }
  return files;
}

const TAG = /<(Sandpack|Callout)\b([^>]*)>([\s\S]*?)<\/\1>/g;

function attribute(attrs: string, name: string) {
  const match = new RegExp(`${name}=(?:"([^"]*)"|'([^']*)')`).exec(attrs);
  return match?.[1] ?? match?.[2];
}

async function toBlocks(
  body: string,
  heights: Record<string, DemoHeight>,
): Promise<PostBlock[]> {
  const blocks: PostBlock[] = [];
  let last = 0;
  for (const match of body.matchAll(TAG)) {
    const [whole, tag, attrs, inner] = match;
    const before = body.slice(last, match.index);
    if (before.trim())
      blocks.push({ type: 'html', html: await renderMarkdown(before) });
    if (tag === 'Sandpack') {
      const previewOnly = /\bpreviewOnly\b/.test(attrs);
      const files = await parseDemo(inner);
      const id = demoId(previewOnly, files);
      blocks.push({
        type: 'demo',
        id,
        previewOnly,
        files,
        height: heights[id],
      });
    } else {
      blocks.push({
        type: 'callout',
        title: attribute(attrs, 'title'),
        // A callout can hold a demo, so its body is parsed like a post.
        blocks: await toBlocks(inner.trim(), heights),
      });
    }
    last = match.index + whole.length;
  }
  const rest = body.slice(last);
  if (rest.trim())
    blocks.push({ type: 'html', html: await renderMarkdown(rest) });
  return blocks;
}

export async function getPost(slug: string): Promise<Post | null> {
  const parsed = read(slug);
  if (!parsed) return null;
  return {
    ...toMeta(slug, parsed.meta),
    blocks: await toBlocks(parsed.body, demoHeights()),
  };
}
