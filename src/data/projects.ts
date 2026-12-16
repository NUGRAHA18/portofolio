export const PROJECT_CATEGORIES = [
  "Artificial Intelligence",
  "Software Engineering",
  "Web Development",
  "Backend Engineering",
  "Internet of Things",
  "Research & Experiment",
  "Academic Projects",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_STATUSES = [
  "Active Prototype",
  "Completed",
  "Coursework Archive",
  "In Research",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const SCHEMATIC_VARIANTS = [
  "agent-pipeline",
  "knowledge-graph",
  "iot-telemetry",
  "analytics-matrix",
  "proxy-gateway",
  "pathfinding-grid",
] as const;

export type SchematicVariant = (typeof SCHEMATIC_VARIANTS)[number];

export interface VisualDocumentationItem {
  id: string;
  kind: "architecture-diagram" | "flowchart" | "screenshot-placeholder" | "experiment-note";
  title: string;
  caption: string;
  schematic?: SchematicVariant;
  isPlaceholder?: boolean;
}

export interface ProjectExternalLinks {
  github?: string;
  liveDemo?: string;
  documentation?: string;
  paper?: string;
}

export interface ProjectEntry {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  year: number;
  status: ProjectStatus;
  featured: boolean;
  featuredLayout?: "lead" | "wide" | "compact";
  techStack: string[];
  schematicVariant: SchematicVariant;
  isPlaceholderData?: boolean;
  placeholderNotice?: string;
  overview?: {
    background: string;
    problem: string;
    objectives: string[];
  };
  technical?: {
    architectureSummary: string;
    toolsAndFrameworks: string[];
    personalContribution: string;
  };
  process?: {
    phases: string[];
    challenges: string[];
    solutions: string[];
    architectureDecisions: string[];
  };
  visuals?: VisualDocumentationItem[];
  results?: {
    outcome: string;
    learnings: string[];
    limitations: string[];
  };
  links?: ProjectExternalLinks;
}

/**
 * Bundled project entries.
 *
 * Projects are now managed through the API (see backend/). This list is only used
 * as the initial database seed (`npm run db:seed` in backend/) and as a fallback when
 * NEXT_PUBLIC_API_URL is not set or the API is unreachable during a build.
 */
export const PROJECTS: ProjectEntry[] = [
  {
    id: "PRJ-01",
    slug: "saksi",
    title: "SAKSI",
    subtitle: "AI-Powered Hoax News Validation Agent",
    summary:
      "An automated verification workflow designed to dissect viral news claims, retrieve corroborating evidence, and surface transparent validation reasoning rather than opaque binary scores.",
    category: "Artificial Intelligence",
    secondaryCategories: ["Research & Experiment", "Backend Engineering"],
    year: 2026,
    status: "Active Prototype",
    featured: true,
    featuredLayout: "lead",
    techStack: ["Python", "TypeScript", "Next.js", "LLM Agents", "RAG", "REST API"],
    schematicVariant: "agent-pipeline",
    isPlaceholderData: true,
    placeholderNotice:
      "Placeholder technical documentation — replace with actual evaluation notes, repository link, and verified implementation details.",
    overview: {
      background:
        "Digital misinformation spreads rapidly across messaging platforms and social feeds, often mixing partial truths with fabricated context. Manual fact-checking struggles to keep pace with volume.",
      problem:
        "Single-prompt LLM classifiers frequently hallucinate confidence scores without grounding their verdict in traceable sources or separating verifiable sub-claims from opinion.",
      objectives: [
        "Decompose submitted articles or claims into discrete, checkable statements.",
        "Retrieve external reference evidence before synthesizing a verdict.",
        "Present reasoning traces and source citations clearly to human reviewers.",
      ],
    },
    technical: {
      architectureSummary:
        "Multi-stage agent pipeline separating claim extraction, evidence retrieval, cross-source comparison, and structured verdict synthesis behind an asynchronous API layer.",
      toolsAndFrameworks: [
        "Python orchestration service",
        "Structured JSON schema validation",
        "Next.js review interface",
        "Retrieval & citation indexing",
      ],
      personalContribution:
        "[Placeholder] Designed the claim-decomposition prompt pipeline, evidence verification schema, and web inspection UI.",
    },
    process: {
      phases: [
        "Mapped typical Indonesian and global misinformation patterns to define claim taxonomies.",
        "Built a deterministic JSON output contract for intermediate agent stages.",
        "Separated retrieval logs from final verdict rendering so reviewers can inspect evidence quality.",
      ],
      challenges: [
        "Ambiguous or satirical statements causing false positives in early single-pass prompts.",
        "Inconsistent source credibility across retrieved web snippets.",
      ],
      solutions: [
        "Introduced an explicit 'unverifiable / insufficient evidence' state instead of forcing true/false classification.",
        "Required every verdict claim to map back to retrieved reference excerpts.",
      ],
      architectureDecisions: [
        "Chose a staged pipeline over an unconstrained autonomous loop to keep latency and token behavior predictable.",
      ],
    },
    visuals: [
      {
        id: "saksi-arch",
        kind: "architecture-diagram",
        title: "Verification Pipeline Architecture",
        caption: "Ingestion → Claim Extraction → Evidence Retrieval → Cross-Check → Grounded Verdict.",
        schematic: "agent-pipeline",
      },
      {
        id: "saksi-screen",
        kind: "screenshot-placeholder",
        title: "Claim Inspection Interface [Placeholder]",
        caption: "[Placeholder — Attach screenshot of the SAKSI verification interface and citation panel here.]",
        isPlaceholder: true,
      },
    ],
    results: {
      outcome:
        "[Placeholder] Functional prototype demonstrating multi-step claim breakdown and evidence-linked output formatting.",
      learnings: [
        "Constraining agent outputs with explicit uncertainty states improves trustworthiness more than tuning wording.",
        "Auditability of intermediate retrieval steps is essential for any verification tool.",
      ],
      limitations: [
        "Verification quality remains bounded by retrieval coverage and source freshness.",
        "Formal benchmark evaluation has not yet been documented in this archive.",
      ],
    },
    links: {
      github: "https://github.com/username-placeholder/saksi",
    },
  },
  {
    id: "PRJ-02",
    slug: "memora",
    title: "Memora",
    subtitle: "Personal Project & Knowledge Management Application",
    summary:
      "A structured workspace combining project tracking with interconnected technical notes—built to bridge fleeting coursework references and long-term engineering documentation.",
    category: "Software Engineering",
    secondaryCategories: ["Web Development"],
    year: 2025,
    status: "Completed",
    featured: true,
    featuredLayout: "wide",
    techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Relational Modeling", "Markdown"],
    schematicVariant: "knowledge-graph",
    isPlaceholderData: true,
    placeholderNotice:
      "Placeholder entry — update with actual repository links, schema notes, and screenshots from Memora.",
    overview: {
      background:
        "Existing productivity tools often split task management and technical note-taking into separate silos, leaving code snippets, reading notes, and project milestones disconnected.",
      problem:
        "Maintaining context across multiple concurrent Informatics courses and side experiments becomes difficult when notes are buried in flat folders.",
      objectives: [
        "Unify project records, task states, and linked technical notes in one keyboard-friendly interface.",
        "Keep data structures portable using clean Markdown and structured metadata.",
      ],
    },
    technical: {
      architectureSummary:
        "Modular front-end workspace organized around typed entity records (Projects, Notes, References) with bidirectional link indexing and filterable views.",
      toolsAndFrameworks: [
        "Next.js App Router",
        "TypeScript strict domain types",
        "Tailwind CSS design tokens",
        "Structured Markdown parser",
      ],
      personalContribution:
        "[Placeholder] End-to-end information architecture, UI layout system, and entity linking logic.",
    },
    process: {
      phases: [
        "Defined minimal core entities to avoid feature bloat common in all-in-one workspace apps.",
        "Designed a split-pane reading and index navigation flow optimized for desktop and tablet viewports.",
      ],
      challenges: [
        "Keeping navigation fast without drowning the user in nested sidebars.",
      ],
      solutions: [
        "Adopted flat taxonomy tags combined with explicit parent-project links and instant filtering.",
      ],
      architectureDecisions: [
        "Prioritized keyboard-accessible index lists and predictable state transitions over complex drag-and-drop canvases.",
      ],
    },
    visuals: [
      {
        id: "memora-graph",
        kind: "flowchart",
        title: "Entity & Backlink Relationship Model",
        caption: "Bidirectional mapping between active project logs, technical notes, and reference artifacts.",
        schematic: "knowledge-graph",
      },
      {
        id: "memora-screen",
        kind: "screenshot-placeholder",
        title: "Workspace Split View [Placeholder]",
        caption: "[Placeholder — Attach Memora application screenshot here.]",
        isPlaceholder: true,
      },
    ],
    results: {
      outcome:
        "[Placeholder] Delivered a clean personal project and knowledge ledger prototype tailored to academic workflows.",
      learnings: [
        "Simpler data schemas age much better than overly customizable block editors.",
      ],
      limitations: [
        "Offline conflict resolution and collaborative sync were outside initial scope.",
      ],
    },
    links: {
      github: "https://github.com/username-placeholder/memora",
    },
  },
  {
    id: "PRJ-03",
    slug: "smart-melon-hydroponics",
    title: "Smart Melon Hydroponics",
    subtitle: "IoT-Based Smart Agriculture System",
    summary:
      "An embedded sensor and telemetry system monitoring nutrient conductivity, pH balance, and reservoir conditions for controlled hydroponic melon cultivation.",
    category: "Internet of Things",
    secondaryCategories: ["Academic Projects", "Backend Engineering"],
    year: 2025,
    status: "Coursework Archive",
    featured: true,
    featuredLayout: "compact",
    techStack: ["ESP32", "C++", "MQTT", "Time-Series Telemetry", "Web Dashboard"],
    schematicVariant: "iot-telemetry",
    isPlaceholderData: true,
    placeholderNotice:
      "Placeholder entry — update with exact microcontroller hardware list, calibration curves, and field photos.",
    overview: {
      background:
        "Hydroponic melon cultivation is sensitive to shifts in Electrical Conductivity (EC), pH levels, and water temperature across growth stages.",
      problem:
        "Manual reservoir checks are intermittent and reactive, making it hard to spot gradual drift or sensor anomalies early.",
      objectives: [
        "Continuously sample key water quality parameters at configurable intervals.",
        "Stream telemetry reliably to a lightweight monitoring dashboard with threshold alerts.",
      ],
    },
    technical: {
      architectureSummary:
        "Microcontroller edge node reading analog/digital probes, publishing buffered telemetry packets over MQTT to a backend ingestion endpoint and web monitor.",
      toolsAndFrameworks: [
        "ESP32 firmware (C++ / Arduino)",
        "EC, pH, and temperature probes",
        "MQTT broker & ingestion pipeline",
        "Real-time telemetry monitor",
      ],
      personalContribution:
        "[Placeholder] Embedded telemetry firmware, sensor smoothing logic, and monitoring dashboard integration.",
    },
    process: {
      phases: [
        "Bench-tested pH and EC probes against reference calibration solutions.",
        "Implemented median filtering on raw ADC samples to reduce electrical noise.",
        "Built threshold status indicators for safe vs. out-of-range nutrient states.",
      ],
      challenges: [
        "Probe signal interference when multiple immersed sensors share a common reservoir.",
        "Intermittent Wi-Fi connectivity in greenhouse environments.",
      ],
      solutions: [
        "Sequenced sensor sampling windows and added rolling median filters.",
        "Added reconnect backoff and local ring-buffer fallback on network drops.",
      ],
      architectureDecisions: [
        "Decoupled sensor sampling cadence from UI polling via lightweight pub/sub messaging.",
      ],
    },
    visuals: [
      {
        id: "hydro-arch",
        kind: "architecture-diagram",
        title: "Edge-to-Cloud Telemetry Loop",
        caption: "Probes → Signal Filtering → ESP32 Node → MQTT Broker → Monitoring Interface.",
        schematic: "iot-telemetry",
      },
      {
        id: "hydro-photo",
        kind: "screenshot-placeholder",
        title: "Hardware Rig & Sensor Setup [Placeholder]",
        caption: "[Placeholder — Attach hardware prototype photo or greenhouse deployment documentation here.]",
        isPlaceholder: true,
      },
    ],
    results: {
      outcome:
        "[Placeholder] Working end-to-end IoT monitoring loop capturing stable environmental readings.",
      learnings: [
        "Physical sensor calibration and electrical isolation matter as much as software architecture in IoT.",
      ],
      limitations: [
        "Long-term probe fouling requires periodic manual recalibration.",
      ],
    },
  },
  {
    id: "PRJ-04",
    slug: "moodle-analytics-dashboard",
    title: "Moodle Analytics Dashboard",
    subtitle: "Learning Management System Visualization",
    summary:
      "An analytical interface transforming raw Moodle activity logs into legible views of course engagement, submission cadence, and cohort participation patterns.",
    category: "Web Development",
    secondaryCategories: ["Backend Engineering", "Academic Projects"],
    year: 2024,
    status: "Completed",
    featured: true,
    featuredLayout: "compact",
    techStack: ["TypeScript", "Next.js", "PostgreSQL", "Data Visualization", "ETL"],
    schematicVariant: "analytics-matrix",
    isPlaceholderData: true,
    placeholderNotice:
      "Placeholder entry — replace with verified dataset schema, screenshots, and institutional report links if applicable.",
    overview: {
      background:
        "Learning management systems generate dense event logs, yet instructors often lack concise summaries of how cohorts interact with materials across a semester.",
      problem:
        "Default LMS tables expose raw timestamps and click counts without highlighting weekly engagement trends or assignment submission clustering.",
      objectives: [
        "Aggregate raw Moodle log exports into structured weekly cohort metrics.",
        "Present clear, low-clutter visual matrices for instructors to inspect participation.",
      ],
    },
    technical: {
      architectureSummary:
        "ETL normalization script parsing LMS event exports into indexed relational tables, served via typed API endpoints to an interactive analytics frontend.",
      toolsAndFrameworks: [
        "Log ingestion & normalization pipeline",
        "Relational SQL aggregation queries",
        "Responsive chart & matrix UI",
      ],
      personalContribution:
        "[Placeholder] Data transformation pipeline design and dashboard frontend implementation.",
    },
    process: {
      phases: [
        "Audited Moodle log event types to separate passive page views from active submissions.",
        "Designed cohort heatmaps and submission timeline charts with strict visual restraint.",
      ],
      challenges: [
        "Handling irregular log exports and anonymizing student identifiers cleanly.",
      ],
      solutions: [
        "Built deterministic hashing for student IDs during the ingestion step prior to visualization.",
      ],
      architectureDecisions: [
        "Pre-aggregated weekly activity rollups in SQL instead of running heavy grouping operations in the browser.",
      ],
    },
    visuals: [
      {
        id: "moodle-matrix",
        kind: "architecture-diagram",
        title: "LMS Log Processing & Matrix View",
        caption: "Raw Event Logs → Anonymization & Normalization → Cohort Rollup → Visual Matrix.",
        schematic: "analytics-matrix",
      },
    ],
    results: {
      outcome:
        "[Placeholder] Structured dashboard translating raw LMS exports into readable cohort engagement views.",
      learnings: [
        "Data visualization clarity depends heavily on meaningful event filtering before charting.",
      ],
      limitations: [
        "Designed around batch log exports rather than live LMS webhook streaming.",
      ],
    },
  },
  {
    id: "PRJ-05",
    slug: "querygate",
    title: "QueryGate",
    subtitle: "Rate-Limiting & Request Telemetry Proxy [Placeholder]",
    summary:
      "An experimental HTTP gateway prototype exploring token-bucket rate limiting, structured request tracing, and predictable error contracts for microservice coursework.",
    category: "Backend Engineering",
    secondaryCategories: ["Software Engineering", "Academic Projects"],
    year: 2024,
    status: "Coursework Archive",
    featured: false,
    techStack: ["Go", "Redis", "Docker", "HTTP/REST", "OpenTelemetry"],
    schematicVariant: "proxy-gateway",
    isPlaceholderData: true,
    placeholderNotice:
      "Placeholder project — replace or remove once replaced by your own backend engineering project.",
    overview: {
      background:
        "Built as a focused backend systems exercise to understand reverse proxy internals beyond off-the-shelf gateway configurations.",
      problem:
        "Downstream services without centralized rate governance degrade unevenly under burst traffic.",
      objectives: [
        "Implement a clean reverse proxy with configurable token-bucket rules.",
        "Emit structured latency and status telemetry per upstream route.",
      ],
    },
    technical: {
      architectureSummary:
        "Stateless proxy worker paired with an atomic Redis token-bucket script and structured JSON access logs.",
      toolsAndFrameworks: ["Go net/http", "Redis Lua scripting", "Docker Compose"],
      personalContribution: "[Placeholder] Proxy middleware and rate-limit state synchronization.",
    },
    visuals: [
      {
        id: "querygate-diag",
        kind: "architecture-diagram",
        title: "Request Filtering & Bucket Check",
        caption: "Client Request → Token Bucket Check → Upstream Proxy → Telemetry Sink.",
        schematic: "proxy-gateway",
      },
    ],
    results: {
      outcome: "[Placeholder] Coursework prototype demonstrating predictable burst throttling under local load tests.",
      learnings: ["Atomic state updates in Redis prevent race conditions across concurrent proxy workers."],
      limitations: ["Not hardened for production TLS termination or distributed multi-region failover."],
    },
  },
  {
    id: "PRJ-06",
    slug: "kinesis-pathfinding-lab",
    title: "Kinesis Pathfinding Lab",
    subtitle: "Interactive Graph Search Topology Explorer [Placeholder]",
    summary:
      "A browser-based algorithm laboratory comparing Dijkstra, A*, and Jump Point Search across weighted grids to build intuition for heuristic behavior.",
    category: "Research & Experiment",
    secondaryCategories: ["Academic Projects", "Web Development"],
    year: 2023,
    status: "Completed",
    featured: false,
    techStack: ["TypeScript", "HTML5 Canvas", "Algorithms", "React"],
    schematicVariant: "pathfinding-grid",
    isPlaceholderData: true,
    placeholderNotice:
      "Placeholder project — swap with your own algorithms or graphics experiment when ready.",
    overview: {
      background:
        "Algorithm textbooks explain shortest-path proofs formally, but visual step-by-step frontier inspection clarifies how heuristics trade optimality or memory.",
      problem:
        "Static diagrams fail to convey how weighted terrain alters frontier expansion in real time.",
      objectives: [
        "Visualize open/closed frontier sets step-by-step on editable weighted grids.",
        "Allow side-by-side comparison of visited node counts under identical obstacles.",
      ],
    },
    technical: {
      architectureSummary:
        "Generator-based search steppers decoupled from a 2D Canvas renderer so algorithms execute deterministically frame by frame.",
      toolsAndFrameworks: ["TypeScript generators", "Canvas 2D API", "React controls"],
      personalContribution: "[Placeholder] Search algorithm steppers and canvas grid renderer.",
    },
    visuals: [
      {
        id: "kinesis-grid",
        kind: "flowchart",
        title: "Weighted Frontier Expansion Schematic",
        caption: "Start Node → Priority Queue Frontier → Heuristic Cost Evaluation → Reconstructed Path.",
        schematic: "pathfinding-grid",
      },
    ],
    results: {
      outcome: "[Placeholder] Interactive visual learning lab used to inspect heuristic pruning behavior.",
      learnings: ["Decoupling algorithm state from animation frames makes stepping and pausing trivial."],
      limitations: ["Scoped to 2D uniform/weighted grids rather than arbitrary 3D navigation meshes."],
    },
  },
];
