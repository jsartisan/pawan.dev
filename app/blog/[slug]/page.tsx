import {
  BlogDetailScreen,
  generateStaticParams as generateBlogStaticParams,
  generateMetadata as generateBlogMetadata,
} from "@/screens/blog-detail";

export const generateStaticParams = generateBlogStaticParams;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogDetailScreen slug={slug} />;
}

export const generateMetadata = generateBlogMetadata;
