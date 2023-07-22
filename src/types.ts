export type Post = {
  slug: string;
  title: string;
  description?: string;
  date: string;
  tags?: Array<string>;
  content: string;
};
