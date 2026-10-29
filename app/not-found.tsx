import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import { Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container>
      <section className="flex min-h-[68vh] flex-col justify-center gap-6 py-24">
        <Eyebrow>404</Eyebrow>
        <h1 className="max-w-[720px] text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
          This page doesn&apos;t exist.
        </h1>
        <p className="max-w-[560px] text-lg leading-relaxed text-fg-2">
          The link may be outdated or mistyped. The work, writing and contact details are all one click away.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-invert px-5 text-[15px] font-medium text-invert-fg hover:opacity-85"
          >
            <ArrowLeft /> Back home
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-[15px] font-medium hover:border-line-strong"
          >
            See the work <ArrowUpRight />
          </Link>
        </div>
      </section>
    </Container>
  );
}
