import fs from "fs";
import path from "path";
import glob from "fast-glob";
import matter from "gray-matter";
import { bundleMDX } from "mdx-bundler";
import rehypePrettyCode from "rehype-pretty-code";

export type MDXFrontMatter = {
  slug: string;
  title: string;
  description?: string;
  date: string;
  tags?: Array<string>;
};

const ROOT_PATH = path.join(process.cwd(), "src");
export const DATA_PATH = path.join(ROOT_PATH, "data");

// the front matter and content of all mdx files based on `docsPaths`
export const getAllMdx = <T>(fromPath: string) => {
  const PATH = path.join(DATA_PATH, fromPath);
  const paths = glob.sync(`${PATH}/**/*.mdx`);

  return paths
    .map((filePath) => {
      const source = fs.readFileSync(path.join(filePath), "utf8");
      const { data } = matter(source);

      return {
        ...data,
        slug: filePath.replace(`${DATA_PATH}/`, "").replace("/index.mdx", ""),
      };
    })
    .filter((post: any) => post.status === "published")
    .sort((a: any, b: any) => Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt))) as T[];
};

export const getMdxBySlug = async <T>(basePath: string, slug: string) => {
  const source = fs.readFileSync(path.join(DATA_PATH, basePath, `${slug}/index.mdx`), "utf8");
  const { code, frontmatter } = await bundleMDX({
    source: source,
    cwd: path.join(DATA_PATH, basePath, slug),
    mdxOptions(options, frontmatter) {
      // this is the recommended way to add custom remark/rehype plugins:
      // The syntax might look weird, but it protects you in case we add/remove
      // plugins in the future.
      options.remarkPlugins = [...(options.remarkPlugins ?? [])];
      options.rehypePlugins = [
        ...(options.rehypePlugins ?? []),
        [
          rehypePrettyCode,
          {
            theme: "github-light",
          },
        ],
      ];

      return options;
    },
  });

  return {
    ...frontmatter,
    code,
  } as T;
};

// export const serializeMdx = (mdx: any) => {
//   return serialize(
//     // Raw MDX contents as a string
//     mdx,
//     // Optional parameters
//     {
//       // made available to the arguments of any custom mdx component
//       scope: {},
//       // MDX's available options, see the MDX docs for more info.
//       // https://mdxjs.com/packages/mdx/#compilefile-options
//       mdxOptions: {
//         remarkPlugins: [],
//         rehypePlugins: [rehypePrettyCode],
//         format: "mdx",
//       },
//       // Indicates whether or not to parse the frontmatter from the mdx source
//       parseFrontmatter: false,
//     },
//   );
// };
