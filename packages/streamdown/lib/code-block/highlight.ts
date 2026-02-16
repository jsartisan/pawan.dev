import type { BundledTheme, LanguageRegistration, SpecialLanguage, TokensResult } from "shiki";

import { createJavaScriptRegexEngine } from "shiki/dist/engine-javascript.mjs";
import { createHighlighterCore, type HighlighterCore } from "shiki/dist/core.mjs";

import { bundledThemes, isBundledTheme } from "./bundled-themes";
import { loadLanguageFromCDN, loadThemeFromCDN } from "./cdn-loader";
import { bundledLanguages, isBundledLanguage } from "./bundled-languages";

const jsEngine = createJavaScriptRegexEngine({ forgiving: true });

// Singleton cache for highlighters
const highlighterCache = new Map<string, Promise<HighlighterCore>>();

// Cache for highlighted results (tokens)
const tokensCache = new Map<string, TokensResult>();

// Subscribers for token cache updates
const subscribers = new Map<string, Set<(result: TokensResult) => void>>();

// Helper to generate cache key for highlighter
const getHighlighterCacheKey = (language: string, themes: [BundledTheme, BundledTheme]) =>
  `${language}-${themes[0]}-${themes[1]}`;

// Helper to generate cache key for tokens
const getTokensCacheKey = (code: string, language: string, themes: [BundledTheme, BundledTheme]) => {
  // Use a hash of the first and last 100 chars + length for better cache key
  const start = code.slice(0, 100);
  const end = code.length > 100 ? code.slice(-100) : "";
  return `${language}:${themes[0]}:${themes[1]}:${code.length}:${start}:${end}`;
};

/**
 * Load a theme - either from bundled themes or CDN
 */
async function loadTheme(themeName: string, cdnUrl?: string | null) {
  // Check if it's a bundled theme (instant load)
  if (isBundledTheme(themeName)) {
    return bundledThemes[themeName];
  }

  // Otherwise, load from CDN
  const theme = await loadThemeFromCDN(themeName, cdnUrl);

  if (theme) {
    return theme;
  }

  // Fall back to github-light or github-dark if CDN load fails
  const themeNameStr = themeName as string;
  console.warn(
    `[Streamdown] Theme "${themeNameStr}" not found. Falling back to ${themeNameStr.includes("dark") ? "github-dark" : "github-light"}.`,
  );
  return themeNameStr.includes("dark") ? bundledThemes["github-dark"] : bundledThemes["github-light"];
}

/**
 * Load a language grammar - either from bundled languages or CDN
 */
async function loadLanguageGrammar(
  language: string,
  cdnUrl?: string | null,
): Promise<LanguageRegistration | LanguageRegistration[] | null> {
  // Check if it's a bundled language (instant load)
  if (isBundledLanguage(language)) {
    const bundled = bundledLanguages[language];
    return bundled;
  }

  // Otherwise, load from CDN
  const grammar = await loadLanguageFromCDN(language, cdnUrl);

  if (!grammar) {
    console.warn(
      `[Streamdown] Language "${language as string}" not found in bundled languages or CDN. Falling back to plain text.`,
    );
  }

  return grammar;
}

/**
 * Create a Shiki highlighter for a specific language and themes
 * Uses hybrid loading: bundled languages load instantly, others load from CDN
 */
export const createShiki = (
  language: string,
  shikiTheme: [BundledTheme, BundledTheme],
  cdnUrl?: string | null,
): Promise<HighlighterCore> => {
  const cacheKey = getHighlighterCacheKey(language, shikiTheme);

  // Return cached highlighter if it exists
  const cached = highlighterCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  // Create new highlighter and cache it
  const highlighterPromise = (async () => {
    // Load the language grammar (bundled or from CDN)
    const languageGrammar = await loadLanguageGrammar(language, cdnUrl);

    // Fall back to 'text' if language couldn't be loaded
    // Note: languageGrammar can be a single LanguageRegistration or an array of them
    const langs = languageGrammar ? [languageGrammar] : [];

    // Load themes (bundled or from CDN)
    const themeRegistrations = await Promise.all(shikiTheme.map((theme) => loadTheme(theme, cdnUrl)));

    const highlighter = await createHighlighterCore({
      themes: themeRegistrations,
      langs,
      engine: jsEngine,
    });

    // Load 'text' as a fallback language if no grammar was found
    if (!languageGrammar) {
      await highlighter.loadLanguage("text" as SpecialLanguage);
    }

    return highlighter;
  })();

  highlighterCache.set(cacheKey, highlighterPromise);

  return highlighterPromise;
};

export interface GetHighlightedTokensOptions {
  code: string;
  language: string;
  shikiTheme: [BundledTheme, BundledTheme];
  cdnUrl?: string | null;
  callback?: (result: TokensResult) => void;
}

/**
 * Get cached tokens or trigger highlighting
 * Returns cached result immediately if available, otherwise returns null and calls callback when ready
 */
export const getHighlightedTokens = ({
  callback,
  cdnUrl,
  code,
  language,
  shikiTheme,
}: GetHighlightedTokensOptions): TokensResult | null => {
  const tokensCacheKey = getTokensCacheKey(code, language, shikiTheme);

  // Return cached result if available
  const cachedTokens = tokensCache.get(tokensCacheKey);
  if (cachedTokens) {
    return cachedTokens;
  }

  // Subscribe callback if provided
  if (callback) {
    if (!subscribers.has(tokensCacheKey)) {
      subscribers.set(tokensCacheKey, new Set());
    }

    const subs = subscribers.get(tokensCacheKey) as Set<(result: TokensResult) => void>;

    subs.add(callback);
  }

  // Start highlighting in background
  createShiki(language, shikiTheme, cdnUrl)
    .then((highlighter) => {
      // Determine which language to use for highlighting
      // If the requested language wasn't loaded, the highlighter will only have 'text'
      const availableLangs = highlighter.getLoadedLanguages();
      const langToUse = (availableLangs.includes(language) ? language : "text") as SpecialLanguage;

      const result = highlighter.codeToTokens(code, {
        lang: langToUse,
        themes: {
          light: shikiTheme[0],
          dark: shikiTheme[1],
        },
      });

      // Cache the result
      tokensCache.set(tokensCacheKey, result);

      // Notify all subscribers
      const subs = subscribers.get(tokensCacheKey);
      if (subs) {
        for (const sub of subs) {
          sub(result);
        }
        // Clean up subscribers after notifying
        subscribers.delete(tokensCacheKey);
      }
    })
    .catch((error) => {
      console.error("Failed to highlight code:", error);
      // Clean up subscribers on error
      subscribers.delete(tokensCacheKey);
    });

  return null;
};
