import {
  convertMarkdownToLexical,
  editorConfigFactory,
} from '@payloadcms/richtext-lexical';
import type {
  DefaultTypedEditorState,
  LexicalRichTextAdapter,
  SanitizedServerEditorConfig,
} from '@payloadcms/richtext-lexical';
import type { SanitizedConfig } from 'payload';

// Builds a minimal lexical richText document from plain-text paragraphs. A
// Payload `richText` value is a lexical JSON tree (`{ root: { ... } }`), never a
// plain string — seed content and field `defaultValue`s use this helper so the
// shape always matches what the admin's lexical editor reads and writes.
//
//   lexicalDoc('First paragraph.', 'Second paragraph.')
export function lexicalDoc(...paragraphs: string[]): DefaultTypedEditorState {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        textFormat: 0,
        children: [
          {
            type: 'text',
            text,
            format: 0,
            detail: 0,
            mode: 'normal',
            style: '',
            version: 1,
          },
        ],
      })),
    },
  } as DefaultTypedEditorState;
}

// Resolve the editor config the markdown→Lexical converter needs. Built once per
// seed run (it's the expensive part) and reused across every `markdownDoc` call.
// Uses the app's own editor, so markdown converts to the blocks it registers
// (images: src/payload/richText.ts).
export async function markdownEditorConfig(
  config: SanitizedConfig,
): Promise<SanitizedServerEditorConfig> {
  const editor = config.editor as Partial<LexicalRichTextAdapter> | undefined;
  return editor?.editorConfig ?? editorConfigFactory.default({ config });
}

// An inline markdown image and the spaces beside it. A linked image
// (`[![alt](src)](href)`) is skipped: splitting it would break the link.
const MARKDOWN_IMAGE =
  /[ \t]*((?<!\[)!\[[^\]]*\]\(\s*<?[^\s)>]+>?(?:\s+"[^"]*")?\s*\))[ \t]*/g;
const CODE_FENCE = /^\s{0,3}(?:```|~~~)/;
// List items, quotes, tables and headings keep their images inline.
const STRUCTURED_LINE = /^\s*(?:[-*+]\s|\d+[.)]\s|>|\||#)/;

// The converter joins soft-wrapped lines into one paragraph before matching,
// so an image only becomes an image block when blank lines surround it.
export function isolateMarkdownImages(markdown: string): string {
  let inFence = false;
  return markdown
    .split('\n')
    .map((line) => {
      if (CODE_FENCE.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence || STRUCTURED_LINE.test(line)) return line;
      return line.replace(MARKDOWN_IMAGE, (_, image) => `\n\n${image}\n\n`);
    })
    .join('\n');
}

// Convert a long-form markdown string into a Lexical richText document, so seed
// content can be authored as markdown (headings, lists, quotes, links, bold, images)
// rather than hand-built node trees — `lexicalDoc` only carries plain-text
// paragraphs and silently drops every other markdown construct. Runs at seed
// time; the admin still stores/edits real Lexical, so it round-trips on re-seed.
export function markdownDoc(
  editorConfig: SanitizedServerEditorConfig,
  markdown: string,
): DefaultTypedEditorState {
  return convertMarkdownToLexical({
    editorConfig,
    markdown: isolateMarkdownImages(markdown),
  }) as unknown as DefaultTypedEditorState;
}
