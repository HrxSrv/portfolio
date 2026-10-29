import type { Metadata } from "next";
import { projects } from "@/content/site";
import { ProjectGrid } from "@/components/project-grid";
import { Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects",
  description: "Backend systems, full-stack products and open-source work by Harshit Srivastava.",
};

export default function Projects() {
  return (
    <Container>
      <section className="flex flex-col gap-6 border-b border-line pb-14 pt-20 sm:pt-28">
        <Eyebrow>Projects</Eyebrow>
        <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
          Everything I&apos;ve built
        </h1>
        <p className="max-w-[640px] text-lg leading-relaxed text-fg-2">
          Case studies for the systems and products I&apos;ve worked on, from a distributed judge to a backend running on a phone.
        </p>
      </section>
      <section className="py-14 sm:py-16">
        <ProjectGrid projects={projects} />
      </section>
    </Container>
  );
}
