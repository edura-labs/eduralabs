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
    eyebrow: "Software studio · Remote-first",
    headline: "We design and build software products.",
    // typewriter: the intro stays, the ending rotates (first one ships in the HTML)
    intro: "We design and build",
    words: [
      "software products.",
      "products people love.",
      "apps that feel instant.",
      "AI that does real work.",
      "tools teams rely on.",
      "what comes next.",
    ],
    sub: "Eduralabs is a software studio. We design and build web apps, mobile apps and AI features for companies, wherever they are.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "See our work", href: "/work" },
  },

  statement: {
    lines: [
      "Good software is quiet.",
      "It does the job, every day, without asking for attention.",
      "That is what we build.",
      "We start with the problem, not the feature list.",
      "We design what people will actually use.",
      "Then we build it properly, ship it, and keep making it better.",
    ],
  },

  practices: {
    intro: "Four practices, one team. Bring us a single piece or the whole product.",
    items: [
      {
        id: "engineering",
        name: "Software Engineering",
        summary: "Web apps, mobile apps and the systems behind them. Built to be fast, stable and easy to change.",
        points: ["Web applications", "Mobile applications", "Internal tools", "APIs and integrations"],
      },
      {
        id: "design",
        name: "Product Design",
        summary: "We find out what people need, then design interfaces that make it obvious.",
        points: ["UX research", "UI design", "Brand identity", "Design systems"],
      },
      {
        id: "ai",
        name: "Eduralabs AI",
        summary: "Useful AI inside your product, automation for the work around it, and the data that trains models.",
        points: ["AI features", "Workflow automation", "Data annotation", "Model training data"],
      },
      {
        id: "launchpad",
        name: "Eduralabs Launchpad",
        summary: "Our training arm. Students and new graduates learn by working on real products with our team.",
        points: ["Internships", "Mentorship", "Hands-on product work"],
      },
    ],
  },

  work: {
    intro: "Selected work. Real products, in use today.",
    all: { label: "See all work", href: "/work" },
  },

  process: {
    steps: [
      { name: "Discover", body: "We learn your business, your users and the problem. Then we agree on what to build first." },
      { name: "Design", body: "We shape the flows and interfaces, test them early, and refine until they are clear." },
      { name: "Build", body: "We write clean, tested code and ship in small steps you can see and use." },
      { name: "Grow", body: "After launch, we measure, fix and improve. The product keeps getting better." },
    ],
  },

  launchpad: {
    name: "Eduralabs Launchpad",
    eyebrow: "Training young minds",
    headline: "Learn by building real products.",
    body: "Eduralabs Launchpad is where students and new graduates start their careers. You join our team, work on real client products, and learn from people who ship software for a living. Mentorship included. Busywork not.",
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
    headline: "Remote-first. Built for anywhere.",
    body: "Our team works remotely with companies around the world. You talk directly to the people designing and building your product.",
  },

  // World band above Contact: a remote team, so no home base; light travels city to city. Time zones we work across, not a client list.
  global: {
    eyebrow: "Remote-first · Working worldwide",
    headline: "Let's build what comes next, together.",
    sub: "One studio, every time zone. You work directly with the people designing and building your product.",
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
    sub: "Share a few details. We will reply by email.",
    email: "hello@eduralabs.com",
    success: "Thanks. Your message is on its way. We will reply by email soon.",
    error: "Your message did not send. Please email us directly at hello@eduralabs.com.",
    submitLabel: "Send brief",
  },

  footer: {
    tagline: "A software studio that builds products for companies.",
    linkedin: "https://www.linkedin.com/company/eduralabs/",
    privacy: { label: "Privacy Policy", href: "/privacy" },
  },

  meta: {
    url: "https://eduralabs.com",
    name: "Eduralabs",
    title: "Eduralabs: Software studio for web, mobile and AI",
    description: "Eduralabs designs and builds web apps, mobile apps and AI features for companies anywhere. A remote-first team. Start a project today.",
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
