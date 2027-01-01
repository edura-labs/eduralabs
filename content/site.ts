import type { Metadata } from "next";

// Eduralabs site copy. Source of truth: docs/brief.md.
// No invented stats, client counts, years, awards or testimonials.

const site = {
  nav: {
    links: [
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Launchpad", href: "/launchpad" },
      { label: "Contact", href: "/contact" },
    ],
    cta: { label: "Start a project", href: "/contact" },
  },

  hero: {
    eyebrow: "Software studio · Web and mobile",
    headline: "We design and build web and mobile products.",
    // typewriter: the intro stays, the ending rotates (first one ships in the HTML)
    intro: "We design and build",
    words: [
      "web and mobile products.",
      "websites that bring in enquiries.",
      "mobile apps that work offline.",
      "software teams use every day.",
    ],
    sub: "Eduralabs is a small software studio. We design, build and maintain websites, web apps and mobile apps for companies, and you deal directly with the person leading your build.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "See our work", href: "/work" },
  },

  statement: {
    lines: [
      "You talk to the person leading your build.",
      "Not an account manager. Not a sales team.",
      "We start with the problem you need solved,",
      "tell you plainly what it will take,",
      "and ship it in pieces you can use as we go.",
    ],
  },

  practices: {
    intro: "Bring us one piece or the whole product. You keep one point of contact from design to upkeep.",
    items: [
      {
        id: "engineering",
        name: "Software Engineering",
        summary: "Websites, web apps and mobile apps, and the systems behind them. Mobile apps are built in Flutter, a framework for building mobile applications, so one codebase runs on Android and iOS.",
        points: ["Websites and web apps", "Android and iOS apps", "Internal tools", "APIs and integrations", "Upkeep of live products"],
      },
      {
        id: "design",
        name: "Product Design",
        summary: "We work out what your users need to do, then design screens that make it obvious. We also design logos and brand identities.",
        points: ["UX research", "UI design", "Brand identity", "Design systems"],
      },
      {
        id: "ai",
        name: "Eduralabs AI",
        summary: "Data annotation and training data for teams building AI models, and AI features inside the products we build.",
        points: ["Data annotation", "Model training data", "AI features", "Workflow automation"],
      },
      {
        id: "launchpad",
        name: "Eduralabs Launchpad",
        summary: "Our training programme for students and new graduates. Everything they write is reviewed before it ships.",
        points: ["Internships", "Mentorship", "Hands-on product work"],
      },
    ],
  },

  work: {
    intro: "Selected work: live products, what we did on each, and where they stand.",
    all: { label: "See all work", href: "/work" },
  },

  process: {
    steps: [
      { name: "Discover", body: "A call to understand your business and your users. We agree scope, timeline and cost before any work starts." },
      { name: "Design", body: "We design the main screens first and show them to you, while changes are still cheap." },
      { name: "Build", body: "We build in small releases. You can try each one before the next begins." },
      { name: "Grow", body: "After launch we fix bugs, handle updates and add features. AltiorCRM is that work, live." },
    ],
  },

  launchpad: {
    name: "Eduralabs Launchpad",
    eyebrow: "Training young minds",
    headline: "Learn by building real products.",
    body: "Eduralabs Launchpad trains university and polytechnic students and new graduates. They work remotely with us on real products, with one-to-one mentorship and regular code and design reviews.",
    whoFor: [
      "University students in tech and design",
      "New graduates looking for a first role",
      "Self-taught builders ready for real work",
    ],
    offers: [
      "Internships on live projects",
      "One-to-one mentorship",
      "Code and design reviews",
      "Work you can show",
    ],
    cta: { label: "Explore Launchpad", href: "/launchpad" },
  },

  about: {
    headline: "A small studio you talk to directly.",
    body: "Eduralabs is a remote-first studio led by its founder, Gideon Chukwuoma. You deal directly with the person leading your build, not a go-between.",
  },

  // World band above Contact: a remote team, so no home base. The points only place the map's light; their names are never shown.
  global: {
    eyebrow: "Remote-first · Clients anywhere",
    headline: "Have a product to build or fix?",
    sub: "We work remotely with clients in any time zone and agree meeting hours at the start of each project.",
    cta: { label: "Start a project", href: "/contact" },
    cities: [
      { name: "Lagos", lon: 3.38, lat: 6.52, tz: "Africa/Lagos" },
      { name: "London", lon: -0.13, lat: 51.51, tz: "Europe/London" },
      { name: "New York", lon: -74.0, lat: 40.71, tz: "America/New_York" },
      { name: "Nairobi", lon: 36.82, lat: -1.29, tz: "Africa/Nairobi" },
      { name: "Dubai", lon: 55.27, lat: 25.2, tz: "Asia/Dubai" },
      { name: "São Paulo", lon: -46.63, lat: -23.55, tz: "America/Sao_Paulo" },
      { name: "Singapore", lon: 103.82, lat: 1.35, tz: "Asia/Singapore" },
      { name: "San Francisco", lon: -122.42, lat: 37.77, tz: "America/Los_Angeles" },
      { name: "Johannesburg", lon: 28.05, lat: -26.2, tz: "Africa/Johannesburg" },
    ],
  },

  contact: {
    headline: "Tell us what you are building.",
    sub: "Send a short brief. We reply by email within three business days.",
    email: "hello@eduralabs.com",
    success: "Thanks. Your message is on its way. We will reply by email soon.",
    error: "Your message did not send. Please email us directly at hello@eduralabs.com.",
    submitLabel: "Send brief",
  },

  footer: {
    tagline: "Websites, web apps and mobile apps, designed and built for companies.",
    linkedin: "https://www.linkedin.com/company/eduralabs/",
    privacy: { label: "Privacy Policy", href: "/privacy" },
  },

  meta: {
    url: "https://eduralabs.com",
    name: "Eduralabs",
    title: "Eduralabs: Software studio for web and mobile apps",
    description: "Eduralabs designs, builds and maintains websites, web apps and mobile apps for companies. Remote-first. Send a brief and hear back by email.",
  },
} as const;

/**
 * Search and share metadata for one page: title, description, canonical URL, and Open Graph and
 * X cards pointing at that page (not the home page). Titles get " · Eduralabs" from the layout
 * template unless they already name Eduralabs. `index: false` keeps a page out of search results.
 */
function pageMeta(path: string, title: string, description: string, { index = true } = {}): Metadata {
  const full = title.includes(site.meta.name) ? title : `${title} · ${site.meta.name}`;
  // page-level openGraph replaces the layout's, so the share image (app/opengraph-image.tsx) is named again
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.meta.title }];
  return {
    title: full === title ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.meta.name, type: "website", images },
    twitter: { card: "summary_large_image", title: full, description, images },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

export { site, pageMeta };
export default site;
