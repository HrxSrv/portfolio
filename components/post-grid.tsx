import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/site";
import { formatDate } from "@/lib/format";
import { postSource } from "@/lib/posts";
import { ArrowUpRight } from "./icons";

// The post's cover image if it has one, otherwise a typographic cover in the style of ProjectCover.
function PostCover({ post }: { post: Post }) {
  const frame = "relative aspect-[16/9] overflow-hidden rounded-lg border border-line";

  if (post.cover) {
    return (
      <div className={`${frame} bg-surface-2`}>
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          fill
          sizes="(min-width: 1120px) 340px, (min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const steps = post.coverSteps ?? post.tags?.slice(0, 1) ?? [];
  return (
    <div
      aria-hidden
      className={`${frame} flex items-center justify-center bg-surface p-3`}
      style={{
        backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {steps.map((step, i) => (
          <span key={step} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-xs text-fg-3">→</span>}
            <span className="rounded-md border border-line bg-bg px-2 py-1 font-mono text-xs text-fg shadow-sm">{step}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// Post tiles, newest first: three across from md up, stacked below. `detailed` adds the summary and tags.
export function PostGrid({ posts, limit, detailed = false }: { posts: Post[]; limit?: number; detailed?: boolean }) {
  const shown = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {shown.map((post) => {
        const className =
          "group flex flex-col gap-3 rounded-xl border border-line bg-bg p-2 pb-5 transition hover:border-line-strong";
        const tile = (
          <>
            <PostCover post={post} />
            <div className="flex flex-1 flex-col gap-2 px-2.5">
              <span className="flex items-center justify-between gap-2 font-mono text-xs text-fg-3">
                <span>
                  {post.href && `${postSource(post.href)} · `}
                  {formatDate(post.date)}
                </span>
                {post.href && <ArrowUpRight size={14} />}
              </span>
              <span className="text-[17px] font-semibold leading-snug tracking-[-0.01em]">{post.title}</span>
              {detailed && (
                <>
                  <p className="text-sm leading-relaxed text-fg-2">{post.summary}</p>
                  {post.tags && post.tags.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {post.tags.map((tag) => (
                        <span key={tag} className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-3">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        );
        return post.href ? (
          <a key={post.slug} href={post.href} target="_blank" rel="noreferrer" className={className}>
            {tile}
          </a>
        ) : (
          <Link key={post.slug} href={`/blog/${post.slug}`} className={className}>
            {tile}
          </Link>
        );
      })}
    </div>
  );
}
