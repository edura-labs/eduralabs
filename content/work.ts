// Case studies. One entry per project; /work and /work/[slug] render from this list.
// Shots live in public/work/<slug>/ (webp). An empty `shots` shows the brand tile art instead.
// Leave `url` out for anything not public yet: no visit link is rendered without it.

export type Shot = { src: string; alt: string; kind: "desktop" | "mobile"; w: number; h: number };
export type Step = { title: string; body: string[] };

export type Project = {
  slug: string;
  name: string;
  status: "live" | "in-progress";
  kind: "client" | "product";
  sector: string;
  url?: string;
  urlLabel?: string;
  headline: { before: string; emphasis: string; after: string };
  summary: string; // ≤ 35 words, shown on cards and under the case-study title
  client?: string;
  role: string[]; // what Eduralabs did, modest and true
  platforms: string[];
  stack?: string[]; // only what is known for certain
  shots: Shot[]; // first is the cover
  steps: Step[]; // Problem, Our role, Approach, Decisions, Outcome (or fewer when facts are thin)
};

const wisperiaShot = (file: string, alt: string): Shot => ({
  src: `/work/wisperia/${file}`,
  alt,
  kind: "mobile",
  w: 960,
  h: 2086,
});

export const projects: Project[] = [
  {
    slug: "altiorcrm",
    name: "AltiorCRM",
    status: "live",
    kind: "client",
    sector: "Commerce software",
    url: "https://altiorcrm.com",
    urlLabel: "Visit AltiorCRM",
    headline: { before: "A CRM built around ", emphasis: "online sellers", after: "." },
    summary:
      "Altior Essentials' CRM for e-commerce teams: sales, logistics, inventory and team accountability in one place. We ship new features and keep the platform running.",
    client: "Altior Essentials",
    role: ["Feature development", "Maintenance and support"],
    platforms: ["Web"],
    shots: [
      { src: "/work/altiorcrm/hero-desktop.webp", alt: "AltiorCRM home page for African e-commerce sellers", kind: "desktop", w: 1440, h: 900 },
      { src: "/work/altiorcrm/about-desktop.webp", alt: "AltiorCRM about page", kind: "desktop", w: 1440, h: 900 },
      { src: "/work/altiorcrm/hero-mobile.webp", alt: "AltiorCRM home page on a phone", kind: "mobile", w: 390, h: 844 },
    ],
    steps: [
      {
        title: "Problem",
        body: [
          "Online sellers juggle orders, deliveries, stock and staff across chats and spreadsheets. Things slip, and nobody can see the whole picture.",
          "AltiorCRM, owned by Altior Essentials, brings sales, logistics, inventory and team accountability into one platform.",
        ],
      },
      {
        title: "Our role",
        body: [
          "We did not build the original system. Altior Essentials owns it.",
          "We work on it with them: we develop new features and look after maintenance and support for the live platform.",
        ],
      },
      {
        title: "Approach",
        body: [
          "The product is already in daily use, so every change has to land without getting in the way of the people relying on it.",
          "We work in small, careful releases and keep the platform's promise in mind: fast, simple and reliable.",
        ],
      },
      {
        title: "Status",
        body: ["AltiorCRM is live at altiorcrm.com. Our work on it is ongoing."],
      },
    ],
  },
  {
    slug: "elina-academy",
    name: "Elina Academy",
    status: "live",
    kind: "client",
    sector: "Education",
    url: "https://elinaacademy.com",
    urlLabel: "Visit Elina Academy",
    headline: { before: "Speak the language of ", emphasis: "home", after: "." },
    summary:
      "A website for an online school teaching live Hausa and Igbo classes to children and adults worldwide, especially diaspora families. We designed and built it.",
    client: "Elina Academy",
    role: ["Website design", "Website build", "Brand identity"],
    platforms: ["Web"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Lenis", "Web3Forms"],
    shots: [
      { src: "/work/elina-academy/hero-desktop.webp", alt: "Elina Academy home page with Hausa and Igbo greetings", kind: "desktop", w: 1440, h: 900 },
      { src: "/work/elina-academy/details-desktop.webp", alt: "Elina Academy’s Hausa and Igbo course introductions", kind: "desktop", w: 1440, h: 900 },
      { src: "/work/elina-academy/hero-mobile.webp", alt: "Elina Academy home page on a phone", kind: "mobile", w: 390, h: 844 },
    ],
    steps: [
      {
        title: "Problem",
        body: [
          "Elina Academy teaches Hausa and Igbo live online, in small groups or private lessons. Many of its learners are families abroad who want their children to speak their mother tongue.",
          "Those parents need to understand the offer quickly: the languages, the levels, the plans, the class times and how to start.",
        ],
      },
      {
        title: "Our role",
        body: [
          "We designed and built the website, including the logo and visual identity, from the first plan to the live site.",
        ],
      },
      {
        title: "Approach",
        body: [
          "One page answers the questions a parent asks, in order: which languages, how it works, plans, the group timetable, who teaches, and the FAQ.",
          "Every fact, from prices to class times, lives in a single content file, so the school can update the site without touching the design.",
        ],
      },
      {
        title: "Decisions",
        body: [
          "The signature is a spoken greeting. Visitors can tap Sannu and Ndewo to hear them, recorded by the head teacher. A typewriter hero cycles through lines like \"Give your child their mother tongue.\"",
          "We chose fonts that render every Hausa and Igbo letter, including ɓ, ɗ, ƙ and ị, ọ, ụ. The site has light and dark themes, and all motion respects reduced-motion settings.",
          "It is a static site with no server or database. The enquiry form sends messages through Web3Forms, with WhatsApp and email as alternatives.",
        ],
      },
      {
        title: "Outcome",
        body: ["The site is live at elinaacademy.com and takes enquiries for Hausa and Igbo classes."],
      },
    ],
  },
  {
    slug: "western-pacific",
    name: "Western Pacific Solutions Limited",
    status: "live",
    kind: "client",
    sector: "Marine, oil & gas and engineering",
    url: "https://westernpacificsolutionslimited.com",
    urlLabel: "Visit the website",
    headline: { before: "A corporate site that shows the ", emphasis: "whole firm", after: "." },
    summary:
      "A corporate website for a firm in marine support, oil and gas, civil construction, waste management and engineering design. We designed and built it.",
    client: "Western Pacific Solutions Limited",
    role: ["Website design", "Website build"],
    platforms: ["Web"],
    shots: [
      { src: "/work/western-pacific/hero-desktop.webp", alt: "Western Pacific Solutions home page and service categories", kind: "desktop", w: 1440, h: 900 },
      { src: "/work/western-pacific/details-desktop.webp", alt: "Western Pacific Solutions company profile", kind: "desktop", w: 1440, h: 900 },
      { src: "/work/western-pacific/hero-mobile.webp", alt: "Western Pacific Solutions service categories on a phone", kind: "mobile", w: 390, h: 844 },
    ],
    steps: [
      {
        title: "Problem",
        body: [
          "Western Pacific Solutions Limited works across several industries at once. Its website had to explain all of them clearly to prospective clients and partners.",
        ],
      },
      {
        title: "Our role",
        body: ["We designed and built the website."],
      },
      {
        title: "Approach",
        body: [
          "Each line of business has its own page: marine support, oil and gas support, civil construction and remodelling, waste management and tank cleaning, and general services.",
          "Around them sit the company profile, core values, projects, clients and a contact page with a message form.",
        ],
      },
      {
        title: "Outcome",
        body: ["The site is live at westernpacificsolutionslimited.com."],
      },
    ],
  },
  {
    slug: "wisperia",
    name: "Wisperia",
    status: "live",
    kind: "product",
    sector: "Consumer mobile app",
    url: "https://play.google.com/store/apps/details?id=com.wisperia",
    urlLabel: "Get it on Google Play",
    headline: { before: "A daily quote, ", emphasis: "offline", after: "." },
    summary:
      "Our own offline-first Flutter app for discovering, saving and sharing curated quotes. Built by our founder and published on Google Play.",
    role: ["Product design", "Mobile development", "Play Store release"],
    platforms: ["Android", "iOS"],
    stack: ["Flutter", "Riverpod", "GoRouter", "Isar", "Dio"],
    shots: [
      { src: "/work/wisperia/hero-desktop.webp", alt: "Wisperia’s Google Play listing and app previews", kind: "desktop", w: 1440, h: 900 },
      wisperiaShot("02_home.webp", "Wisperia home screen with the daily quote"),
      wisperiaShot("03_discover.webp", "Discover grid with search and category tags"),
      wisperiaShot("04_sort_filter.webp", "Sorting and category filters"),
      wisperiaShot("05_favorites.webp", "Saved favourites"),
      wisperiaShot("06_settings.webp", "Settings screen"),
      wisperiaShot("01_onboarding.webp", "Onboarding"),
    ],
    steps: [
      {
        title: "Problem",
        body: [
          "Readers should be able to open their daily quote, browse by topic and save favourites, even with no connection.",
        ],
      },
      {
        title: "Our role",
        body: [
          "Wisperia is our own product, built by our founder, Gideon Chukwuoma. He designed and built it from the first Flutter scaffold through the Android release, including an iOS interface with platform-specific navigation and controls.",
        ],
      },
      {
        title: "Approach",
        body: [
          "Isar stores the curated quote collection on the device. Riverpod manages state and GoRouter handles navigation.",
          "Screens read through view models and repositories, so the interface stays independent of the storage layer.",
        ],
      },
      {
        title: "Decisions",
        body: [
          "The app seeds its quote database on first launch, so browsing, search and favourites all work offline. Discover searches by quote or author, with category filters.",
          "Quote images are rendered on the device. Readers pick a template and share a quote as an image.",
        ],
      },
      {
        title: "Outcome",
        body: [
          "Wisperia is live on Google Play, with a daily quote, a calendar of previous quotes, a Discover grid and saved favourites.",
        ],
      },
    ],
  },
  {
    slug: "altior-logistics",
    name: "Altior Logistics",
    status: "in-progress",
    kind: "client",
    sector: "Logistics software",
    // in progress: shown here, but no link to the staging site (not public yet)
    headline: { before: "Logistics operations, ", emphasis: "in one place", after: "." },
    summary:
      "An operating platform for logistics organisations, delivery teams, agents and vendors, in development for Altior Essentials. Not launched yet.",
    client: "Altior Essentials",
    role: ["Product development"],
    platforms: ["Web"],
    shots: [
      { src: "/work/altior-logistics/home-hero.webp", alt: "Altior Logistics home page: run every delivery from one connected platform", kind: "desktop", w: 800, h: 500 },
      { src: "/work/altior-logistics/details-desktop.webp", alt: "Altior Logistics public overview of orders and delivery workflows", kind: "desktop", w: 1440, h: 900 },
      { src: "/work/altior-logistics/hero-mobile.webp", alt: "Altior Logistics public home page on a phone", kind: "mobile", w: 390, h: 844 },
    ],
    steps: [
      {
        title: "Problem",
        body: [
          "Logistics businesses coordinate orders, delivery operations, agents, vendors and remittance. Altior Logistics is being built to run that work from one platform.",
        ],
      },
      {
        title: "Our role",
        body: ["We are building the platform with Altior Essentials."],
      },
      {
        title: "Status",
        body: [
          "Altior Logistics is in development. An early version is running on a staging site, organised around orders, operations and remittance. It has not launched yet.",
        ],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
