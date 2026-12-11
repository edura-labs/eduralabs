// Copy for the About, Launchpad, Contact and Work pages. Source of truth: docs/brief.md.
// No invented stats, client counts, years, awards or testimonials.

const pages = {
  about: {
    eyebrow: "About Eduralabs",
    title: "A software studio that stays close.",
    intro:
      "Eduralabs is a remote-first software studio. We design and build web, mobile and AI products for companies, and we work with you from the first idea to the product in people's hands.",
    vision: {
      title: "Our vision",
      text: "A world where every person and business can watch their product idea become real, and feel close to it at every step.",
    },
    mission: {
      title: "Our mission",
      text: "We design and build web, mobile and AI products with our clients, working closely and in the open. Through Eduralabs Launchpad, we train the next generation of builders on real work.",
    },
    values: [
      { name: "Close to the client", body: "You talk directly to the people designing and building your product. No layers, no handoffs, no guessing." },
      { name: "Craft", body: "We care about the details people notice and the ones they don't: clear flows, clean code, fast screens." },
      { name: "Honest about scope, cost and risk", body: "We tell you what something will take, what could go wrong, and when an idea is not worth building yet." },
      { name: "Remote, not distant", body: "We work from anywhere, but you always know what we are doing, what is next and who to ask." },
      { name: "Grow people", body: "We teach as we build. Students and new graduates learn on real products alongside our team." },
      { name: "Ship, then improve", body: "We release in small steps you can use, then keep measuring, fixing and making it better." },
    ],
    processNote: "Every project follows the same rhythm: discover, design, build, grow.",
    ceo: {
      name: "Gideon Chukwuoma",
      role: "Founder and CEO",
      bio: "Gideon is a software developer who builds web and mobile products, working mainly in Flutter and Next.js. He founded Eduralabs as a remote-first studio, so companies anywhere can work directly with the people designing and building their product.",
      photo: "/team/gideon.webp",
      portfolio: "https://gideonchukwuoma.com",
    },
  },

  launchpad: {
    name: "Eduralabs Launchpad",
    eyebrow: "Training young minds",
    title: "Learn by building real products.",
    intro:
      "Eduralabs Launchpad is our training programme for students and fresh graduates. You join our team remotely, work on live products, and learn from people who design and ship software for a living.",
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
      "Real work on live products with our team",
      "Mentorship from the people building them",
      "Regular code and design reviews",
      "A certificate and a reference when you complete the programme",
    ],
    steps: [
      { name: "Apply", body: "Fill in the form below. Tell us about yourself and the track you want to join." },
      { name: "Short interview", body: "A short video call to get to know you and agree on time, duration and expectations." },
      { name: "Placement on a real project", body: "You join a live project in your track and work alongside our team." },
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
    sub: "Share a few details. We will reply by email.",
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
      { name: "We reply", body: "A person on our team reads every brief and replies by email." },
      { name: "We plan it together", body: "A short call to agree scope, timeline and cost before any work starts." },
    ],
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
