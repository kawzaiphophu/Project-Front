import type { Case, Project } from "../site";

// English copy. th.ts must have exactly the same shape (it is typed as `Content`).
export const en = {
  meta: {
    title: "Somboon Zaiphophu (Kaw) — Full-stack developer",
    description:
      "Full-stack developer in Bangkok. A construction-materials marketplace, an HR platform with a voice assistant, and fintech and property tools, on web and mobile.",
  },
  nav: {
    work: "Work",
    cases: "Case studies",
    about: "About",
    experience: "Experience",
    cta: "Get in touch",
    lang: "ภาษาไทย",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
  },
  hero: {
    pill: "Open to full-stack roles · Bangkok",
    h1: "I design and build web products.",
    h1b: "End to end.",
    intro:
      "I'm Somboon \"Kaw\" Zaiphophu, a full-stack developer at Techflow Solution. I've shipped a construction-materials marketplace, an HR platform with a voice assistant, and fintech and property tools, on web and mobile.",
    ctaWork: "View selected work",
    ctaContact: "Contact",
  },
  worked: { label: "Worked at", years: "2.5+ years in production" },
  work: {
    title: "Selected work",
    sub: "Four products I helped build and ship, from search and data pipelines to the screens people tap every day.",
  },
  alts: {
    heroDash: "Ascend360 admin dashboard",
    allkonsSeller: "Allkons Seller Center: quotation management screen for construction-material stores",
    allkonsBuyer: "Allkons Marketplace: construction materials in one place, delivered to all 77 provinces",
    ascend: "Ascend360 dashboard with the Ascend AI assistant panel open",
    assetme: "Asset Me dashboard on desktop and the Asset Me app on two phones",
    dealerPortal: "Dealer portal",
  },
  projects: {
    allkons: {
      name: "Allkons Marketplace",
      kind: "B2B marketplace · Techflow Solution",
      summary:
        "Thailand's one-stop marketplace for construction materials. Contractors buy cement, steel, pipes and tiles from many stores and get them delivered across all 77 provinces. Stores run their catalog, quotations and orders in Seller Center. I led the rebuild of the legacy system into independent services.",
      highlights: [
        "Two apps: Marketplace for buyers, Seller Center for stores",
        "Elasticsearch product search across a very large catalog",
        "Kafka keeps every service's data in sync",
        "Pricing and promotion engine shared by both sides",
      ],
      tags: ["Next.js", "NestJS", "Elasticsearch", "Kafka", "MySQL"],
      links: [
        { label: "Marketplace", href: "https://mbuyer.allkons.com/login" },
        { label: "Seller Center", href: "https://mseller.allkons.com/login" },
      ],
    },
    ascendhr: {
      name: "Ascend360",
      kind: "AI HR & talent platform",
      summary:
        "An AI-powered HR and talent platform for many organizations at once: hiring, team planning and attribute-based reviews. I built the assistant that fills in forms, creates records and finds data. You can type to it, or just talk.",
      highlights: [
        "Two-way voice assistant on the Gemini Live API",
        "Multi-organization by design",
        "Assistant writes into real forms, not just chat",
      ],
      tags: ["Gemini Live API", "Voice AI", "Multi-tenant"],
      links: [{ label: "ascendhr.asia", href: "https://www.ascendhr.asia/" }],
    },
    assetme: {
      name: "Asset Me",
      kind: "PropTech · Mobile, web, landing",
      summary:
        "A property platform for owners and their tenants: a portfolio of units, rent and contracts, repair requests and an income dashboard. I worked on the mobile app, the web console and the landing page.",
      links: [{ label: "assetme.net", href: "https://www.assetme.net/" }],
    },
    floorplan: {
      name: "Floor Plan",
      kind: "Fintech · Dealer lending",
      summary:
        "Loans for new and used car dealers. Dealers and customers apply and track each loan from application to funding.",
      links: [],
    },
  } satisfies Record<string, Project>,
  cases: {
    title: "Case studies",
    sub: "Two projects up close: what was wrong, what I changed, and how it is put together.",
    problem: "The problem",
    did: "What I did",
    outcome: "Outcome",
    items: [
      {
        id: "allkons",
        project: "Allkons Marketplace",
        title: "Taking a legacy marketplace apart, without stopping the shop",
        problem:
          "Allkons started on a legacy system where everything was tied together. As the catalog and the number of stores grew, it got harder to change one part without touching the rest, and to keep search fast.",
        did: [
          "Led the rebuild into independently deployed NestJS services.",
          "Moved product search to Elasticsearch, so buyers can search and filter a very large catalog.",
          "Put Kafka between the services to keep their data in sync in real time.",
          "Built a pricing and promotion engine that both the Marketplace and Seller Center use.",
        ],
        outcome: [
          "Each service ships on its own through Bitbucket CI/CD",
          "Search stays fast as the catalog grows",
          "One pricing and promotion engine for both apps",
        ],
      },
      {
        id: "ascend",
        project: "Ascend360",
        title: "An HR assistant you can talk to, that actually does the work",
        problem:
          "HR work is mostly forms: positions, competencies, evaluations. People wanted to ask for things in plain words, by voice or by text, instead of clicking through screens.",
        did: [
          "Built a text and two-way voice assistant on the Gemini Live API.",
          "Gave the assistant tools to fill in forms, create records and look up data, not just reply in chat.",
          "Designed it for many organizations at once, each working with its own data.",
        ],
        outcome: [
          "Ask by voice or by typing",
          "The assistant fills real forms and records",
          "Works across many organizations at once",
        ],
      },
    ] satisfies Case[],
  },
  diagram: {
    apps: "Apps · Next.js",
    services: "Services · NestJS",
    data: "Data",
    buyers: "for buyers",
    stores: "for stores",
    bus: "Kafka · event bus",
    truth: "source of truth",
    index: "search index",
    talk: "Talk or type",
    user: "HR user",
    voiceOrText: "voice or text",
    gemini: "two-way voice + text",
    fill: "Fill a form",
    create: "Create record",
    find: "Find data",
    api: "many organizations, each with its own data",
    allkonsLabel:
      "Allkons architecture: two Next.js apps on NestJS services, linked by a Kafka event bus, with MySQL and Elasticsearch",
    ascendLabel: "Ascend360 assistant: the user talks to Gemini Live, which calls app tools against the Ascend360 API",
  },
  services: {
    title: "What I do",
    sub: "One person across the whole product, from the screen to the data behind it.",
    eg: "e.g.",
    items: [
      {
        title: "Front end",
        body: "Fast, accessible interfaces in React, Next.js, Vue and Nuxt, designed in Figma first.",
        eg: "Allkons Marketplace and Seller Center",
      },
      {
        title: "Back end & data",
        body: "NestJS services, REST APIs, MySQL, MongoDB and Redis, with Elasticsearch and Kafka when scale calls for it.",
        eg: "Allkons microservices",
      },
      {
        title: "Mobile",
        body: "React Native and Flutter apps that share an API and a design language with the web.",
        eg: "Asset Me owner app",
      },
      {
        title: "AI in the product",
        body: "Assistants that take real actions inside the app, with voice on the Gemini Live API and automation in n8n.",
        eg: "Ascend360 assistant",
      },
    ],
    processTitle: "How I work",
    process: [
      { step: "Understand", body: "Start from the business problem with the PM and the people who will use it." },
      { step: "Design", body: "Sketch the flow and the screens in Figma before writing code." },
      { step: "Build", body: "Front end, API and data, end to end, against the real backend." },
      { step: "Ship", body: "Small releases through CI/CD, checked with QA along the way." },
      { step: "Improve", body: "Watch it in production with Grafana and automate the busywork with n8n." },
    ],
  },
  about: {
    eyebrow: "About",
    lead: "I came to software from business, and it shows in how I build.",
    body: [
      "I studied business administration, then moved into building software.",
      "My first role was front-end developer at KNACX, where I took a Next.js product from concept to launch and designed its UX/UI in Figma. Today I'm a full-stack developer at Techflow Solution, where I lead work on a large marketplace and build AI into products.",
      "The business side keeps me asking why a feature exists before how to build it.",
    ],
    facts: [
      { k: "Based in", v: "Bangkok, Thailand" },
      { k: "Background", v: "Business administration" },
      { k: "Now", v: "Full-stack at Techflow Solution" },
      { k: "Into", v: "Search, data and AI products" },
    ],
  },
  experience: {
    title: "Experience",
    sub: "Two teams, one direction: owning more of the product with every role.",
    current: "Current",
    items: [
      {
        role: "Full Stack Developer",
        company: "Techflow Solution",
        level: "Mid-level",
        period: "Nov 2024 – Present",
        current: true,
        points: [
          "Lead a large marketplace built as independently deployed services.",
          "Next.js, React, Vue, Nuxt and NestJS on MySQL and Elasticsearch.",
          "Bitbucket CI/CD, n8n automation, close work with PMs, architects and QA.",
        ],
      },
      {
        role: "Front-End Developer",
        company: "KNACX Corporation",
        level: "",
        period: "May 2024 – Nov 2024",
        current: false,
        points: [
          "Took a Next.js product from concept to launch.",
          "Designed the UX/UI in Figma and built it against the real API.",
        ],
      },
    ],
  },
  stack: {
    title: "Stack",
    sub: "What I reach for, day to day.",
    groups: [
      { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Vue", "Nuxt"] },
      { group: "Backend", items: ["Node.js", "NestJS", "Express", "REST", "microservices"] },
      { group: "Data", items: ["MySQL", "MongoDB", "Redis", "Elasticsearch", "Kafka"] },
      { group: "Mobile", items: ["React Native", "Flutter"] },
      { group: "Infrastructure", items: ["Bitbucket CI/CD", "Jenkins", "Nginx", "PM2", "Grafana"] },
      { group: "AI & tools", items: ["Gemini Live API", "n8n", "Claude Code", "Figma"] },
    ],
  },
  contact: {
    title: "Let's build something good.",
    sub: "Hiring for a full-stack role, or have a product in mind? I usually reply within a day.",
    copy: "Copy email",
    copied: "Copied",
    copyFail: "Couldn't copy",
    email: "Email me",
  },
  footer: { location: "Bangkok, Thailand" },
  notFound: {
    title: "Page not found.",
    body: "This page doesn't exist, or it moved.",
    back: "Back home",
  },
};

export type Content = typeof en;
