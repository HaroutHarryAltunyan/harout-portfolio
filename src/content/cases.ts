import type { Venture } from "./types";

/**
 * Case pages for client work and research projects.
 * Feature statuses come from each repository on 2026-12-11 (registries, flags,
 * capability manifests and status docs), not from memory. "verified" means the
 * feature is in the product today; "in-development" means built but partial,
 * behind a switch or not yet connected; "planned" means not built.
 */
const CHECKED = "2026-12-11";

export const adri: Venture = {
  slug: "adri",
  name: "ADRI",
  category: "Legal operating system · Client project",
  role: "Lead Engineer, client project",
  period: "Dec 2026 – Present",
  tagline: "Legal intelligence with the attorney in control.",
  site: { label: "adrilegal.com", href: "https://adrilegal.com" },
  shots: { desktop: "shots/adri-d.webp", mobile: "shots/adri-m.webp", alt: "ADRI home page at adrilegal.com on desktop and phone" },
  overview: [
    "ADRI (Advanced Digital Reasoning Intelligence) is an attorney-supervised legal operating system: research on primary sources, AI reasoning with citation checks, documents, matters, litigation, corporate work, billing and trust accounting, a client portal and phone apps.",
    "It is live in early access at adrilegal.com. The Android app is on Google Play and the iOS app is in App Store review. AI results are drafts for an attorney, and ADRI never files or sends on its own.",
  ],
  responsibilities:
    "I lead architecture and full-stack engineering across the API, web app, client portal, public site, AI orchestrator and both mobile apps, plus the Azure infrastructure, security model and releases.",
  metrics: [
    { value: "1,600+", label: "commits on main since Dec 8, 2026", source: "git rev-list origin/main: 1,625", checked: CHECKED },
    { value: "142", label: "modules: 116 available, 26 partial", source: "release states in apps/web/src/lib/navigation/registry.ts", checked: CHECKED },
    { value: "257", label: "database migrations", source: "packages/database/migrations on origin/main", checked: CHECKED },
  ],
  capabilities: [
    {
      id: "ask",
      title: "Ask ADRI counsel",
      status: "verified",
      summary:
        "A conversational counsel with 12 modes that plans each turn, researches, drafts and checks every citation and quotation against the source text. Which model produced and which verified each answer is recorded.",
      points: ["Saved conversations", "Context ledger", "Automatic routing", "Fork and save to matter", "Veritas citation checks", "Attorney-reviewed artifacts", "DOCX / PDF / XLSX export"],
    },
    {
      id: "research",
      title: "Legal research on primary sources",
      status: "in-development",
      summary:
        "Research is available; case law, statutes and regulations, citation intelligence and legal monitoring are partial. No citator is licensed, so later treatment of a case is reported as not checked.",
      points: ["US Code", "eCFR", "Federal court rules", "California codes", "Delaware Code", "CourtListener", "Federal Register monitoring", "Firm knowledge base", "Jurisdiction explorer"],
    },
    {
      id: "matters",
      title: "Matters, clients and intake",
      status: "verified",
      summary: "Matters, clients and contacts with conflict checks across parties and aliases, ethical walls and closure with retention review.",
      points: ["Matters and cases", "Client intake", "Conflict checks", "Ethical walls", "Referrals", "Command center", "Inbox and notifications"],
    },
    {
      id: "documents",
      title: "Document intelligence",
      status: "verified",
      summary: "Malware-scanned vault, drafting, review, extraction, comparison and redlining. Court forms and third-party e-signature are partial.",
      points: ["Vault", "Drafting", "Review and analyze", "Extractor", "Compare and redline", "Templates", "E-signature packets (partial)"],
    },
    {
      id: "litigation",
      title: "Litigation and eDiscovery",
      status: "verified",
      summary: "A litigation command center with evidence, discovery and Bates productions, depositions, motions, filing records, trial prep and settlements. Appeals is partial.",
      points: ["Evidence", "Discovery and Bates", "Protective orders", "Witnesses and depositions", "Motions", "Hearings", "Trial prep", "Settlements"],
    },
    {
      id: "corporate",
      title: "Corporate, contracts and compliance",
      status: "verified",
      summary: "Entity formation and governance, cap tables and equity, contracts, transactions, IP and risk registers. The compliance program is partial.",
      points: ["Formation", "Entities and governance", "Cap tables", "Contracts", "M&A", "IP", "Risk registers"],
    },
    {
      id: "deadlines",
      title: "Deadlines and legal calculators",
      status: "in-development",
      summary: "A rule-versioned deadline engine (FRCP, California CCP) with override history, plus calculators. Rule sets are proposed and not yet attorney-validated.",
      points: ["Court deadlines", "Statute of limitations", "Judgment interest", "Settlement distribution", "Filing fees", "Means test", "Intestate distribution"],
    },
    {
      id: "finance",
      title: "Billing, finance and trust",
      status: "verified",
      summary: "Time, billing, LEDES invoices, expenses, retainers, collections and profitability. Trust accounting is a double-entry ledger with three-way reconciliation, in practice mode until validated for a jurisdiction.",
      points: ["Time tracking", "LEDES 1998B / XML", "Expenses", "Retainers", "Collections", "Profitability", "Trust ledger (practice mode)"],
    },
    {
      id: "comms",
      title: "Communications",
      status: "in-development",
      summary: "Client and team messaging are available. Microsoft 365 email, Teams meetings, calls and transcription are built and need provider setup.",
      points: ["Client messages", "Team channels", "Correspondence", "Microsoft 365 email", "Teams", "Calls", "Transcription"],
    },
    {
      id: "ops",
      title: "Practice operations",
      status: "verified",
      summary: "Tasks, projects, workflows, automations, team and knowledge management and reports.",
      points: ["Tasks", "Projects", "Workflows", "Automations", "Reports"],
    },
    {
      id: "portal",
      title: "Client portal and client app",
      status: "verified",
      summary: "A separate client portal with mandatory MFA showing only what the firm shares, and a client phone app with an assistant that answers only from shared material.",
      points: ["Shared documents", "Invoices", "Appointments", "Messages", "Uploads", "App lock"],
    },
    {
      id: "mobile",
      title: "Phone apps",
      status: "verified",
      summary: "One Expo app with module parity with the web app, passkeys and MFA. Live on Google Play; the iOS build is in App Store review.",
      points: ["Expo", "Android on Google Play", "iOS in review", "Passkeys", "Push notifications"],
    },
    {
      id: "console",
      title: "ADRI Console and administration",
      status: "verified",
      summary: "Agents, workflows, models, evaluations, approvals, observability and audit, plus users, roles, security, data governance, 84 practice manifests and a validation center.",
      points: ["Agent studio", "Evaluations", "Approvals", "Observability", "Usage", "Audit", "Package manager"],
    },
    {
      id: "security",
      title: "Security model",
      status: "verified",
      summary: "Argon2id passwords, TOTP and passkey MFA with step-up, Entra ID SSO, forced row-level security with ethical walls, per-organization keys in Key Vault, a hash-chained audit log and release gates. No independent security assessment yet.",
      points: ["Row-level security", "Ethical walls", "Step-up MFA", "Key Vault", "Hash-chained audit", "Restore drills"],
    },
    {
      id: "integrations",
      title: "Integrations",
      status: "in-development",
      summary: "Stripe subscriptions, Microsoft 365, NetDocuments and Google Calendar are built. Google Calendar is off in production until an OAuth client exists, and several providers are tested against mocks only.",
      points: ["Stripe", "Microsoft 365", "NetDocuments", "Google Calendar (off)"],
    },
  ],
  stack: ["TypeScript", "Next.js 16", "React 19", "Fastify", "Python", "FastAPI", "PostgreSQL · pgvector", "Expo", "Azure Container Apps", "Azure OpenAI", "Azure Key Vault", "Playwright"],
  architecture: {
    groups: ["Clients", "API", "Intelligence", "Data", "Platform"],
    nodes: [
      { id: "site", label: "Public site", group: "Clients" },
      { id: "web", label: "Next.js web app", group: "Clients" },
      { id: "portal", label: "Client portal", group: "Clients" },
      { id: "mobile", label: "Expo · Android + iOS", group: "Clients" },
      { id: "api", label: "Fastify API + ClamAV", group: "API" },
      { id: "core", label: "ADRI Core (Python)", group: "Intelligence" },
      { id: "veritas", label: "Veritas verification", group: "Intelligence" },
      { id: "pg", label: "PostgreSQL · RLS · pgvector", group: "Data" },
      { id: "kv", label: "Key Vault", group: "Platform" },
      { id: "aca", label: "Azure Container Apps", group: "Platform" },
    ],
    edges: [
      ["web", "api"],
      ["portal", "api"],
      ["mobile", "api"],
      ["api", "core"],
      ["core", "veritas"],
      ["api", "pg"],
      ["core", "pg"],
      ["api", "kv"],
      ["aca", "api"],
      ["site", "aca"],
    ],
  },
  statusNote:
    "Early access. No practice package, deadline rule or calculator rule set is attorney-validated yet, trust accounting runs in practice mode, there is no licensed citator, and Claude on Microsoft Foundry is blocked, so production runs on Azure OpenAI. Repository is private.",
};

export const fiscalis: Venture = {
  slug: "fiscalis",
  name: "FISCALIS",
  category: "AI accounting & CFO platform · Client project",
  role: "Lead Engineer, client project",
  period: "Dec 2026 – Present",
  tagline: "The AI CFO that asks before it acts.",
  site: { label: "fiscalisfinance.com", href: "https://fiscalisfinance.com" },
  shots: { desktop: "shots/fiscalis-d.webp", mobile: "shots/fiscalis-m.webp", alt: "FISCALIS home page at fiscalisfinance.com on desktop and phone" },
  overview: [
    "FISCALIS brings accounting, close, tax workflows and CFO analysis into one platform for businesses and the firms that serve them, for Health Aevum AI Inc.",
    "The public site is live. The platform is in development: a versioned event contract and a multi-tenant API with a deterministic double-entry ledger, approvals before anything posts, and connectors to QuickBooks Online and Stripe.",
  ],
  responsibilities:
    "I designed and built the event contract, API, ledger, connectors, SDKs, capability manifest and the public site.",
  metrics: [
    { value: "Live", label: "public site at fiscalisfinance.com", source: "Vercel production deployment", checked: CHECKED },
    { value: "4", label: "ledger modes: external, native, analytics, import", source: "ADR-0002 in the FISCALIS repo", checked: CHECKED },
    { value: "2", label: "SDKs: TypeScript and Python", source: "packages/sdk and packages/sdk-python", checked: CHECKED },
  ],
  capabilities: [
    {
      id: "contract",
      title: "Financial event contract",
      status: "in-development",
      summary: "A versioned canonical schema for financial events with idempotent single and batch ingestion and status tracking. Built and tested; the API is not deployed yet.",
      points: ["Event schema v1.1", "Idempotency", "Batch ingestion", "Event status"],
    },
    {
      id: "tenancy",
      title: "Multi-tenant API",
      status: "in-development",
      summary: "Fastify API with row-level security under two database roles, scoped API keys, sessions, invitations and roles, and a tamper-evident audit log.",
      points: ["Row-level security", "Scoped API keys", "Roles", "Audit log"],
    },
    {
      id: "ledger",
      title: "Deterministic ledger",
      status: "in-development",
      summary: "A native double-entry ledger with period locks, immutable entries and reversals, or an external ledger such as QuickBooks with FISCALIS alongside it.",
      points: ["Journals", "Period locks", "Reversals", "Ledger modes"],
    },
    {
      id: "approvals",
      title: "Approvals before posting",
      status: "in-development",
      summary: "Maker-checker approvals bound to a hash of the exact payload, with step-up authentication. AI prepares; people approve.",
      points: ["Maker-checker", "Payload binding", "Step-up"],
    },
    {
      id: "close",
      title: "Statements, reconciliation and close",
      status: "in-development",
      summary: "Financial statements with drill-through, CSV bank reconciliation, a close checklist with snapshots and a two-person reopen.",
      points: ["Statements", "Drill-through", "Bank reconciliation", "Close checklist"],
    },
    {
      id: "connectors",
      title: "QuickBooks Online and Stripe",
      status: "in-development",
      summary: "QuickBooks OAuth, sync, webhooks and write-back, and Stripe webhooks with payout reconciliation. Tested against mocks; Intuit production approval is pending.",
      points: ["QuickBooks Online", "Stripe", "CSV import"],
    },
    {
      id: "webhooks",
      title: "Signed webhooks and SDKs",
      status: "in-development",
      summary: "Outbound signed webhooks with key rotation, retries, a dead-letter queue, replay and SSRF checks, plus TypeScript and Python SDKs.",
      points: ["Signed webhooks", "Dead-letter queue", "TypeScript SDK", "Python SDK"],
    },
    {
      id: "privacy",
      title: "Privacy profiles and capability manifest",
      status: "in-development",
      summary: "Standard, healthcare and legal privacy profiles, and a manifest that keeps each capability's status separate so the site only labels what is real.",
      points: ["Privacy profiles", "Capability manifest", "Compliance evidence contract"],
    },
    {
      id: "ai",
      title: "AI CFO",
      status: "in-development",
      summary: "An orchestrator with a verifier and evaluation gates, tested with a scripted model gateway and off by default.",
      points: ["Orchestrator", "Verifier", "Eval gates"],
    },
    {
      id: "site",
      title: "Public website",
      status: "verified",
      summary: "Business, professional, enterprise, Connect, integrations, pricing, roadmap, security and trust pages, with availability labels driven by the capability manifest.",
      points: ["Static Next.js", "Vercel", "Manifest-driven labels"],
    },
    {
      id: "planned",
      title: "Forecasting, tax and more connectors",
      status: "planned",
      summary: "Forecasting, tax workflows, a firm client portal, SSO and connectors such as Xero, Plaid and NetSuite are on the roadmap and not built.",
    },
  ],
  stack: ["TypeScript", "Fastify 5", "Next.js 15", "PostgreSQL", "Row-level security", "Python", "QuickBooks Online API", "Stripe", "Vercel"],
  architecture: {
    groups: ["Sources", "API", "Books", "Surfaces"],
    nodes: [
      { id: "emit", label: "Customer event emitters", group: "Sources" },
      { id: "qbo", label: "QuickBooks · Stripe", group: "Sources", status: "in-development" },
      { id: "api", label: "Fastify /v1 API", group: "API", status: "in-development" },
      { id: "approve", label: "Approvals", group: "API", status: "in-development" },
      { id: "ledger", label: "Double-entry ledger", group: "Books", status: "in-development" },
      { id: "pg", label: "PostgreSQL · RLS", group: "Books" },
      { id: "site", label: "fiscalisfinance.com", group: "Surfaces" },
      { id: "sdk", label: "TS + Python SDKs", group: "Surfaces" },
    ],
    edges: [
      ["emit", "api"],
      ["qbo", "api"],
      ["sdk", "api"],
      ["api", "approve"],
      ["approve", "ledger"],
      ["ledger", "pg"],
    ],
  },
  statusNote:
    "Site live; platform in development and not generally available. Nothing is released to customers yet and no tax computation is offered. Repository is private.",
};

// CartNova Direct: own venture (Founder, Health Aevum AI Inc.), confirmed by the user 2026-12-11.
// Facts from ~/Desktop/altunyan-commerce (4 commits on 2026-12-11); store not deployed. cartnovadirect.com registered
// 2026-12-11 at GoDaddy and shows a launching-soon page. Screens are captures of the local development build.
export const cartnova: Venture = {
  slug: "cartnova",
  name: "CartNova Direct",
  category: "Online retail & fulfillment platform · My product",
  role: "Founder",
  period: "Dec 2026 – Present",
  tagline: "A retailer that runs its own supply chain.",
  site: { label: "cartnovadirect.com", href: "https://cartnovadirect.com" },
  shots: { desktop: "shots/cartnova-d.webp", mobile: "shots/cartnova-m.webp", alt: "CartNova storefront home page from the development build, on desktop and phone" },
  overview: [
    "CartNova Direct is an online store for practical home, office and travel goods, for Health Aevum AI Inc. Customers buy from CartNova; independent suppliers and integrated dropshippers ship the orders.",
    "The software that decides who fulfils each order, at what cost and margin, is CartNova's own: products are kept separate from supplier offers, prices never fall below a margin floor, and every order and supplier purchase order moves through its own state machine.",
  ],
  responsibilities:
    "I lead the product and designed and built the storefront, admin console, API, worker, pricing, fulfillment engine and supplier integrations.",
  metrics: [
    { value: "4", label: "apps: storefront, admin console, API, worker", source: "apps/ in the CartNova repo", checked: CHECKED },
    { value: "16", label: "shared packages", source: "packages/ in the CartNova repo", checked: CHECKED },
    { value: "54", label: "database tables", source: "Drizzle schema in packages/database", checked: CHECKED },
  ],
  capabilities: [
    {
      id: "storefront",
      title: "Storefront",
      status: "in-development",
      summary: "Catalog, search, product pages, cart, checkout, order confirmation, order tracking, accounts, support and policy pages. Runs in development with simulated products, stock and payments.",
      points: ["Catalog and search", "Cart and checkout", "Order tracking", "Accounts"],
    },
    {
      id: "checkout",
      title: "Server-side checkout",
      status: "in-development",
      summary: "Prices, stock and totals are revalidated on the server; Stripe payments are confirmed only by verified webhooks, and live keys are refused outside production.",
      points: ["Stripe", "Verified webhooks", "No stored card data"],
    },
    {
      id: "orders",
      title: "Order state machines",
      status: "in-development",
      summary: "Separate state machines for payments, orders and supplier purchase orders, with every transition recorded and a transactional outbox for events.",
      points: ["Payment states", "Order states", "Purchase orders", "Outbox"],
    },
    {
      id: "fulfillment",
      title: "Fulfillment engine",
      status: "in-development",
      summary: "Validates orders, places supplier orders, pays and reconciles them and syncs tracking on a queue worker, within spend limits.",
      points: ["Supplier orders", "Reconciliation", "Tracking sync", "Spend limits"],
    },
    {
      id: "cj",
      title: "CJdropshipping adapter",
      status: "in-development",
      summary: "Catalog, categories, orders, cancellation, webhooks and product subscriptions behind a common supplier SDK, tested end to end against a simulated CJ server before any live calls.",
      points: ["Supplier SDK", "Webhooks", "Simulated sandbox"],
    },
    {
      id: "pricing",
      title: "Pricing engine",
      status: "in-development",
      summary: "Integer-cent prices rounded up so the target margin is never missed by rounding, with a minimum margin below which no price is auto-approved.",
      points: ["Integer cents", "Margin floor", "Target margin"],
    },
    {
      id: "admin",
      title: "Admin console",
      status: "in-development",
      summary: "Catalog, suppliers, orders, returns, customers, support, finance, promotions, approvals, audit, alerts and background jobs.",
      points: ["Operations", "Finance", "Approvals", "Audit"],
    },
    {
      id: "site",
      title: "cartnovadirect.com",
      status: "in-development",
      summary: "The domain is registered and shows a launching-soon page; the store itself is not deployed yet.",
    },
    {
      id: "planned",
      title: "Supplier and warehouse portals, more providers, AI agents",
      status: "planned",
      summary: "Supplier self-service, warehouse tools for owned stock, Printful and other providers, and AI recommendations behind human approval are planned and not built.",
    },
  ],
  stack: ["TypeScript", "Fastify 5", "Next.js 16", "React 19", "PostgreSQL", "Drizzle ORM", "BullMQ", "Stripe"],
  architecture: {
    groups: ["Surfaces", "API", "Fulfillment", "Data"],
    nodes: [
      { id: "store", label: "Next.js storefront", group: "Surfaces", status: "in-development" },
      { id: "admin", label: "Admin console", group: "Surfaces", status: "in-development" },
      { id: "api", label: "Fastify API", group: "API", status: "in-development" },
      { id: "stripe", label: "Stripe", group: "API" },
      { id: "worker", label: "BullMQ worker", group: "Fulfillment", status: "in-development" },
      { id: "cj", label: "Supplier SDK · CJ", group: "Fulfillment", status: "in-development" },
      { id: "pg", label: "PostgreSQL · outbox", group: "Data" },
    ],
    edges: [
      ["store", "api"],
      ["admin", "api"],
      ["stripe", "api"],
      ["api", "pg"],
      ["pg", "worker"],
      ["worker", "cj"],
    ],
  },
  statusNote:
    "In development and not launched: cartnovadirect.com shows a launching-soon page, there are no real orders or live payments, and the repository is private.",
};

export const mtech: Venture = {
  slug: "m-tech-autocare",
  name: "M Tech Autocare",
  category: "Automotive platform · Client project",
  role: "Lead Engineer, client project",
  period: "Nov 2026",
  tagline: "Precision engineered. Expertly serviced.",
  site: { label: "mtech-autocare.vercel.app", href: "https://mtech-autocare.vercel.app" },
  shots: { desktop: "shots/mtech-d.webp", mobile: "shots/mtech-m.webp", alt: "M Tech Autocare home page on desktop and phone" },
  overview: [
    "Website and shop platform for an independent BMW specialist in Burbank, California, delivered in twelve phases and live on Vercel with Neon PostgreSQL.",
    "It runs the whole shop: booking, repair orders, a live workshop board, inspections, estimates with customer approval, invoices, parts and warranty, and a customer portal.",
  ],
  responsibilities: "I designed and built the website, the staff platform and the customer portal, with unit and Playwright tests on desktop and mobile.",
  metrics: [
    { value: "12", label: "platform phases delivered", source: "docs/implementation-roadmap.md", checked: "2026-11-27" },
    { value: "10", label: "staff roles, 55 permissions", source: "server-side permission checks in the mtech repo", checked: CHECKED },
    { value: "18", label: "built-in reports", source: "Report Center in the mtech repo", checked: CHECKED },
  ],
  capabilities: [
    { id: "site", title: "Website and booking", status: "verified", summary: "Services, BMW model pages, reviews and warranties, and a booking wizard with photo upload.", points: ["Services", "BMW models", "Reviews", "Booking wizard"] },
    { id: "staff", title: "Staff platform and security", status: "verified", summary: "TOTP MFA for all staff, lockout and session revocation, 10 roles and an append-only audit log enforced by a database trigger.", points: ["MFA", "Roles and permissions", "Audit log", "Command palette"] },
    { id: "crm", title: "Customers and vehicles", status: "verified", summary: "CRM with duplicate detection, vehicles with ownership history, and a calendar that prevents technician double-booking in the database.", points: ["CRM", "Vehicles", "Calendar"] },
    { id: "workshop", title: "Repair orders and workshop board", status: "verified", summary: "Repair orders with a 15-stage lifecycle, a live board over Server-Sent Events, bays, check-in with a damage diagram and a technician workspace.", points: ["Repair orders", "Live board (SSE)", "Check-in", "Technician workspace"] },
    { id: "inspect", title: "Inspections and diagnostics", status: "verified", summary: "Digital inspections, diagnostic scans, NHTSA VIN decoding and recall lookups.", points: ["Inspections", "Diagnostics", "VIN decode", "Recalls"] },
    { id: "estimates", title: "Estimates, invoices and refunds", status: "verified", summary: "Versioned estimates in integer cents with customer approval links, invoices and refunds.", points: ["Estimates", "Approval links", "Invoices", "Refunds"] },
    { id: "parts", title: "Parts, warranty and QC", status: "verified", summary: "Inventory ledger, suppliers, purchase orders, warranty claims and QC checklists.", points: ["Inventory", "Purchase orders", "Warranty", "QC"] },
    { id: "garage", title: "My Garage customer portal", status: "verified", summary: "Customers invited by staff see their vehicles, estimates and history.", points: ["Vehicles", "Estimates", "History"] },
    { id: "ai", title: "AI command center", status: "in-development", summary: "Read-only and draft modes, tested and off in production until the shop adds a key.", points: ["Read-only mode", "Drafts"] },
    { id: "payments", title: "Payments, email and SMS", status: "in-development", summary: "Stripe payments and email are built and switched off until the shop connects its own accounts; SMS consent is captured, sending is not built.", points: ["Stripe", "Email", "SMS consent"] },
  ],
  stack: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL (Neon)", "Drizzle ORM", "Server-Sent Events", "Vitest", "Playwright", "Vercel"],
  architecture: {
    groups: ["Clients", "App", "Data"],
    nodes: [
      { id: "site", label: "Public site + booking", group: "Clients" },
      { id: "staff", label: "Staff platform", group: "Clients" },
      { id: "garage", label: "My Garage", group: "Clients" },
      { id: "app", label: "Next.js server actions", group: "App" },
      { id: "sse", label: "Live board (SSE)", group: "App" },
      { id: "pg", label: "Neon PostgreSQL", group: "Data" },
    ],
    edges: [
      ["site", "app"],
      ["staff", "app"],
      ["garage", "app"],
      ["app", "sse"],
      ["app", "pg"],
    ],
  },
  statusNote: "Live on Vercel. Legal review of estimate and invoice terms, the shop's email domain and payment accounts are pending before full production use. Repository is private.",
};

export const oxylus: Venture = {
  slug: "oxylus",
  name: "OXYLUS",
  category: "Agricultural digital twin · Research",
  role: "CEO/CTO, OXYLUS Technologies Inc.",
  period: "Nov 2021 – Present",
  tagline: "A soil-water digital twin, gated by evidence.",
  site: { label: "Research console", href: "https://haroutharryaltunyan.github.io/OXYLUS/" },
  shots: { desktop: "shots/oxylus-d.webp", mobile: "shots/oxylus-m.webp", alt: "OXYLUS research console on desktop and phone" },
  overview: [
    "OXYLUS is building a research soil-water digital twin for a grapevine pilot in Armenia's Ararat Valley.",
    "Model status is computed from sealed test evidence, never declared. Everything runs on synthetic data, nothing is validated, and the system sends no actuation commands.",
  ],
  responsibilities: "I lead the company and built the science engine, twin service, web console, mobile companion and 3D globe.",
  metrics: [
    { value: "2021", label: "OXYLUS Technologies Inc. incorporated", source: "California SOS filing 2021-11-12", checked: "2026-11-24" },
    { value: "V0–V2", label: "highest evidence levels reached", source: "science/model_registry/models.yaml", checked: CHECKED },
    { value: "G0–G12", label: "gates, all awaiting approval or blocked", source: "reports/gate_status.json", checked: CHECKED },
  ],
  capabilities: [
    { id: "engine", title: "Science engine", status: "in-development", summary: "Van Genuchten-Mualem soil hydraulics, a 1-D Richards solver, FAO-56 reference evapotranspiration and dual crop coefficients, Feddes root uptake, uncertainty and provenance.", points: ["Richards solver", "FAO-56 ET0", "Root uptake", "Uncertainty"] },
    { id: "api", title: "Twin service", status: "in-development", summary: "FastAPI service for sites, profiles, weather, simulations, scenario comparison, model registry and gates.", points: ["Simulations", "Scenarios", "Gates"] },
    { id: "web", title: "Web research console", status: "in-development", summary: "Dashboard, twin map with NASA imagery, simulations, scenarios, weather, models and reports, with a public static snapshot.", points: ["Dashboard", "Twin map", "Reports"] },
    { id: "mobile", title: "Mobile companion", status: "in-development", summary: "Expo app with map, simulations, scenarios and offline field notes; runs locally only.", points: ["Field notes", "Offline cache"] },
    { id: "earth", title: "3D earth twin", status: "in-development", summary: "A public 3D globe on a CC0 NASA GIBS basemap, adapted from the MIT-licensed God's Eye View with tracking layers removed.", points: ["NASA GIBS", "Open terrain"] },
    { id: "field", title: "Field validation", status: "planned", summary: "Observations and calibration in the Armenia pilot are blocked on field access." },
  ],
  stack: ["Python", "FastAPI", "uv", "React 18", "Vite", "TypeScript", "Expo", "React Native", "Three.js"],
  architecture: {
    groups: ["Science", "Service", "Surfaces"],
    nodes: [
      { id: "engine", label: "Science engine", group: "Science", status: "in-development" },
      { id: "registry", label: "Model registry + evidence", group: "Science" },
      { id: "api", label: "FastAPI twin service", group: "Service", status: "in-development" },
      { id: "web", label: "Web console", group: "Surfaces" },
      { id: "mobile", label: "Expo companion", group: "Surfaces" },
      { id: "earth", label: "3D globe", group: "Surfaces" },
    ],
    edges: [
      ["engine", "registry"],
      ["engine", "api"],
      ["api", "web"],
      ["api", "mobile"],
    ],
  },
  statusNote: "Research only, on synthetic data. Not validated, no field data yet, and no actuation. Repository is private.",
};

export const cases = [adri, fiscalis, cartnova, mtech, oxylus];
