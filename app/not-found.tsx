import type { Metadata } from "next";
import Link from "next/link";
import pages from "@/content/pages";
import site from "@/content/site";
import { PageHead } from "@/components/ui";

const { notFound } = pages;
const { primaryCta, secondaryCta } = site.hero;

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHead label={notFound.label} title={notFound.title} intro={notFound.intro}>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href={secondaryCta.href} className="btn-primary" data-magnetic>{secondaryCta.label}</Link>
        <Link href={primaryCta.href} className="btn-secondary" data-magnetic>{primaryCta.label}</Link>
      </div>
    </PageHead>
  );
}
