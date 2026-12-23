import type { Metadata } from "next";
import Link from "next/link";
import { posts, site, type Post } from "@/content/site";
import { Container, Eyebrow } from "@/components/ui";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { postSource } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on backend systems, real-time AI and the things I learn while building them.",
};

function PostRow({ post }: { post: Post }) {
  const local = !post.href && post.body;
  return (
    <>
      <div className="flex items-baseline justify-between gap-6">
        <span className="inline-flex items-center gap-1.5 text-xl font-semibold tracking-[-0.02em] group-hover:text-accent">
          {post.title} {local ? <ArrowRight size={14} /> : <ArrowUpRight size={14} />}
        </span>
        <span className="whitespace-nowrap font-mono text-[13px] text-fg-3">
          {post.href && `${postSource(post.href)} · `}
          {formatDate(post.date)}
        </span>
      </div>
      <p className="max-w-[680px] text-[15px] leading-relaxed text-fg-2">{post.summary}</p>
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-3">
              {tag}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

export default function Blog() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Container>
      <section className="flex flex-col gap-6 border-b border-line pb-14 pt-20 sm:pt-28">
        <Eyebrow>Blog</Eyebrow>
        <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.045em]">Writing</h1>
        <p className="max-w-[640px] text-lg leading-relaxed text-fg-2">
          Notes on backend systems, real-time AI and the things I learn while building them.
        </p>
      </section>
      <section className="pb-24 pt-6">
        {sorted.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-line-strong p-8 text-[15px] text-fg-2">
            No posts yet. Follow along on{" "}
            <a href={site.github} className="text-accent hover:text-accent-hover">GitHub</a> or{" "}
            <a href={site.linkedin} className="text-accent hover:text-accent-hover">LinkedIn</a> in the meantime.
          </div>
        ) : (
          sorted.map((post) => {
            const className = "group flex flex-col gap-1.5 border-b border-line py-6";
            return post.href ? (
              <a key={post.slug} href={post.href} target="_blank" rel="noreferrer" className={className}>
                <PostRow post={post} />
              </a>
            ) : (
              <Link key={post.slug} href={`/blog/${post.slug}`} className={className}>
                <PostRow post={post} />
              </Link>
            );
          })
        )}
      </section>
    </Container>
  );
}
