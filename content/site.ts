// Eduralabs site copy. Source of truth: docs/brief.md.
// No invented stats, client counts, years, awards or testimonials.

const site = {
  nav: {
    links: [
      { label: "Work", href: "#work" },
      { label: "Services", href: "#practices" },
      { label: "Launchpad", href: "#launchpad" },
      { label: "About", href: "#about" },
    ],
    cta: { label: "Start a project", href: "#contact" },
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
    primaryCta: { label: "Start a project", href: "#contact" },
    secondaryCta: { label: "See our work", href: "#work" },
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
    items: [
      {
        id: "altiorcrm",
        name: "AltiorCRM",
        url: "https://altiorcrm.com",
        sector: "Commerce software",
        year: null,
        summary: "Altior Essentials' CRM for online sellers: sales, shipping, stock and staff oversight in one place. We maintain the platform and ship new features.",
        role: ["Feature development", "Maintenance and support"],
        quote: null,
      },
      {
        id: "elina-academy",
        name: "Elina Academy",
        url: "https://elinaacademy.com",
        sector: "Education",
        year: null,
        summary: "An online school for live Hausa and Igbo classes, in small groups or private lessons. Built for children and adults worldwide, especially diaspora families.",
        role: ["Web design", "Website build"],
        quote: null,
      },
      {
        id: "western-pacific",
        name: "Western Pacific Solutions Limited",
        url: "https://westernpacificsolutionslimited.com",
        sector: "Marine, oil & gas and engineering",
        year: null,
        summary: "A corporate site for a Port Harcourt and Lagos firm in marine support, oil and gas, construction, waste management and engineering design.",
        role: ["Web design", "Website build"],
        quote: null,
      },
    ],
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
    cta: { label: "Apply to Launchpad", href: "#contact" },
  },

  about: {
    headline: "Remote-first. Built for anywhere.",
    body: "Eduralabs was founded by Gideon Chukwuoma, a software developer who builds web and mobile products. We are remote-first: our team works from anywhere in the world, with companies everywhere. You talk directly to the people designing and building your product.",
    founderUrl: "https://gideonchukwuoma.com",
    founder: { name: "Gideon Chukwuoma", role: "Founder and CEO", photo: "/team/gideon.webp" },
  },

  // World band above Contact: a remote team, so no home base; light travels city to city. Time zones we work across, not a client list.
  global: {
    eyebrow: "Remote-first · Working worldwide",
    headline: "Let's build what comes next, together.",
    sub: "One studio, every time zone. You work directly with the people designing and building your product.",
    cta: { label: "Start a project", href: "#contact" },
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
    topics: [
      "New product",
      "Website",
      "Mobile app",
      "AI",
      "Design",
      "Launchpad application",
      "Other",
    ],
    budgets: [
      "Not sure yet",
      "Small: a focused feature or site",
      "Medium: a full product or app",
      "Large: a long-term or multi-part build",
      "Prefer to discuss",
    ],
    success: "Thanks. Your message is on its way. We will reply by email soon.",
    error: "Your message did not send. Please email us directly at hello@eduralabs.com.",
    submitLabel: "Send message",
  },

  footer: {
    tagline: "A software studio that builds products for companies.",
    linkedin: "https://www.linkedin.com/company/eduralabs/",
  },

  meta: {
    title: "Eduralabs: Software studio for web, mobile and AI",
    description: "Eduralabs designs and builds web apps, mobile apps and AI features for companies anywhere. A remote-first team. Start a project today.",
  },
} as const;

export { site };
export default site;
