import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, site } from "@/content/site";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import { Chip, Container, Eyebrow } from "@/components/ui";
import { formatLongDate } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

const localPosts = () => posts.filter((p) => !p.href && p.body);

export function generateStaticParams() {
  return localPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      authors: [site.name],
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post || post.href || !post.body) notFound();

  const index = localPosts().findIndex((p) => p.slug === slug);
  const next = localPosts()[(index + 1) % localPosts().length];

  return (
    <Container>
      <div className="flex items-center justify-between pt-6">
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg-2 hover:text-fg"
        >
          <ArrowLeft /> All writing
        </Link>
        <span className="font-mono text-xs text-fg-3">
          {String(index + 1).padStart(2, "0")} / {String(localPosts().length).padStart(2, "0")}
        </span>
      </div>

      <article className="mx-auto flex max-w-[720px] flex-col gap-12 pb-16 pt-14 sm:pt-20">
        <header className="flex flex-col gap-5 border-b border-line pb-10">
          <Eyebrow>{formatLongDate(post.date)}</Eyebrow>
          <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
            {post.title}
          </h1>
          <p className="text-lg leading-relaxed text-fg-2">{post.summary}</p>
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
          )}
        </header>

        <div className="flex flex-col gap-6">
          {post.body.map((block, i) => {
            switch (block.type) {
              case "h2":
                return (
                  <h2
                    key={i}
                    className="mt-4 text-[24px] font-semibold leading-tight tracking-[-0.02em] sm:text-[28px]"
                  >
                    {block.text}
                  </h2>
                );
              case "p":
                return (
                  <p key={i} className="text-[17px] leading-[1.75] text-fg-2">
                    {block.text}
                  </p>
                );
              case "ul":
                return (
                  <ul key={i} className="flex list-disc flex-col gap-2 pl-5 text-[17px] leading-[1.75] text-fg-2 marker:text-fg-3">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              case "quote":
                return (
                  <blockquote
                    key={i}
                    className="border-l-2 border-line-strong pl-5 text-[19px] italic leading-relaxed text-fg"
                  >
                    {block.text}
                  </blockquote>
                );
              case "code":
                return (
                  <pre
                    key={i}
                    className="overflow-x-auto rounded-xl border border-line bg-surface p-4 text-[13px] leading-relaxed"
                  >
                    <code className="font-mono">{block.code}</code>
                  </pre>
                );
            }
          })}
        </div>
      </article>

      {next.slug !== post.slug && (
        <Link
          href={`/blog/${next.slug}`}
          className="mb-24 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-8 transition hover:border-line-strong sm:p-10"
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-fg-3">NEXT POST</span>
            <span className="text-[24px] font-semibold tracking-[-0.02em]">{next.title}</span>
          </div>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-invert text-invert-fg">
            <ArrowUpRight size={18} />
          </span>
        </Link>
      )}
    </Container>
  );
}
