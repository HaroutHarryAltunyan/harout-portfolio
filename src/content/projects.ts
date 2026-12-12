import type { ArchiveProject } from "./types";

/**
 * Foundational projects from the UC Berkeley full-stack program.
 * Repository visibility checked with the GitHub API on 2026-11-02. Private repos are labelled, never linked.
 * No live demos are listed: the only documented one (React Portfolio on Render) no longer responds.
 */
export const archive: ArchiveProject[] = [
  {
    name: "Weather Dashboard",
    category: "Server-side APIs",
    description: "A browser dashboard that shows current conditions and a five-day forecast for any searched city.",
    stack: ["HTML", "CSS", "JavaScript", "OpenWeather API", "localStorage"],
    challenge: "Chaining geocoding and forecast requests and reducing three-hour forecast slots into daily summaries.",
    learning: "Working with third-party REST APIs, async fetch flows and persisting search history in the browser.",
    repo: { name: "06-TheServerSideAPIweatherDash", public: true },
  },
  {
    name: "Task Board",
    category: "Third-party APIs",
    description: "A Kanban-style board for adding project tasks and dragging them between progress columns.",
    stack: ["jQuery", "jQuery UI", "Day.js", "Bootstrap", "localStorage"],
    challenge: "Color-coding tasks by deadline and keeping drag-and-drop state in sync with storage.",
    learning: "Integrating libraries, date handling and event-driven DOM updates.",
    repo: { name: "05-TheThirdPartyAPItask", public: true },
  },
  {
    name: "Professional README Generator",
    category: "Node.js CLI",
    description: "A command-line tool that asks about a project and writes a complete, formatted README.",
    stack: ["Node.js", "Inquirer", "fs"],
    challenge: "Turning free-form answers into consistent Markdown sections, badges and a table of contents.",
    learning: "Building CLIs, prompting users and generating files from templates.",
    repo: { name: "09-TheNode.jsReadMeGenerator", public: true },
  },
  {
    name: "SVG Logo Maker",
    category: "Object-oriented programming",
    description: "A CLI that takes a shape, colors and text and saves a matching SVG logo.",
    stack: ["Node.js", "Inquirer", "ES classes", "SVG"],
    challenge: "Modeling shapes as classes that share a render interface.",
    learning: "Inheritance, encapsulation and testing small units of rendering logic.",
    repo: { name: "10-Object-oriented-Programming-SVG-Logo-Maker", public: false },
  },
  {
    name: "Note Taker",
    category: "Express.js",
    description: "A note-taking app with an Express back end that saves and deletes notes in a JSON store.",
    stack: ["Node.js", "Express", "REST", "JSON storage"],
    challenge: "Designing GET, POST and DELETE routes with unique IDs and safe file writes.",
    learning: "Express routing, middleware and connecting a front end to an API.",
    repo: { name: "11-TheExpress.jsNoteTaker", public: true },
  },
  {
    name: "Employee Tracker",
    category: "SQL",
    description: "A command-line content management system for a company's departments, roles and employees.",
    stack: ["Node.js", "Inquirer", "PostgreSQL"],
    challenge: "Modeling relational tables and joining them for readable reports.",
    learning: "Schema design, seeds, parameterized queries and relational joins.",
    repo: { name: "12-TheSQlEmployeeTracker", public: false },
  },
  {
    name: "MVC Tech Blog",
    category: "Model-View-Controller",
    description: "A CMS-style blog where developers publish posts and comment on each other's work.",
    stack: ["Node.js", "Express", "Handlebars", "Sequelize", "Sessions"],
    challenge: "Separating models, views and controllers and protecting routes with session auth.",
    learning: "MVC structure, ORMs, server-side templates and authentication.",
    repo: { name: "14-TheMVCtechBlog", public: true },
  },
  {
    name: "NoSQL Social Network API",
    category: "NoSQL",
    description: "An API for a social network where users share thoughts, react and manage friend lists.",
    stack: ["Node.js", "Express", "MongoDB", "Mongoose"],
    challenge: "Modeling nested reactions as subdocuments and keeping friend references consistent.",
    learning: "Document modeling, virtuals and REST design without a relational schema.",
    repo: { name: "18-TheNoSQLsocialNetAPI", public: false },
  },
  {
    name: "PWA Text Editor",
    category: "Progressive web apps",
    description: "A single-page text editor that installs like an app and keeps working offline.",
    stack: ["JavaScript", "Webpack", "Service workers", "IndexedDB"],
    challenge: "Configuring caching and storage fallbacks so edits survive going offline.",
    learning: "Service workers, manifests, bundling and client-side persistence.",
    repo: { name: "19-ThePWAtextEditor", public: false },
  },
  {
    name: "React Portfolio",
    category: "React",
    description: "A single-page React portfolio with project, resume and contact views.",
    stack: ["React", "Vite", "Material UI"],
    challenge: "Component structure, client-side routing and responsive layout.",
    learning: "React state, props, reusable components and deployment.",
    repo: { name: "20-TheReactPortfolio", public: false },
  },
  {
    name: "MERN Book Search Engine",
    category: "MERN + GraphQL",
    description: "A Google Books search app refactored from a REST API to GraphQL with Apollo Server.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Apollo GraphQL", "JWT"],
    challenge: "Replacing REST routes with typeDefs and resolvers while keeping auth working end to end.",
    learning: "GraphQL schema design, Apollo client caching and token-based auth.",
    repo: { name: "21-TheMERNbookSeachEngine", public: false },
  },
];

export type OtherWork = {
  name: string;
  category: string;
  description: string;
  stack: string[];
  href?: string;
  repo?: string;
  /** Slug of this project's case page under /work. */
  caseSlug?: string;
};

export const otherWork: OtherWork[] = [
  {
    name: "ADRI",
    caseSlug: "adri",
    category: "Client work · Live (early access)",
    description:
      "Attorney-supervised legal operating system, live in early access with a public site, web app, client portal and an Android app on Google Play (iOS in App Store review). Ask ADRI is a conversational counsel that plans each turn as a dependency graph, researches statutes, regulations and case law (US Code, California codes, eCFR, GovInfo, CourtListener), and verifies every citation and quotation under a per-turn cost ceiling, with an evidence view down to the source text and a strict, admin-recorded model routing policy. Around it, 142 modules (116 available, 26 partial): document intelligence with compare and redline, versioned artifacts with attorney review and export, trust accounting with three-way reconciliation, LEDES billing and finance, a rule-versioned deadline engine and legal calculators, criminal defense, litigation, eDiscovery and Bates productions, contracts, corporate records and cap tables, compliance and conflicts, Microsoft 365 email, transcription, Stripe subscriptions and 42 practice packages with MFA-bound activation. The phone app matches the web module for module. Rules and jurisdiction packs are proposed and not yet attorney-validated.",
    stack: ["Next.js", "React", "TypeScript", "Fastify", "Expo", "Python", "FastAPI", "PostgreSQL + pgvector", "Azure Container Apps", "Azure OpenAI", "Stripe", "OpenTelemetry", "Playwright"],
    // Public site, web app and client portal live on Azure; Android live on Google Play, iOS 1.0.4 waiting for review; main has 1,625 commits and 257 migrations; web navigation registry lists 116 available + 26 partial modules (checked 2026-12-11); Stripe live mode had no customers on 2026-12-10; repository is private.
    href: "https://adrilegal.com",
  },
  {
    name: "FISCALIS",
    caseSlug: "fiscalis",
    category: "Client work · Health Aevum AI Inc. · Site live, platform in development",
    description:
      "AI accounting, CPA and CFO platform for firms and businesses. The public site is live; the platform is in development: a versioned financial event contract, a multi-tenant API with API keys and row-level security, idempotent event ingestion, approvals before anything posts, a ledger that can run natively or alongside an external one, QuickBooks Online and Stripe connectors, financial statements, and TypeScript and Python SDKs. Each capability carries its own status, and anything not yet verified is shown as unavailable.",
    stack: ["TypeScript", "Fastify 5", "Next.js 15", "PostgreSQL", "Row-level security", "Python", "QuickBooks Online API", "Stripe", "Vercel"],
    // Site live at fiscalisfinance.com on Vercel (checked 2026-12-11); API not deployed; QuickBooks production keys pending; repository is private; 15 commits since 2026-12-11.
    href: "https://fiscalisfinance.com",
  },
  {
    name: "CartNova Direct",
    caseSlug: "cartnova",
    category: "My product · Health Aevum AI Inc. · Live (checkout not open yet)",
    description:
      "Online retailer with its own supplier and fulfillment control plane: a catalog that keeps products separate from supplier offers, server-side checkout with Stripe in test mode, payment, order and purchase-order state machines, a fulfillment engine that places supplier orders, reconciles them and syncs tracking, and a CJdropshipping adapter. The storefront is live on Azure; checkout opens once live payment and supplier keys are connected.",
    stack: ["TypeScript", "Fastify 5", "Next.js 16", "PostgreSQL", "Drizzle ORM", "BullMQ", "Stripe"],
    // Storefront + API live at cartnovadirect.com (Azure Container Apps + Neon) since 2026-12-11; checkout off, no products yet. Repository private.
    href: "https://cartnovadirect.com",
  },
  {
    name: "M Tech Autocare",
    caseSlug: "m-tech-autocare",
    category: "Client work · Live",
    description:
      "Website and shop platform for an independent BMW specialist in Burbank: online booking, staff accounts with MFA and role-based access, repair orders and a live workshop board, digital inspections, versioned estimates with customer approval links, invoices, parts inventory, warranty and a customer My Garage portal. Online payments, email and SMS are built but stay off until the shop connects its own accounts.",
    stack: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL (Neon)", "Drizzle ORM", "Playwright", "Vercel"],
    // Live production deployment (checked 2026-11-27); repository is private.
    href: "https://mtech-autocare.vercel.app",
  },
  {
    name: "Altunyan Digital",
    category: "My studio · Live",
    description:
      "Site for Altunyan Digital, my digital engineering studio: a React Three Fiber hero with a no-WebGL fallback, case studies of my products and client work, and a deterministic project estimator. Tested with Playwright and axe against WCAG 2.2 AA.",
    stack: ["Next.js 16", "React 19", "TypeScript", "React Three Fiber", "Three.js", "Tailwind CSS", "Playwright", "Vercel"],
    // Live at altunyandigital.com on Vercel (checked 2026-12-09); repository is private.
    href: "https://altunyandigital.com",
  },
  {
    name: "Philly on the Block",
    category: "Client work · Live",
    description:
      "Restaurant ordering, reservations and staff dashboard with Stripe checkout, coupons and stock tracking, deployed on Cloudflare.",
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS 4", "Drizzle ORM", "Cloudflare D1", "Stripe"],
    href: "https://phillyontheblock.com",
    repo: "https://github.com/HaroutHarryAltunyan/Philly-On-The-Block",
  },
  {
    name: "Der Ohanessian & Associates",
    category: "Client work · Live",
    description:
      "Cinematic marketing site for a Los Angeles accounting, tax and audit firm: procedural Three.js scenes that fall back to static art on low-power devices, a validated contact form and an AI support chat that answers only from the site's own content.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "React Three Fiber", "GSAP", "Zod", "Claude API", "Vercel"],
    href: "https://derohanessianandassociates.com",
    // Private repository (checked 2026-11-24): labelled, not linked.
  },
  {
    name: "OXYLUS",
    caseSlug: "oxylus",
    category: "OXYLUS Technologies Inc. · CEO/CTO · In development",
    description:
      "Soil-water digital twin for a grapevine pilot in Armenia's Ararat Valley: a Python science engine and FastAPI twin service, a React web research console and an Expo mobile companion. Research only, not validated, synthetic demo data; every model output shows its computed evidence level.",
    stack: ["Python", "FastAPI", "uv", "React 18", "Vite", "TypeScript", "Expo", "React Native"],
    // Public static snapshot of the web research console on GitHub Pages; repository is private (checked 2026-11-24).
    href: "https://haroutharryaltunyan.github.io/OXYLUS/",
  },
];
