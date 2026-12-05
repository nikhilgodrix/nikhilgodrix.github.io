// All the words on the site live here. Edit this file to change copy, projects or links.

export const person = {
  name: "Nikhil Teltumbade",
  initials: "NT",
  role: "Founder & CEO, Godrix",
  title: "Senior full-stack engineer",
  location: "Mumbai, India",
  reach: "Clients worldwide",
  since: 2019,
  email: "nikhil@godrixmobility.com",
  linkedin: "https://www.linkedin.com/in/nikheil-teltumbade-41b349a2/",
  github: "https://github.com/nikhilgodrix",
  company: "https://www.godrixmobility.com",
  fiverr: "https://www.fiverr.com/mobiincorp",
  cv: "./Nikhil-Teltumbade-CV.pdf",
  photo: "./nikhil-teltumbade.jpg",
};

export const nav = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  lines: ["I design, build", "and run software", "products."],
  flapPrefix: "Now shipping",
  flapWords: ["derivatives trading platforms", "systematic trading systems", "multi-tenant SaaS", "AI agents & MCP servers", "backend infrastructure", "design systems"],
  intro:
    "Senior full-stack engineer and founder of Godrix. I build real-time, financial and data-heavy systems where correctness and latency both matter, for clients around the world and for our own products.",
};

export const readouts = [
  { label: "Years running Godrix", value: new Date().getFullYear() - 2019, unit: "yrs" },
  { label: "Stock Fly commits (≈)", value: 780, unit: "" },
  { label: "Symbols backtested", value: 649, unit: "" },
  { label: "Fiverr rating", value: 5.0, unit: "/ 5", decimals: 1 },
];

export const statement = {
  text: "I own the whole line: schema and invariants, API and real-time transport, front-end performance, and the server it runs on.",
  accent: ["whole", "line"],
};

export type Project = {
  name: string;
  kind: string;
  status: string;
  summary: string;
  tags: string[];
  specs: { k: string; v: string }[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    name: "Stock Fly",
    kind: "Derivatives trading platform · NFO / MCX",
    status: "Lead engineer · 2024–2026",
    summary:
      "A multi-exchange futures platform I designed, shipped and operated end to end. Positions run as an explicit state machine, lots are tracked FIFO with invariants checked after every transaction, and all money maths goes through one decimal.js engine. Every tick fans out from a single exchange subscription to admin, agent and trader screens.",
    tags: ["React 18", "TypeScript", "Node.js", "Socket.IO", "Redis", "PostgreSQL", "AG Grid"],
    specs: [
      { k: "Exchanges", v: "NFO · MCX" },
      { k: "Commits", v: "~780" },
      { k: "Tick path", v: "WS → Redis → Socket.IO" },
      { k: "Money maths", v: "decimal.js" },
      { k: "Sized for", v: "5,000 users" },
    ],
    link: { href: "https://stockfly.pro", label: "stockfly.pro" },
  },
  {
    name: "Signals3",
    kind: "Autonomous systematic trading · Binance USDT-M",
    status: "Live · 2026",
    summary:
      "A live multi-symbol momentum strategy with its own backtester, validation and operations tooling. The backtest charges real fees, funding and intra-candle liquidation; a block-bootstrap Monte Carlo sized how much of the edge has to be real before any capital goes in.",
    tags: ["TypeScript", "Node.js", "SQLite", "Binance API", "PM2"],
    specs: [
      { k: "Symbols", v: "649" },
      { k: "Monte Carlo", v: "4,000 paths" },
      { k: "Cycle", v: "15 min" },
      { k: "Commits", v: "406" },
      { k: "Runs on", v: "1 GB droplet" },
    ],
  },
  {
    name: "Greatbase",
    kind: "PostgreSQL backend platform",
    status: "Deployed · in development",
    summary:
      "A Supabase-compatible backend you install with npm or a Windows installer: no Docker and no separate services. Every account can create many databases, each on its own dedicated server, with point-in-time recovery.",
    tags: ["PostgreSQL", "Node.js", "AWS", "WAL archiving"],
    specs: [
      { k: "Engine", v: "PostgreSQL" },
      { k: "Install", v: "npm / .exe" },
      { k: "Docker", v: "Not needed" },
      { k: "Recovery", v: "Point-in-time" },
      { k: "Scale", v: "1 server / DB" },
    ],
  },
  {
    name: "Godrix Vault",
    kind: "Multi-tenant project workspace",
    status: "Shipped · PWA",
    summary:
      "Collaborative notes and projects with client-facing access. Roles are enforced by PostgreSQL row-level security; finding that the policies re-evaluated the user id on every row and hoisting it cut multi-row query time by about 90%.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Radix UI"],
    specs: [
      { k: "Query time", v: "−90%" },
      { k: "Roles", v: "PM · Client" },
      { k: "Security", v: "Row-level" },
      { k: "Ships as", v: "Installable PWA" },
    ],
  },
  {
    name: "PrimeLedger",
    kind: "Accounting for software companies",
    status: "In use at Godrix",
    summary:
      "TallyPrime-style accounting built for software and IT services firms: GST, TDS, payroll, invoicing and year-end Schedule III with a ready package for the CA. It exports to Tally in one click, and Claude can run it through its own MCP connector.",
    tags: ["Node.js", "SQLite", "MCP", "GST / TDS"],
    specs: [
      { k: "Year-end", v: "Schedule III" },
      { k: "Entities", v: "Prop · LLP · Pvt · OPC" },
      { k: "Export", v: "Tally, 1 click" },
      { k: "AI access", v: "MCP connector" },
    ],
  },
  {
    name: "godrix-ui",
    kind: "Open-source design system",
    status: "Free on npm · MIT",
    summary:
      "My own React component library: 20 themes measured from Awwwards Sites of the Day, each with its own kit of 150+ components. Install one theme and you download only that theme. This website is built with it.",
    tags: ["React", "TypeScript", "Radix UI", "Motion"],
    specs: [
      { k: "Themes", v: "20" },
      { k: "Per theme", v: "150+ parts" },
      { k: "License", v: "MIT" },
      { k: "Install", v: "npm i godrix-ui" },
    ],
    link: { href: "https://www.npmjs.com/package/godrix-ui", label: "npmjs.com/package/godrix-ui" },
  },
];

export type MoreItem = { name: string; what: string; meta: string; href?: string; godrix?: boolean };

export const moreWork: MoreItem[] = [
  { name: "The Prompt Playbook", what: "A free 95-page guide to getting reliable work from AI assistants", meta: "Free ebook", href: "https://www.godrixmobility.com/blog/books.html" },
  { name: "VeroxAI", what: "Web3 token platform rebuild: wallet connection and on-chain reads", meta: "2023–2025 · 295 commits" },
  { name: "SkillNova Learn", what: "AI skills edtech platform, in production", meta: "Next.js · Supabase", href: "https://skillnovalearn.ai", godrix: false },
  { name: "ComplianceHub", what: "MCA and GST deadline tracker with an LLM notice analyser", meta: "2026" },
  { name: "AdForge", what: "Ads and social posting across Meta, Google, X and LinkedIn", meta: "SaaS · early access" },
  { name: "LLM orchestration", what: "Prompt-chaining engine and graphify, a codebase-to-knowledge-graph tool with an MCP server", meta: "2025–2026" },
  { name: "Charting engine", what: "TradingView Lightweight Charts datafeed over a central WebSocket server", meta: "2025" },
  { name: "Client portal & invoicing", what: "Role-scoped client portal, invoicing service and projection calculator", meta: "Next.js · Drizzle" },
];

export const services = [
  {
    name: "Mobile apps",
    detail: "Android and iOS apps, built for production with deployment and maintenance.",
    from: "from $3,500 per platform",
  },
  {
    name: "Web platforms",
    detail: "Websites, dashboards and multi-tenant SaaS, from first screen to running servers.",
    from: "from $2,000",
  },
  {
    name: "AI agents & automation",
    detail: "Claude agents, RAG systems, MCP servers, and ready WhatsApp and email workflows wired into your tools.",
    from: "scoped per workflow",
  },
  {
    name: "AI model training",
    detail: "Models trained on your own business data, inside your own cloud. Your data never leaves your company.",
    from: "scoped per model",
  },
  {
    name: "Custom software instead of SaaS",
    detail: "Your own app, built from our templates, replacing the subscriptions you pay for today, for a monthly fee below what you spend now.",
    from: "monthly subscription",
  },
];

// Services as shown on godrixmobility.com: no price figures (fixed quote after the free audit), linked to the offer pages.
export const servicesGodrix = [
  { name: "AI automation & agents", detail: "Voice agents, WhatsApp, sales follow-up, finance and document workflows, and end-to-end agentic AI.", href: "/services.html", cta: "All services" },
  { name: "Private model training", detail: "Models trained on your own business data, inside your own cloud. Your data never leaves your company.", href: "/private-model-training.html", cta: "How it works" },
  { name: "Custom software subscription", detail: "Your own app built from our templates, replacing the SaaS tools you pay for today, for one monthly fee.", href: "/custom-software-subscription.html", cta: "See the templates" },
  { name: "Web & mobile apps", detail: "Web platforms, Android and iOS apps and backends, built for production and kept running.", href: "/work.html", cta: "Our work" },
];

export const process = [
  { step: "Scope", text: "One call to understand the problem, then a written scope with a fixed price and dates." },
  { step: "Build", text: "Weekly working builds you can click through, not slides about progress." },
  { step: "Ship", text: "Tested, deployed on your own servers or accounts, monitored from day one." },
  { step: "Run", text: "Handover with code, docs and credentials, or we keep running it for you." },
];

export const log = [
  { level: "ok" as const, text: "scope signed · fixed price · dates agreed" },
  { level: "info" as const, text: "build 01 deployed to staging · demo link sent" },
  { level: "ok" as const, text: "client review · 3 changes accepted" },
  { level: "warn" as const, text: "scope change requested · quoted before building" },
  { level: "info" as const, text: "build 04 deployed to staging" },
  { level: "ok" as const, text: "tests passed · 0 failures" },
  { level: "ok" as const, text: "released to production" },
  { level: "info" as const, text: "monitoring on · alerts to the team" },
  { level: "ok" as const, text: "handover · code, docs, credentials" },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "SQL / PL-pgSQL", "Python"] },
  { group: "Frontend", items: ["React 18", "Next.js", "Vite", "Radix UI", "Zustand", "TanStack", "AG Grid", "Motion"] },
  { group: "Backend", items: ["Node.js", "Express", "Socket.IO", "WebSockets", "BullMQ", "Zod", "Jest"] },
  { group: "Data", items: ["PostgreSQL (RLS, PL/pgSQL)", "Supabase", "Redis", "Drizzle", "SQLite"] },
  { group: "Infra", items: ["DigitalOcean", "AWS", "NGINX", "PM2", "Vercel", "Backups & restore"] },
  { group: "AI", items: ["Claude API", "OpenAI-compatible APIs", "Agents & tools", "MCP servers", "RAG"] },
];
