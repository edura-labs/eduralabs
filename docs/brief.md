# Eduralabs website — team brief

Owner: Gideon Chukwuoma (founder). Lead: Claude. Domain: eduralabs.com (Hostinger DNS → Vercel).
Contact: hello@eduralabs.com. LinkedIn: https://www.linkedin.com/company/eduralabs/

## Positioning (fixed)
Eduralabs is a **software studio that builds products for companies**. Remote-first: the team works from anywhere in the world, with clients anywhere.
Do NOT use the old 2022 blueprint (edtech-for-schools). Do not invent client counts, revenue, years-in-business, awards, team size or testimonials.

## Practices (sections of Eduralabs)
1. **Software Engineering** — web apps, mobile apps (Flutter), internal tools, APIs.
2. **Product Design** — UX research, UI design, brand & design systems.
3. **Eduralabs AI** — AI features, automation, and AI data services (data annotation / model training data). It is a branch of Eduralabs.
4. **Eduralabs Academy / Training** — training young minds: students and new graduates. Internships, mentorship, hands-on work on real products. (Name it; "Academy" collides with client Elina Academy, so prefer something like "Edura Launchpad" — copywriter decides.)

## Selected work (real, do not embellish beyond this)
- **AltiorCRM** — altiorcrm.com — CRM for online sellers: sales, shipping, stock and staff oversight in one place. (Quote from client may come later — leave a slot, don't fake one.)
- **Elina Academy** — elinaacademy.com — online school for live Hausa and Igbo classes (more languages planned) for children and adults worldwide, especially diaspora families passing on a heritage language. Small group or private lessons.
- **Western Pacific Solutions Limited** — westernpacificsolutionslimited.com — corporate site for a Port Harcourt/Lagos firm in marine support, oil & gas, civil construction, waste management and engineering design.
- Founder's site gideonchukwuoma.com goes in the About/founder line, NOT as a case study.

## Sitemap (single page + anchors, v1)
1. Nav: logo · Work · Services · Labs/Launchpad · About · "Start a project" (button → #contact)
2. Hero: one-line positioning + 3D signature scene + primary CTA "Start a project", secondary "See our work"
3. Statement: short manifesto paragraph (parallax)
4. Practices: the 4 sections above (cards)
5. Selected work: 3 case studies (large, parallax imagery)
6. How we work: 4 steps (Discover → Design → Build → Grow) — only if it's a real sequence
7. Launchpad (training young minds): what it is, who it's for, "Apply / Join the waitlist" → contact form with topic preselected
8. About / founder line
9. Contact: form (name, email, company optional, topic select, budget optional, message) → emails hello@eduralabs.com
10. Footer: email, LinkedIn, © year, small nav
+ Floating scroll-to-top button, and a dotted scroll path from the hero to the last section.

## Design constraints
- Apple-minimal: generous whitespace, few typefaces, one signature element, everything else quiet.
- Flat, Apple-style surfaces: no neumorphism. Hairline edges on controls, flat panels for cards. Must keep WCAG contrast (4.5:1 body text, 3:1 control edges).
- 3D: one signature scene (hero) that can echo once later. Lazy-loaded, static fallback, off under prefers-reduced-motion and on low-power devices.
- Smooth scroll (Lenis) + parallax (GSAP ScrollTrigger). All motion disabled under prefers-reduced-motion.
- Performance budget: good LCP on mid-range Android over 4G. Hero text renders before 3D.
- Avoid template looks: no cream+serif+terracotta, no near-black+acid-green, no big-number-over-label gradient heroes.

## Stack
Next.js (App Router, TypeScript) + Tailwind CSS v4, lenis, gsap, @react-three/fiber + @react-three/drei. Deployed on Vercel. Contact form via Web3Forms (free, no backend; key in NEXT_PUBLIC_WEB3FORMS_KEY).
