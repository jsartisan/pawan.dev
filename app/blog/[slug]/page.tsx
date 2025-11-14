import {
  BlogDetailScreen,
  generateStaticParams as generateBlogStaticParams,
  generateMetadata as generateBlogMetadata,
} from "@/screens/blog-detail";

export const generateStaticParams = generateBlogStaticParams;

export default async function Page({ params }: { params: { slug: string } }) {
  return <BlogDetailScreen slug={params.slug} />;
}

export const generateMetadata = generateBlogMetadata;
