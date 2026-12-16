export interface ExplorationArea {
  code: string;
  title: string;
  focus: string;
}

export interface TimelineEntry {
  period: string;
  label: string;
  detail: string;
  isPlaceholder?: boolean;
}

export type SkillIconId =
  | "ts"
  | "next"
  | "react"
  | "tw"
  | "py"
  | "ai"
  | "go"
  | "pg"
  | "iot"
  | "git";

export interface SkillTile {
  id: SkillIconId;
  label: string;
  colorHex?: string;
}

export const SITE_CONFIG = {
  archiveCode: "ARCHIVE // INFORMATICS_LAB",
  ownerName: "AGUNG",
  brandDisplay: "AGUNG.",
  shortMark: "AGUNG.LAB",
  roleLabel: "Informatics & Systems Engineer", // [PLACEHOLDER]
  location: "Indonesia", // [PLACEHOLDER]
  explorationSpan: "2023—2026",
  hero: {
    greeting: "I'm",
    displayName: "AGUNG",
    subtitle: "Informatics Builder · Software & AI",
    lead: "I design, prototype, and archive software systems, AI verification agents, backend tooling, and IoT hardware built during my Informatics journey.",
    stackLine: ["TypeScript", "Next.js", "Python", "AI Agents", "IoT"],
    speechBubble: "LET'S BUILD SOMETHING REAL!",
    note: "Personal fields and unverified project specifics are marked as editable placeholders in src/data/.",
  },
  skills: [
    { id: "ts", label: "TypeScript", colorHex: "#3178C6" },
    { id: "next", label: "Next.js" },
    { id: "react", label: "React", colorHex: "#61DAFB" },
    { id: "tw", label: "Tailwind", colorHex: "#06B6D4" },
    { id: "py", label: "Python", colorHex: "#3776AB" },
    { id: "ai", label: "LLM Agents", colorHex: "#10B981" },
    { id: "go", label: "Go / API", colorHex: "#00ADD8" },
    { id: "pg", label: "PostgreSQL", colorHex: "#4169E1" },
    { id: "iot", label: "ESP32 / IoT", colorHex: "#E7352C" },
    { id: "git", label: "Git", colorHex: "#F05032" },
  ] satisfies SkillTile[],
  about: {
    heading: "ABOUT ME",
    paragraphs: [
      "[Placeholder Bio] I'm an Informatics undergraduate focused on building practical software systems—from AI verification pipelines and knowledge management tools to sensor-driven IoT prototypes.",
      "This site serves as both a personal portfolio and a structured digital archive documenting problem statements, architectural decisions, and honest engineering lessons.",
    ],
    explorationAreas: [
      {
        code: "01",
        title: "Applied AI & Verification Agents",
        focus: "Claim decomposition, retrieval-grounded evaluation, and structured LLM pipelines.",
      },
      {
        code: "02",
        title: "Full-Stack & Knowledge Tooling",
        focus: "Type-safe web interfaces, local-first workflows, and structured information retrieval.",
      },
      {
        code: "03",
        title: "Backend & Data Pipelines",
        focus: "Telemetry ingestion, educational log analytics, and predictable API boundaries.",
      },
      {
        code: "04",
        title: "Embedded & IoT Systems",
        focus: "Sensor calibration, closed-loop actuation, and lightweight edge-to-web monitoring.",
      },
    ] satisfies ExplorationArea[],
    timeline: [
      {
        period: "2025—2026",
        label: "Applied AI & Systems Synthesis",
        detail: "Focused on autonomous verification agents (SAKSI) and analytics interfaces for academic platforms.",
        isPlaceholder: true,
      },
      {
        period: "2024—2025",
        label: "IoT Telemetry & Knowledge Architecture",
        detail: "Built sensor-driven hydroponic monitoring (Smart Melon Hydroponics) alongside personal knowledge tooling (Memora).",
        isPlaceholder: true,
      },
      {
        period: "2023—2024",
        label: "Core Informatics Foundations",
        detail: "Algorithms, data structures, relational modeling, and foundational web engineering experiments.",
        isPlaceholder: true,
      },
    ] satisfies TimelineEntry[],
  },
  contact: {
    headlineTop: "LET'S",
    headlineMid: "WORK",
    headlineBottom: "TOGETHER!",
    subcopy:
      "Have a project, research experiment, or engineering collaboration in mind? I'd love to hear from you.",
    email: "hello@example-informatics.dev", // [PLACEHOLDER: Replace with your real email]
    github: "https://github.com/username-placeholder", // [PLACEHOLDER]
    linkedin: "https://linkedin.com/in/username-placeholder", // [PLACEHOLDER]
    tagline: "Design. Engineer. Document. Repeat.",
    copyrightOwner: "Agung Informatics Archive",
  },
} as const;
