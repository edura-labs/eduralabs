import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { pages } from "@/content/pages";
import { site, pageMeta } from "@/content/site";

const { privacy } = pages;

export const metadata: Metadata = pageMeta("/privacy", privacy.title, privacy.intro);

export default function PrivacyPage() {
  return (
    <>
      <PageHead label={privacy.label} title={privacy.title} intro={privacy.intro} />
      <section className="mx-auto grid max-w-3xl gap-10 px-6 py-16 md:px-10 md:py-24">
        {privacy.sections.map(({ title, body }) => (
          <article key={title}>
            <h2 className="display text-2xl">{title}</h2>
            <p className="mt-3 leading-relaxed text-muted">{body}</p>
          </article>
        ))}
        <article>
          <h2 className="display text-2xl">{privacy.contact.title}</h2>
          <p className="mt-3 leading-relaxed text-muted">
            {privacy.contact.body} <a href={`mailto:${site.contact.email}`} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">{site.contact.email}</a>.
          </p>
        </article>
      </section>
    </>
  );
}
