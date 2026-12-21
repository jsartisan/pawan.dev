import type { PostBlock } from '@/lib/blog';
import { CodeDemo } from './CodeDemo';

// Post HTML comes from the site's own Markdown files in `content/blog`,
// rendered at build time, so it is trusted.
export function PostBody({
  blocks,
  nested = false,
}: {
  blocks: PostBlock[];
  nested?: boolean;
}) {
  return (
    <div className={nested ? undefined : 'post-body'}>
      {blocks.map((block, i) => {
        if (block.type === 'demo') {
          return (
            <CodeDemo
              key={i}
              id={block.id}
              files={block.files}
              previewOnly={block.previewOnly}
              height={block.height}
            />
          );
        }
        if (block.type === 'callout') {
          return (
            <aside key={i} className="post-callout">
              {block.title ? (
                <p className="post-callout-title">{block.title}</p>
              ) : null}
              <PostBody blocks={block.blocks} nested />
            </aside>
          );
        }
        return <div key={i} dangerouslySetInnerHTML={{ __html: block.html }} />;
      })}
    </div>
  );
}
