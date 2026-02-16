import { SandpackFile } from "@codesandbox/sandpack-react";

import type { SupportedTemplates } from "~/shared/config/sandpack";

export type ParsedSandpackBlock = {
  template: SupportedTemplates;
  files: Record<string, SandpackFile>;
};

export type ContentBlock =
  | { type: "text"; content: string }
  | { type: "sandpack"; data: ParsedSandpackBlock }
  | { type: "suggestions"; items: string[] };

/**
 * Parses markdown content to extract Sandpack blocks.
 *
 * Supports the following format:
 * ```
 * <Sandpack template="vanilla">
 * ```css styles.css
 * .container { color: red; }
 * ```
 *
 * ```js index.js active
 * console.log('hello');
 * ```
 * </Sandpack>
 * ```
 *
 * Code block syntax: ```language filename modifier
 * - language: html, css, js, tsx, vue, etc.
 * - filename: the file path (e.g., index.html, styles.css, App.tsx)
 * - modifier: optional (active, hidden, or readOnly)
 */
export function parseSandpackBlocks(markdown: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];

  // Regex to match <Sandpack template="...">...</Sandpack> blocks
  const sandpackRegex = /<Sandpack\s+template=["']([^"']+)["']\s*>([\s\S]*?)<\/Sandpack>/g;

  let lastIndex = 0;
  let match;

  while ((match = sandpackRegex.exec(markdown)) !== null) {
    // Add text before the Sandpack block
    if (match.index > lastIndex) {
      const textContent = markdown.slice(lastIndex, match.index);
      if (textContent.trim()) {
        blocks.push({ type: "text", content: textContent });
      }
    }

    const template = match[1] as SupportedTemplates;
    const sandpackContent = match[2];

    // Parse code blocks within the Sandpack block
    const files = parseCodeBlocks(sandpackContent);

    blocks.push({
      type: "sandpack",
      data: { template, files },
    });

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text after the last Sandpack block
  if (lastIndex < markdown.length) {
    const textContent = markdown.slice(lastIndex);
    if (textContent.trim()) {
      blocks.push({ type: "text", content: textContent });
    }
  }

  // If no Sandpack blocks found, return the entire content as text
  if (blocks.length === 0 && markdown.trim()) {
    blocks.push({ type: "text", content: markdown });
  }

  // Second pass: extract <Suggestions> blocks from text blocks
  return extractSuggestionsFromBlocks(blocks);
}

/**
 * Parses code blocks within a Sandpack block content.
 * Supports: ```language filename modifier
 * Example: ```html index.html or ```css styles.css active
 */
function parseCodeBlocks(content: string): Record<string, SandpackFile> {
  const files: Record<string, SandpackFile> = {};

  // Match code blocks with language, filename, and optional modifier
  // Format: ```language filename modifier
  // Example: ```js index.js or ```css styles.css active
  const codeBlockRegex = /```(\w+)\s+(\S+)(?:\s+(\w+))?\s*\n([\s\S]*?)```/g;

  let match;
  while ((match = codeBlockRegex.exec(content)) !== null) {
    const filename = match[2]; // The filename (e.g., "index.js")
    const modifier = match[3] || ""; // Optional modifier (e.g., "active", "hidden", "readOnly")
    const code = match[4];

    // Ensure filename starts with /
    const filePath = filename.startsWith("/") ? filename : `/${filename}`;

    // Check modifier
    const hidden = modifier === "hidden";
    const active = modifier === "active";
    const readOnly = modifier === "readOnly";

    files[filePath] = {
      code: code.trimEnd(),
      ...(hidden && { hidden }),
      ...(active && { active }),
      ...(readOnly && { readOnly }),
    };
  }

  return files;
}

/**
 * Extracts <Suggestions> blocks from text content blocks.
 * Completed <Suggestions>...</Suggestions> tags become suggestion blocks.
 * Incomplete/streaming tags are stripped from text to avoid flashing raw tags.
 */
function extractSuggestionsFromBlocks(blocks: ContentBlock[]): ContentBlock[] {
  const result: ContentBlock[] = [];
  const suggestionsRegex = /<Suggestions>\s*([\s\S]*?)\s*<\/Suggestions>/g;

  for (const block of blocks) {
    if (block.type !== "text") {
      result.push(block);
      continue;
    }

    const text = block.content;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    suggestionsRegex.lastIndex = 0;
    while ((match = suggestionsRegex.exec(text)) !== null) {
      // Add text before the Suggestions block
      if (match.index > lastIndex) {
        const before = text.slice(lastIndex, match.index);
        if (before.trim()) {
          result.push({ type: "text", content: before });
        }
      }

      // Parse suggestion items (lines starting with "- ")
      const items = match[1]
        .split("\n")
        .map((line: string) => line.replace(/^-\s*/, "").trim())
        .filter(Boolean);

      if (items.length > 0) {
        result.push({ type: "suggestions", items });
      }

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text, stripping any incomplete <Suggestions> tag
    if (lastIndex < text.length) {
      const remaining = stripIncompleteSuggestionsTag(text.slice(lastIndex));
      if (remaining.trim()) {
        result.push({ type: "text", content: remaining });
      }
    } else if (lastIndex === 0) {
      // No complete suggestions found — strip any incomplete opening tag
      const cleaned = stripIncompleteSuggestionsTag(text);
      if (cleaned.trim()) {
        result.push({ type: "text", content: cleaned });
      }
    }
  }

  return result;
}

/**
 * Strips incomplete <Suggestions> tags that appear during streaming.
 * Matches partial opening tags like "<Suggest", "<Suggestions>", and
 * incomplete content that hasn't been closed yet.
 */
function stripIncompleteSuggestionsTag(text: string): string {
  // Remove an incomplete <Suggestions> block at the end (opened but not closed)
  return text.replace(/<Suggestions>[\s\S]*$/, "").replace(/<Suggest[a-z]*\s*$/, "");
}

/**
 * Extracts suggestion items from markdown content.
 * Returns an empty array if no complete <Suggestions> block is found.
 */
export function extractSuggestions(markdown: string): string[] {
  const match = /<Suggestions>\s*([\s\S]*?)\s*<\/Suggestions>/.exec(markdown);
  if (!match) return [];
  return match[1]
    .split("\n")
    .map((line: string) => line.replace(/^-\s*/, "").trim())
    .filter(Boolean);
}

/**
 * Checks if content contains any Sandpack blocks
 */
export function hasSandpackBlocks(markdown: string): boolean {
  return /<Sandpack\s+template=["'][^"']+["']\s*>/.test(markdown);
}
