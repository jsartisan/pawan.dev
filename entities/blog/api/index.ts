import fs from "fs";
import path from "path";
import glob from "fast-glob";
import { Blog } from "@/shared/types";
import matter from "gray-matter";
import { CONTENT_PATH } from "@/shared/constants/index";
import { bundleMarkdown } from "@/shared/lib/markdown";

export const getAllBlogs = (): Blog[] => {
  const PATH = path.join(CONTENT_PATH, "blog");
  const paths = glob.sync(`${PATH}/**/*.md`);

  return paths
    .filter((filePath) => {
      const source = fs.readFileSync(path.join(filePath), "utf8");
      const { data } = matter(source);

      if (data.status === "draft") {
        return false;
      }

      return true;
    })
    .map((filePath) => {
      const source = fs.readFileSync(path.join(filePath), "utf8");
      const { data } = matter(source);

      return {
        ...data,
        slug: filePath.replace(`${PATH}/`, "").replace("/index.md", ""),
        path: filePath.replace(`${CONTENT_PATH}/`, "").replace("/index.md", ""),
      };
    })

    .sort((a: any, b: any) => Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt))) as Blog[];
};

/**
 * get blog by slug
 *
 * @param slug
 * @returns
 */
export const getBlogBySlug = async (slug: string) => {
  const source = fs.readFileSync(path.join(CONTENT_PATH, "blog", `${slug}/index.md`), "utf8");

  const { toc, code, frontmatter } = await bundleMarkdown(source, path.join(CONTENT_PATH, "blog", `${slug}`));

  return {
    toc,
    code,
    ...frontmatter,
  } as Blog;
};
