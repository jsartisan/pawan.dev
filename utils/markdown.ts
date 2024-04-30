import { bundleMDX } from "mdx-bundler";
import { slug } from "github-slugger";
import { visit } from "unist-util-visit";
import { toString } from "mdast-util-to-string";
import remarkSlug from "remark-slug";

export const bundleMarkdown = async (source: string, cwd?: string) => {
  const toc = [] as any[];

  const result = await bundleMDX({
    source: source,
    cwd,
    mdxOptions(options) {
      options.remarkPlugins = [
        ...(options.remarkPlugins ?? []),
        remarkSlug,
        [
          remarkToc,
          {
            exportRef: toc,
          },
        ],
      ];
      options.rehypePlugins = [
        ...(options.rehypePlugins ?? []),
        function rehypeMetaAsAttributes() {
          return (tree) => {
            visit(tree, "element", (node) => {
              if (node.tagName === "code" && node.data && node.data.meta) {
                node.properties.meta = node.data.meta;
              }
            });
          };
        },
      ];

      return options;
    },
  });

  return { ...result, toc };
};

const remarkToc = (options) => {
  return (tree) =>
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    visit(tree, "heading", (node, index, parent) => {
      const text = toString(node);
      options.exportRef.push({
        text,
        url: `#${slug(text)}`,
        depth: node.depth,
        id: slug(text),
      });
    });
};
