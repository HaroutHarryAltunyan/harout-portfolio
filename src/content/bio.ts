export const about = {
  heading: "The mind behind the systems",
  paragraphs: [
    "I'm Harout Altunyan, a Los Angeles technology founder and software engineer focused on building intelligent, scalable digital products.",
    "My work combines software engineering, artificial intelligence, systems architecture and entrepreneurship. I approach technology from both sides: I develop the vision, design the architecture, implement the systems and guide products through testing and deployment.",
    "My main areas are AI-powered health technology, digital health intelligence, AI-driven quantitative research, cross-platform mobile apps, distributed backend systems and community platforms.",
  ],
  disciplines: [
    {
      id: "ai",
      label: "AI",
      body: "Multi-agent systems, LLM applications and recommendation engines, designed with safety controls and human oversight.",
    },
    {
      id: "engineering",
      label: "Engineering",
      body: "Full-stack TypeScript and Python across Next.js, React Native, FastAPI and Fastify, organized as monorepos with shared packages.",
    },
    {
      id: "health",
      label: "Health technology",
      body: "Assessments, biomarkers, telehealth and personalized supplements, built with privacy and HIPAA-focused controls from the start.",
    },
    {
      id: "product",
      label: "Product strategy",
      body: "Roadmaps, subscription design and staged launches that enable one approved feature at a time.",
    },
    {
      id: "cloud",
      label: "Cloud infrastructure",
      body: "Azure with Bicep, containers, CI/CD and release gates. Architecture rules are checked by machine so docs and code don't drift.",
    },
    {
      id: "creative",
      label: "Creative direction",
      body: "Naming, wordmarks, packaging systems and cinematic campaign content for the brands I build.",
    },
  ],
};

export type Job = {
  period: string;
  current?: boolean;
  title: string;
  org: string;
  href?: string;
  points: string[];
};

export const experience: Job[] = [
  {
    period: "Aug 2025 – Present",
    current: true,
    title: "Co-Founder & CTO",
    org: "SAECULA (Health Aevum AI Inc.), formerly Healix and AEVUM Health",
    href: "https://saecula.ai",
    points: [
      "Set the product vision, roadmap and technical strategy for an AI-powered health and longevity platform.",
      "Lead architecture across patient web, admin web, iOS and Android, a FastAPI backend, a Fastify API layer and 17 shared packages.",
      "Designed a traceable recommendation engine linking assessment answers to signals, ingredients, domains and supplement packs.",
      "Moved production infrastructure to Azure with Bicep, ADRs, machine-enforced architecture rules and a launch scorecard.",
      "Shipped the iOS app to the App Store in December 2026.",
      "Led the rebrands from Healix to AEVUM Health to SAECULA.",
    ],
  },
  {
    period: "2026 – Present",
    current: true,
    title: "Founder & Engineer",
    org: "Altunyan AI Hedge Fund",
    href: "https://altunyanaihedgefund.com",
    points: [
      "Built an AI-native research and paper-trading platform with a hard wall between the agents that propose trades and the system that executes them.",
      "Designed a LangGraph research council (fundamental, technical, sentiment, macro, quant → CIO) over point-in-time market, SEC and alternative data.",
      "Wrote a deterministic, property-tested risk engine with final veto, mandatory human approval, reconciliation before retry and an append-only, hash-chained ledger.",
      "Validate strategies walk-forward at 2× costs against equal-weight and SPY benchmarks, and publish when they fail.",
    ],
  },
  {
    period: "Dec 2026 – Present",
    current: true,
    title: "Lead Engineer, client project",
    org: "ADRI",
    href: "https://adrilegal.com",
    points: [
      "Building ADRI, an attorney-supervised legal operating system, live in early access at adrilegal.com: public site, web app and client portal on Azure Container Apps, plus an Expo phone app live on Google Play and in App Store review; 1,600+ commits and 257 database migrations since December 8, 2026.",
      "Built Ask ADRI on Counsel 2.0: each turn becomes a typed plan, researches statutes, regulations and case law, and passes per-dimension citation and quotation checks with bounded correction rounds, a per-turn cost ceiling, an evidence view down to the source offsets and a strict model routing policy recorded by the firm's admin.",
      "Designed the security model: Argon2id auth, TOTP and passkey MFA with step-up, Entra ID SSO, forced row-level security, ethical walls, per-organization keys in Key Vault, a hash-chained audit log, an adversarial test suite, restore drills and release gates.",
      "Shipped 142 modules (116 available, 26 partial), with mobile parity: document intelligence, versioned artifacts with attorney review, double-entry trust accounting with three-way reconciliation, LEDES billing, a rule-versioned deadline engine, legal calculators, litigation and eDiscovery, contracts, cap tables, Microsoft 365 email, transcription, Stripe subscriptions and 42 practice packages. ADRI never files or sends on its own.",
    ],
  },
  {
    period: "Dec 2026 – Present",
    current: true,
    title: "Lead Engineer, client project",
    org: "FISCALIS (Health Aevum AI Inc.)",
    href: "https://fiscalisfinance.com",
    points: [
      "Building FISCALIS, an AI accounting, CPA and CFO platform; the public site is live at fiscalisfinance.com and the platform is in development.",
      "Designed a versioned financial event contract and a multi-tenant Fastify API with API keys, row-level security, idempotent ingestion, approvals before posting and financial statements.",
      "Built a ledger that runs natively or alongside an external one, QuickBooks Online and Stripe connectors, and TypeScript and Python SDKs.",
    ],
  },
  {
    // Role and entity confirmed by the user 2026-12-11; repo started 2026-12-11, not deployed.
    period: "Dec 2026 – Present",
    current: true,
    title: "Founder",
    org: "CartNova Direct (Health Aevum AI Inc.)",
    href: "https://cartnovadirect.com",
    points: [
      "Building CartNova Direct, an online retailer with its own supplier and fulfillment control plane; the storefront is live at cartnovadirect.com on Azure Container Apps, with checkout opening once live payment and supplier keys are connected.",
      "Built a TypeScript monorepo with a Fastify API, a Next.js storefront and a BullMQ worker over PostgreSQL: server-side checkout with Stripe in test mode and verified webhooks, state machines for payment, order and purchase orders, and a fulfillment engine with a CJdropshipping adapter.",
    ],
  },
  {
    period: "Nov 2026 – Present",
    current: true,
    title: "Founder",
    org: "Altunyan Digital",
    href: "https://altunyandigital.com",
    points: [
      "Started a digital engineering studio that designs, builds and runs websites and software platforms for clients.",
      "Built the studio site: a React Three Fiber hero with a static fallback, case studies and a deterministic project estimator, tested against WCAG 2.2 AA.",
    ],
  },
  {
    period: "Nov 2026",
    title: "Lead Engineer, client project",
    org: "M Tech Autocare",
    href: "https://mtech-autocare.vercel.app",
    points: [
      "Built the website and a shop platform for an independent BMW specialist in Burbank, delivered in twelve phases and live on Vercel with Neon PostgreSQL.",
      "Staff side: MFA, role-based access, an append-only audit log, repair orders, a live workshop board, inspections, versioned estimates, invoices, parts inventory and warranty.",
      "Customer side: online booking, estimate approval links and a My Garage portal. Payments and messaging are built and switched off until the shop connects its own accounts.",
    ],
  },
  {
    period: "Aug 2026 – Present",
    current: true,
    title: "Full-Stack Developer, client project",
    org: "Philly on the Block",
    href: "https://phillyontheblock.com",
    points: [
      "Built the restaurant's online ordering, table reservations and staff dashboard end to end.",
      "Integrated Stripe checkout with add-ons, coupons, stock tracking and configurable fees and tax.",
      "Deployed on Cloudflare with a D1 database and a one-time setup flow for the admin passcode.",
    ],
  },
  {
    // California SOS bizfile: OXYLUS Technologies Inc., entity 4811141, CA stock corporation, initial filing 11/12/2021 (checked 2026-11-24).
    period: "Nov 2021 – Present",
    current: true,
    title: "CEO/CTO",
    org: "OXYLUS Technologies Inc.",
    href: "https://haroutharryaltunyan.github.io/OXYLUS/",
    points: [
      "Building a research soil-water digital twin for a grapevine pilot in the Ararat Valley, Armenia.",
      "Set up an evidence-gated workflow: model status is computed from sealed test evidence, never declared.",
      "Built a FastAPI twin service, a React web research console and an Expo mobile companion, all labelled research-only on synthetic data.",
    ],
  },
  {
    period: "Nov 2026",
    title: "Full-Stack Developer, client project",
    org: "Der Ohanessian & Associates",
    href: "https://derohanessianandassociates.com",
    points: [
      "Designed and built the firm's marketing site with procedural Three.js scenes, GSAP scroll motion and tiered fallbacks for low-power devices.",
      "Added a validated, rate-limited contact form and an AI support chat grounded only in the site's own content.",
      "Deployed on Vercel at derohanessianandassociates.com.",
    ],
  },
  {
    period: "2024 – Present",
    title: "Founder & Product Architect",
    org: "HyeLynk",
    href: "https://www.hyelynk.ai",
    points: [
      "Built and launched a social and community commerce platform for the Armenian diaspora, live as an invite-only beta at www.hyelynk.ai.",
      "Fastify 5 API, Next.js 15 web and an Expo app for iOS and Android, on Azure Container Apps with Bicep; 3,000+ commits and 860+ merged pull requests.",
      "Shipped encrypted messaging, calls and live streams on LiveKit, AI feed ranking and moderation, and HYE on Hedera mainnet with Ledger and Citadel hardware signing.",
      "Built a finance back office on an in-house general ledger: 1099-NEC support with encrypted tax IDs, sales tax worksheets, budgets and a daily one-way QuickBooks Online sync.",
    ],
  },
  {
    period: "2023 – 2024",
    title: "Software Engineer & Security Researcher",
    org: "Independent projects",
    points: [
      "Built full-stack apps with React, Node.js, Express, PostgreSQL and MongoDB.",
      "Ran penetration tests in a home lab covering SQL injection, XSS, CSRF, SSRF and privilege escalation.",
      "Prototyped on-device media moderation in React Native with TensorFlow Lite.",
    ],
  },
];

export const journey = [
  {
    phase: "Foundations",
    period: "Before 2024",
    title: "Curiosity across disciplines",
    body: "Self-directed study in business, science, mathematics and cybersecurity led to software as the way to build what I was imagining.",
  },
  {
    phase: "Software engineering",
    period: "2024 – 2025",
    title: "UC Berkeley full-stack program",
    body: "JavaScript, React, Node.js, Express, SQL, NoSQL, REST APIs, full-stack architecture and deployment.",
  },
  {
    phase: "Building applications",
    period: "2024 – 2025",
    title: "Eleven foundational projects",
    body: "From a weather dashboard to a MERN book search engine with GraphQL. Each one added a layer of the stack.",
  },
  {
    phase: "Building startups",
    period: "2024 – 2025",
    title: "HyeLynk, then SAECULA",
    body: "Moved from assignments to architecting real platforms: microservices, mobile apps, payments and infrastructure.",
  },
  {
    phase: "AI systems",
    period: "2025 – Present",
    title: "Intelligence as architecture",
    body: "LLM applications, AI agents, recommendation engines, health intelligence, digital twins, AI-driven quantitative research and distributed AI services.",
  },
  {
    phase: "Current work",
    period: "Now",
    title: "AI connected to real lives",
    body: "Building intelligent products that connect AI with meaningful, real-world experiences.",
  },
];

export const philosophy = [
  { title: "Build with purpose", body: "Technology should solve meaningful problems." },
  { title: "Think in systems", body: "Great products depend on the architecture beneath the interface." },
  { title: "Engineer for scale", body: "Design systems that can evolve without sacrificing reliability." },
  {
    title: "Connect intelligence with experience",
    body: "AI becomes valuable when it improves real human experiences.",
  },
  { title: "Never stop building", body: "Experimentation, learning and iteration are how anything new gets made." },
];

export const focus = [
  {
    title: "Advancing AI health intelligence",
    body: "Growing SAECULA after its App Store launch and bringing the web and Android apps to general availability.",
    accent: "cyan",
  },
  {
    title: "Connecting communities",
    body: "Growing HyeLynk's invite-only beta and bringing the iOS and Android apps through store release.",
    accent: "ember",
  },
  {
    title: "Researching markets with AI",
    body: "Growing the Altunyan AI Hedge Fund's research and paper-trading platform, where every strategy has to beat its benchmark out of sample and every order passes risk checks and a human.",
    accent: "purple",
  },
] as const;

export const education = {
  program: {
    school: "University of California, Berkeley",
    detail: "Full Stack Web Development Program (UC Berkeley Extension)",
    period: "2024 – 2025",
    certificate: {
      name: "Berkeley Coding Boot Camp",
      completed: "January 30, 2025",
      verifyUrl: "https://www.parchment.com/u/s/tI2T",
    },
    focus: [
      "Full-stack engineering",
      "Frontend development",
      "Backend development",
      "Databases",
      "APIs",
      "Application deployment",
      "Software development practices",
    ],
  },
  background:
    "Alongside the program I've studied cybersecurity and ethical hacking in a home lab, machine learning with PyTorch and TensorFlow, and mathematics through calculus and algorithms. These are self-directed studies, not degrees or certifications.",
  learning: [
    "Artificial intelligence",
    "Distributed systems",
    "Machine learning",
    "Cloud architecture",
    "Software security",
    "Computational modeling",
    "Product engineering",
  ],
};
