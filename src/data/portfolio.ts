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
  subtitle: string;
  description: string;
  visualType: "web" | "ai" | "cs";
  linkedSkills: string[];
}

export interface SkillItem {
  name: string;
  capabilityId: CapabilityItem["id"];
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
    title: "B.Tech in Computer Science & Engineering",
    period: "2025 – Present",
    description:
      "Haldia Institute of Technology — Building core foundations in DSA (Java & C), Digital Logic, Computer Organization, and systems thinking.",
  },
  {
    id: "national-hackathons",
    title: "National Hackathons",
    period: "2026",
    description:
      "Engineered an AI-based automated border surveillance system for Smart India Hackathon (SIH) and cleared Round 1 of the Adobe University Hackathon.",
  },
  {
    id: "taruguardians-club",
    title: "TaruGuardians College Club",
    period: "Active Member",
    description:
      "Collaborating on student web development initiatives, technical builds, and campus events at Haldia Institute of Technology.",
  },
  {
    id: "play-ctfs-oss",
    title: "Play, CTFs & Open Source",
    period: "Ongoing",
    description:
      "Grinding Data Structures & Algorithms (LeetCode / Striver's A2Z), exploring Capture The Flag (CTF) cybersecurity challenges, and contributing to open-source communities.",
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
    description:
      "Moving comfortably from C/Java data structures to PostgreSQL schemas and React interfaces.",
    layerIndex: 2,
  },
  {
    id: "ai-native-speed",
    number: "02",
    title: "AI-Native Speed",
    description:
      "Leveraging modern AI engineering workflows and Gemini API to prototype fast while manually verifying every bug and edge case.",
    layerIndex: 0,
  },
  {
    id: "full-stack-ownership",
    number: "03",
    title: "Full-Stack Ownership",
    description:
      "Owning UI design, REST webhooks, authentication, database persistence, and deployment end-to-end.",
    layerIndex: 1,
  },
  {
    id: "shipped-continuously",
    number: "04",
    title: "Shipped Continuously",
    description:
      "Hackathon-tested execution across Smart India Hackathon, Adobe Hackathon, and real deployed builds.",
    layerIndex: 0,
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "web-engineering",
    title: "Full-Stack Web Engineering",
    subtitle: "Frontend polish backed by real APIs",
    description:
      "Responsive React & Tailwind interfaces backed by FastAPI and Supabase.",
    visualType: "web",
    linkedSkills: [
      "React & Tailwind CSS",
      "TypeScript & JavaScript",
      "Python & FastAPI",
      "Supabase & PostgreSQL",
      "UI Prototyping",
      "Git & GitHub",
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Automation Workflows",
    subtitle: "Real-time webhooks & LLM pipelines",
    description:
      "Meta WhatsApp Cloud API pipelines, Gemini API agents, and live webhooks.",
    visualType: "ai",
    linkedSkills: [
      "REST APIs & Webhooks",
      "Meta WhatsApp Cloud API",
      "Gemini API Integration",
    ],
  },
  {
    id: "core-cs",
    title: "Core CS & Problem Solving",
    subtitle: "First-principles depth under the hood",
    description:
      "First-principles foundations in Java, C, Python, DSA (LeetCode / Striver's A2Z), and CTFs.",
    visualType: "cs",
    linkedSkills: [
      "Java & C (DSA)",
      "Digital Logic & COA",
      "CTF & Open Source",
    ],
  },
];

export const SKILL_LIST: SkillItem[] = [
  { name: "React & Tailwind CSS", capabilityId: "web-engineering" },
  { name: "TypeScript & JavaScript", capabilityId: "web-engineering" },
  { name: "Python & FastAPI", capabilityId: "web-engineering" },
  { name: "Supabase & PostgreSQL", capabilityId: "web-engineering" },
  { name: "Java & C (DSA)", capabilityId: "core-cs" },
  { name: "REST APIs & Webhooks", capabilityId: "ai-automation" },
  { name: "Meta WhatsApp Cloud API", capabilityId: "ai-automation" },
  { name: "Gemini API Integration", capabilityId: "ai-automation" },
  { name: "Git & GitHub", capabilityId: "web-engineering" },
  { name: "UI Prototyping", capabilityId: "web-engineering" },
  { name: "Digital Logic & COA", capabilityId: "core-cs" },
  { name: "CTF & Open Source", capabilityId: "core-cs" },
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
