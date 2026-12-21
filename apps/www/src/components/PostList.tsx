import { formatPostDate, type PostMeta } from '@/lib/blog';

export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <a href={`/blog/${post.slug}`}>
            <span className="post-list-title">{post.title}</span>
            {post.date ? (
              <time dateTime={post.date}>
                {formatPostDate(post.date, 'short')}
              </time>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
