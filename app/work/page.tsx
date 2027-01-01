import type { Metadata } from "next";
import { pageMeta } from "@/content/site";
import pages from "@/content/pages";
import { projects } from "@/content/work";
import { PageHead, ProjectCard, SectionHead } from "@/components/ui";

const { work } = pages;
const live = projects.filter((p) => p.status === "live");
const wip = projects.filter((p) => p.status === "in-progress");

export const metadata: Metadata = pageMeta("/work", "Our work: websites, web apps and mobile apps", work.intro);

export default function WorkPage() {
  return (
    <>
      <PageHead label={work.eyebrow} title={work.title} intro={work.intro} />

      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {live.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
        </div>
      </section>

      {wip.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <SectionHead label={work.wipTitle} title={work.wipIntro} />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {wip.map((p, i) => <ProjectCard key={p.slug} p={p} i={i + live.length} />)}
          </div>
        </section>
      )}
    </>
  );
}
