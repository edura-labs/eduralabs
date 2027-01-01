// Copy for the About, Launchpad, Contact, Privacy and Work pages.
// No invented stats, client counts, years, awards or testimonials.

const pages = {
  about: {
    eyebrow: "About Eduralabs",
    title: "The people who build it are the people you talk to.",
    intro:
      "Eduralabs is a remote-first software studio. We design, build and maintain web and mobile products for companies, from the first idea to the product in people's hands.",
    vision: {
      title: "Our vision",
      text: "A world where every person and business can watch their product idea become real, and feel close to it at every step.",
    },
    mission: {
      title: "Our mission",
      text: "We design and build web, mobile and AI products with our clients, working closely and in the open. Through Eduralabs Launchpad, we train the next generation of builders on real work.",
    },
    values: [
      { name: "Close to the client", body: "You deal directly with the person leading your build. No layers, no handoffs." },
      { name: "Honest about scope, cost and risk", body: "We tell you what something will take, what could go wrong, and when an idea is not worth building yet." },
      { name: "Ship, then improve", body: "We release in small steps you can use, then keep fixing and improving." },
    ],
    processNote: "Every project follows the same rhythm: discover, design, build, grow.",
    ceo: {
      name: "Gideon Chukwuoma",
      role: "Founder and CEO",
      bio: "Gideon is a Senior Developer at Payecards, where he builds the Payecards and Payecards Business mobile apps in Flutter, a framework for building mobile applications. He also builds web products in Next.js. He founded Eduralabs so companies anywhere can work directly with the person leading their build.",
      team: "Founded and run by Gideon Chukwuoma. For larger projects we bring in trusted freelance specialists, and Gideon stays your single point of contact.",
      photo: "/team/gideon.webp",
      portfolio: "https://gideonchukwuoma.com",
    },
  },

  launchpad: {
    name: "Eduralabs Launchpad",
    eyebrow: "Training young minds",
    title: "Learn by building real products.",
    intro:
      "Eduralabs Launchpad is our training programme for students and fresh graduates. You join us remotely, work on live products, and learn from people who design and ship software for a living.",
    forWho: [
      "University and polytechnic students in tech and design",
      "Fresh graduates looking for their first real project",
      "Learners who want to work on real products, not exercises",
    ],
    requirements: [
      "Be a current university or polytechnic student, or a fresh graduate",
      "Fresh graduates need at least a Second Class Upper (2:1) degree or equivalent",
      "A laptop and a reliable internet connection",
    ],
    offers: [
      "Real work on live products with us",
      "Mentorship from the people building them",
      "Regular code and design reviews",
      "A certificate and a reference when you complete the programme",
    ],
    steps: [
      { name: "Apply", body: "Fill in the form below. Tell us about yourself and the track you want to join." },
      { name: "Short interview", body: "A short video call to get to know you and agree on time, duration and expectations." },
      { name: "Placement on a real project", body: "You join a live project in your track and work alongside us." },
      { name: "Review and reference", body: "We review your work with you. Complete the programme and you get a certificate and a reference." },
    ],
    tracks: ["Software engineering", "Product design", "AI and data"],
    form: {
      title: "Apply to Eduralabs Launchpad",
      sub: "Tell us a little about you. We read every application and reply by email.",
      success: "Thanks. Your application is in. We will reply by email.",
      error: "Your application did not send. Please email it to us at hello@eduralabs.com.",
      statuses: ["Student", "Fresh graduate"],
      // fresh graduates need at least a 2:1; the first two are eligible
      classes: ["First class", "Second class upper (2:1)", "Second class lower (2:2)", "Third class or pass"],
      eligibleClasses: 2,
      ineligible: "Launchpad needs at least a Second Class Upper (2:1) for fresh graduates, so we can't take this application.",
    },
    faq: [
      { q: "Is Launchpad remote?", a: "Yes. Like the rest of Eduralabs, Launchpad is remote. You can join from anywhere." },
      { q: "How long does it last?", a: "It depends on the track and the project. We agree the duration with you at the interview." },
      { q: "Is it paid?", a: "Stipend details, where they apply, are shared at the interview." },
      { q: "Which tracks can I apply for?", a: "Software engineering, product design, or AI and data. Pick one on the form." },
      { q: "Can I apply if I'm not a student?", a: "Launchpad is for current university or polytechnic students and fresh graduates. Fresh graduates need at least a Second Class Upper (2:1) or equivalent." },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Tell us what you are building.",
    sub: "Send a short brief. We reply by email within three business days.",
    kinds: [
      { value: "project", label: "Start a project", subjectPrefix: "Project enquiry" },
      { value: "partnership", label: "Partnership", subjectPrefix: "Partnership" },
      { value: "other", label: "Something else", subjectPrefix: "Enquiry" },
    ],
    // brief form steps (components/contact-form.tsx); icon keys map to the icons in that file
    needs: [
      { label: "Web application", icon: "web" },
      { label: "Mobile application", icon: "mobile" },
      { label: "Product design", icon: "design" },
      { label: "AI and automation", icon: "ai" },
      { label: "Not sure yet", icon: "unsure" },
    ],
    stages: ["Starting from scratch", "Improving something live", "Ongoing support", "Not sure yet"],
    timings: ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"],
    reach: ["Email", "WhatsApp", "Phone call"],
    steps: [
      { name: "Send your brief", body: "A few clicks and a line or two about the idea." },
      { name: "We reply", body: "We read every brief and reply by email within three business days." },
      { name: "We plan it together", body: "A short call to agree scope, timeline and cost before any work starts." },
    ],
  },

  privacy: {
    label: "Privacy",
    title: "Privacy Policy",
    intro: "This policy explains how Eduralabs handles information when you visit eduralabs.com, send an enquiry or apply to Eduralabs Launchpad.",
    formLink: "Read our privacy policy",
    sections: [
      {
        title: "Information you share",
        body: "If you contact us, we receive the contact details you provide, your enquiry and any project information you choose to include. Launchpad applications may also include your institution, course, graduation year, degree class, portfolio link and application message.",
      },
      {
        title: "How we use it",
        body: "We use enquiries to reply and discuss your project or request. We use application details to assess eligibility, review your application and contact you about Launchpad.",
      },
      {
        title: "Why we can use it",
        body: "We use enquiry and application details to take the steps you ask for before any agreement, such as replying, scoping a project or reviewing an application. We use technical request data because we have a legitimate interest in keeping the website running and secure.",
      },
      {
        title: "Service providers",
        body: "Vercel hosts this website and may process technical request data such as IP addresses to operate and secure it. Web3Forms processes website form submissions and delivers them to our inbox. Hostinger provides our email.",
      },
      {
        title: "Where it is processed",
        body: "Eduralabs works remotely and these providers operate internationally, so your information may be processed outside the country you live in.",
      },
      {
        title: "Browser storage",
        body: "If you select a theme, the website saves that choice in your browser's local storage. It also notes in session storage that the opening animation has played, until you close the tab. We do not use advertising or analytics cookies.",
      },
      {
        title: "Your rights",
        body: "Depending on where you live, you can ask for a copy of your information, have it corrected or deleted, or object to how we use it. You can also complain to your data protection authority. In Nigeria, that is the Nigeria Data Protection Commission.",
      },
      {
        title: "External links",
        body: "Links to project websites and other services take you to sites whose own privacy policies apply.",
      },
    ],
    contact: {
      title: "Questions and requests",
      body: "To ask about your information, request access or correction, or ask us to delete it, email",
    },
  },

  notFound: {
    label: "404",
    title: "We can't find that page.",
    intro: "The link may be old, or the page may have moved. Try one of these instead.",
  },

  work: {
    eyebrow: "Our work",
    title: "Real products, in use today.",
    intro: "Client projects and our own products. What the problem was, what we did, and where it stands.",
    wipTitle: "In progress",
    wipIntro: "Products we are building now. Not launched yet.",
  },
} as const;

export { pages };
export default pages;
