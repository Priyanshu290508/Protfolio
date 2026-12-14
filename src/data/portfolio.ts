export interface ExperienceItem {
  id: string;
  label: string;
  role: string;
  period: string;
  detail: string;
  tagClass: string;
  dotClass: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tags: string[];
  summary: string;
  year: string;
  metric: string;
  metricCaption: string;
  liveUrl?: string;
  githubUrl?: string;
  actionLabel: string;
  highlights: string[];
  accentTint: string;
}

export interface WorkPrinciple {
  id: string;
  number: string;
  title: string;
  description: string;
  layerIndex: number;
}

export interface CapabilityItem {
  id: string;
  title: string;
  visualType: "web" | "ai" | "cs";
  techChips: string[];
  linkedSkills: string[];
}

export interface SkillItem {
  name: string;
  capabilityId: CapabilityItem["id"];
  iconKey:
    | "react"
    | "ts"
    | "fastapi"
    | "db"
    | "java"
    | "webhook"
    | "whatsapp"
    | "gemini"
    | "git"
    | "ui"
    | "coa"
    | "ctf";
}

export interface JourneyMilestone {
  id: string;
  title: string;
  period: string;
  description: string;
}

export const SECTION_DOCK_ITEMS = [
  { id: "hey", index: "01", label: "Hey", crumbLabel: "01 Hey" },
  { id: "intro", index: "02", label: "Intro", crumbLabel: "02 Intro" },
  { id: "projects", index: "03", label: "Projects", crumbLabel: "03 Projects" },
  {
    id: "how-i-work",
    index: "04",
    label: "How I work",
    crumbLabel: "04 How I work",
  },
  { id: "skills", index: "05", label: "Skills", crumbLabel: "05 Skills" },
  { id: "journey", index: "06", label: "Journey", crumbLabel: "06 Journey" },
] as const;

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "btech-cse",
    title: "B.Tech in Computer Science",
    period: "2025 – NOW",
    description: "Haldia Institute of Technology",
  },
  {
    id: "national-hackathons",
    title: "National Hackathons",
    period: "2026",
    description: "SIH border AI & Adobe Round 1",
  },
  {
    id: "taruguardians-club",
    title: "TaruGuardians Club",
    period: "ACTIVE",
    description: "Campus web builds & tech events",
  },
  {
    id: "play-ctfs-oss",
    title: "DSA, CTFs & Open Source",
    period: "ONGOING",
    description: "Striver A2Z, security & OSS",
  },
];

export const HERO_EXPERIENCES: Record<
  "hackathons" | "taruguardians" | "chirpdesk",
  ExperienceItem
> = {
  hackathons: {
    id: "hackathons",
    label: "Hackathons",
    role: "Smart India Hackathon & Adobe Hackathon Builder",
    period: "2026 – Present",
    detail:
      "Designing and shipping end-to-end sprint prototypes under tight 36-hour deadlines.",
    tagClass: "bg-nb-tag-freelance",
    dotClass: "bg-nb-dot-freelance",
  },
  taruguardians: {
    id: "taruguardians",
    label: "TaruGuardians",
    role: "College Club Member — Haldia Institute of Technology",
    period: "2026 – Present",
    detail:
      "Building campus web experiences and coordinating technical & community initiatives.",
    tagClass: "bg-nb-tag-startup",
    dotClass: "bg-nb-dot-startup",
  },
  chirpdesk: {
    id: "chirpdesk",
    label: "Chirpdesk",
    role: "Full-Stack WhatsApp AI Automation App",
    period: "Active Build",
    detail:
      "Live customer inbox, automated broadcasts, rate alerts, and Gemini-powered reply flows.",
    tagClass: "bg-nb-tag-studio",
    dotClass: "bg-nb-dot-studio",
  },
};

export const NOTEBOOK_NAV_ITEMS = [
  { id: "intro", label: "Me", shortcut: "M" },
  { id: "projects", label: "Work", shortcut: "W" },
  { id: "journey", label: "Play", shortcut: "P" },
  { id: "contact", label: "Contact", shortcut: "C" },
] as const;

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "sih-surveillance",
    number: "01",
    title: "AI-Based Automated Surveillance for Border Areas",
    tags: ["SIH26187", "COMPUTER VISION", "AI SECURITY"],
    summary:
      "Smart India Hackathon project implementing an AI-powered computer vision and explainable risk-scoring architecture for automated border monitoring and threat detection.",
    year: "2026",
    metric: "SIH",
    metricCaption: "Smart India Hackathon Project",
    githubUrl: "https://github.com/MNGLM01/sih-surveillance",
    actionLabel: "View Repo",
    highlights: [
      "Automated perimeter monitoring with real-time computer vision detection",
      "Explainable AI risk-scoring architecture for transparent threat triage",
      "Smart India Hackathon (SIH26187) build engineered for border surveillance",
    ],
    accentTint: "#D9541E",
  },
  {
    id: "schemeflow",
    number: "02",
    title: "SchemeFlow",
    tags: ["WEB APP", "REACT", "FRONTEND"],
    summary:
      "Web platform built for discovering, filtering, and navigating government schemes and eligibility flows cleanly.",
    year: "2026",
    metric: "Live",
    metricCaption: "Deployed Web App",
    liveUrl: "https://schemeflow-frontend.onrender.com/",
    actionLabel: "View Live",
    highlights: [
      "Guided eligibility discovery & multi-step scheme filtering",
      "Responsive React + Tailwind interface built for fast civic navigation",
      "Live public deployment on Render",
    ],
    accentTint: "#D9541E",
  },
  {
    id: "balancebook",
    number: "03",
    title: "BalanceBook",
    tags: ["FINTECH", "LEDGER", "VERCEL"],
    summary:
      "Clean bookkeeping and everyday balance tracking web app built for clarity and speed.",
    year: "2026",
    metric: "Live",
    metricCaption: "Deployed Web App",
    liveUrl: "https://balancebook-frontend.vercel.app/",
    actionLabel: "View Live",
    highlights: [
      "Real-time credit, debit, and running balance calculation",
      "Minimalist ledger table with instant transaction search",
      "Edge-deployed React SPA on Vercel",
    ],
    accentTint: "#5A9A4E",
  },
  {
    id: "chirpdesk",
    number: "04",
    title: "Chirpdesk",
    tags: ["FASTAPI", "SUPABASE", "GEMINI AI"],
    summary:
      "Full-stack WhatsApp automation & customer messaging dashboard powered by Meta WhatsApp Cloud API and Gemini API.",
    year: "2026 — ACTIVE",
    metric: "24/7",
    metricCaption: "Automated Messaging",
    githubUrl: "https://github.com/Priyanshu290508/Chripdesk",
    actionLabel: "GitHub",
    highlights: [
      "Live multi-thread customer inbox with webhook message sync",
      "Scheduled broadcasts, dynamic rate alerts, and AI reply drafts",
      "FastAPI backend coupled with Supabase persistence & Gemini API",
    ],
    accentTint: "#D9541E",
  },
  {
    id: "retail-po",
    number: "05",
    title: "Retail Inventory & PO Engine",
    tags: ["FULL-STACK", "POSTGRESQL", "AUTOMATION"],
    summary:
      "Retail inventory dashboard with Virtual Reserve stock-locking and one-click WhatsApp Purchase Order generation.",
    year: "2026",
    metric: "1-Click",
    metricCaption: "PO Generation",
    actionLabel: "Inspect Preview",
    highlights: [
      "Virtual Reserve locking prevents overselling during pending checkouts",
      "Transactional PostgreSQL stock reconciliation ledger",
      "Automated vendor Purchase Order formatting sent directly via WhatsApp",
    ],
    accentTint: "#111111",
  },
  {
    id: "mega-store",
    number: "06",
    title: "MEGA STORE",
    tags: ["E-COMMERCE", "BRAND UI", "VERCEL"],
    summary:
      "Modern online storefront featuring a bold editorial brand identity, clean product browsing, and responsive shopping flows deployed on Vercel.",
    year: "2026",
    metric: "Live",
    metricCaption: "Deployed Storefront",
    liveUrl: "https://megastore-flame.vercel.app/",
    actionLabel: "View Live",
    highlights: [
      "Editorial MS / MEGA STORE brand header with high-contrast visual hierarchy",
      "Clean product discovery tiles across Featured Drop and New Arrivals",
      "Responsive quick-cart shopping experience deployed live on Vercel",
    ],
    accentTint: "#D9541E",
  },
];

export const HOW_I_WORK_QUADRANTS: WorkPrinciple[] = [
  {
    id: "system-fluency",
    number: "01",
    title: "System Fluency",
    description: "From C/Java DSA to React and Postgres.",
    layerIndex: 2,
  },
  {
    id: "ai-native-speed",
    number: "02",
    title: "AI-Native Speed",
    description: "Rapid Gemini prototypes, verified edge to edge.",
    layerIndex: 0,
  },
  {
    id: "full-stack-ownership",
    number: "03",
    title: "Full-Stack Ownership",
    description: "UI, webhooks, auth, and live cloud deploy.",
    layerIndex: 1,
  },
  {
    id: "shipped-continuously",
    number: "04",
    title: "Shipped Continuously",
    description: "Tested across SIH, Adobe, and live builds.",
    layerIndex: 0,
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "web-engineering",
    title: "Full-Stack Web",
    visualType: "web",
    techChips: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Supabase"],
    linkedSkills: [
      "React & Tailwind",
      "TypeScript",
      "Python & FastAPI",
      "Supabase & Postgres",
      "UI Prototyping",
      "Git & GitHub",
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    visualType: "ai",
    techChips: ["Gemini API", "WhatsApp Cloud", "Webhooks", "REST APIs"],
    linkedSkills: [
      "REST & Webhooks",
      "WhatsApp Cloud API",
      "Gemini AI",
    ],
  },
  {
    id: "core-cs",
    title: "Core CS & DSA",
    visualType: "cs",
    techChips: ["Java", "C", "DSA", "Digital Logic", "CTFs"],
    linkedSkills: [
      "Java & C (DSA)",
      "Digital Logic & COA",
      "CTF & Open Source",
    ],
  },
];

export const SKILL_LIST: SkillItem[] = [
  { name: "React & Tailwind", capabilityId: "web-engineering", iconKey: "react" },
  { name: "TypeScript", capabilityId: "web-engineering", iconKey: "ts" },
  { name: "Python & FastAPI", capabilityId: "web-engineering", iconKey: "fastapi" },
  { name: "Supabase & Postgres", capabilityId: "web-engineering", iconKey: "db" },
  { name: "Java & C (DSA)", capabilityId: "core-cs", iconKey: "java" },
  { name: "REST & Webhooks", capabilityId: "ai-automation", iconKey: "webhook" },
  { name: "WhatsApp Cloud API", capabilityId: "ai-automation", iconKey: "whatsapp" },
  { name: "Gemini AI", capabilityId: "ai-automation", iconKey: "gemini" },
  { name: "Git & GitHub", capabilityId: "web-engineering", iconKey: "git" },
  { name: "UI Prototyping", capabilityId: "web-engineering", iconKey: "ui" },
  { name: "Digital Logic & COA", capabilityId: "core-cs", iconKey: "coa" },
  { name: "CTF & Open Source", capabilityId: "core-cs", iconKey: "ctf" },
];

export const MARQUEE_BADGES = [
  "Smart India Hackathon",
  "TaruGuardians",
  "Adobe Hackathon",
  "Supabase",
  "FastAPI",
  "Vercel",
  "Render",
  "GitHub",
];

export const CONTACT_INFO = {
  email: "priyanshuvarsha08@gmail.com",
  phoneDisplay: "+91 9135165077",
  phoneHref: "tel:+919135165077",
  githubUrl: "https://github.com/Priyanshu290508",
  githubDisplay: "github.com/Priyanshu290508",
  linkedinUrl: "https://www.linkedin.com/in/priyanshu-706642384/",
  linkedinDisplay: "www.linkedin.com/in/priyanshu-706642384",
  resumeUrl: "/Priyanshu_Resume.pdf",
  resumeFilename: "Priyanshu_Resume.pdf",
};
