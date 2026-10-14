import type { SerializedBlockNode } from '@payloadcms/richtext-lexical';
import {
  type JSXConverters,
  type JSXConvertersFunction,
  RichText as LexicalRichText,
} from '@payloadcms/richtext-lexical/react';
import type { ComponentProps } from 'react';

// Drop-in for `@payloadcms/richtext-lexical/react`: the same exports, but
// `RichText` also renders the image blocks rich text can hold
// (src/payload/richText.ts). Without the converter, Payload renders nothing
// for those blocks. Render every richText value through this module.
export * from '@payloadcms/richtext-lexical/react';

type RichTextImageFields = {
  url?: string | null;
  alt?: string | null;
  caption?: string | null;
};

type Props = ComponentProps<typeof LexicalRichText>;

function RichTextImage({
  node,
}: {
  node: SerializedBlockNode<RichTextImageFields>;
}) {
  const { url, alt, caption } = node.fields;
  if (!url) return null;
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={alt ?? ''} loading="lazy" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

// Resolves the caller's converters the way Payload does (a function gets the
// defaults, an object replaces them), then adds the image converter unless the
// caller already renders that block. A layout with its own converters still
// draws images.
function withImageConverter(
  converters: Props['converters'],
): JSXConvertersFunction {
  return ({ defaultConverters }) => {
    const base: JSXConverters =
      typeof converters === 'function'
        ? converters({ defaultConverters })
        : (converters ?? defaultConverters);
    return {
      ...base,
      blocks: { richTextImage: RichTextImage, ...base.blocks },
    };
  };
}

export function RichText({ converters, ...props }: Props) {
  return (
    <LexicalRichText {...props} converters={withImageConverter(converters)} />
  );
}
