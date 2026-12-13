/**
 * Your GitHub username, e.g. "octocat". It turns on the "Experiments" repo list, the "Latest on
 * GitHub" card, and the GitHub links. Empty hides all of them. scripts/snapshot-github.mjs reads it too.
 */
const GITHUB_USER: string = "Tree-King-dev";

/**
 * Your own domain, e.g. "example.dev" (no https://, no slash). Set, the site moves to the root
 * of that domain and the build writes the CNAME file GitHub Pages needs. Point the domain's DNS at
 * GitHub first (see README, "Custom domain"). Empty serves the site from GitHub Pages.
 */
export const CUSTOM_DOMAIN: string = "";

/**
 * True when the repository is named <username>.github.io, which GitHub Pages serves at the root of
 * https://<username>.github.io/. False serves it from a project repository named "Portfolio".
 */
const USER_SITE: boolean = true;

/** The path the built site is served under: the root, or /Portfolio/ for a project repository */
export const BASE_PATH = CUSTOM_DOMAIN || USER_SITE ? "/" : "/Portfolio/";

/** Where the site lives, with a trailing slash. Used for the canonical URL and social-card tags. */
export const SITE_URL = CUSTOM_DOMAIN
  ? `https://${CUSTOM_DOMAIN}/`
  : GITHUB_USER
    ? `https://${GITHUB_USER.toLowerCase()}.github.io${BASE_PATH}`
    : BASE_PATH;

/** The person, as the site introduces them. Facts only, all from the résumé; nothing here is invented. */
export const PROFILE = {
  name: "Tailong Lin",
  first: "Tailong",
  last: "Lin",
  title: "Senior Software Engineer",
  /** The second half of the hero's label: "Senior Software Engineer · Backend & Full-Stack" */
  focus: "Backend & Full-Stack",
  /** A line the hero and the About card show under the introduction */
  aka: "If my Chinese name is a little tricky to pronounce, feel free to call me James.",
  email: "mankinreal.dev@gmail.com",
  /** Under public/, relative to BASE_URL */
  resume: "tailong-lin-resume.pdf",
  resumeDownloadName: "tailong-lin-resume.pdf",
  city: "Chengdu, Sichuan, China",
  timeZone: "Asia/Shanghai",
  /** Shown after the local time */
  timeZoneLabel: "UTC+8",
  // Midnight in Chengdu, not UTC, so the counter reads the same for every visitor
  careerStart: new Date("2012-07-01T00:00:00+08:00"),
  /** The hero statement, two lines in Antonio */
  headline: ["Backends at scale.", "Reliable software."],
  /** The hero line under the statement */
  tagline:
    "Fourteen years building software, from Java business applications and multi-tenant SaaS to Spring Boot microservices, Kafka pipelines, and cloud platforms in production.",
  intro:
    "I have spent fourteen years building software: Java business applications at Chengdu Qiyuan, multi-tenant SaaS and technical leadership at Chengdu Tiancheng, and Spring Boot microservices, Kafka event pipelines, and Kubernetes deployments as a senior engineer at Chengdu Rongyun. I own complex engineering projects from technical design through implementation, testing, and deployment.",
  githubUser: GITHUB_USER,
  /** Public profiles. Leave a value empty to hide it everywhere on the site. */
  links: {
    github: GITHUB_USER ? `https://github.com/${GITHUB_USER}` : "",
    /** Your full LinkedIn URL, e.g. "https://www.linkedin.com/in/your-handle" */
    linkedin: "" as string,
  },
  /** How I think: three principles */
  principles: [
    {
      title: "Measure, then optimize.",
      note: "Latency and reporting time came down by profiling queries, indexes, and caches first, not by guessing where the time went.",
    },
    {
      title: "Production is the test.",
      note: "A service is done when it runs reliably under real traffic, with tests and deployment automated around it, not when the demo works.",
    },
    {
      title: "Leave it maintainable.",
      note: "Small deployable services, clear schemas, and reviewed code, so the next engineer can change it without fear.",
    },
  ],
  /** Closes the Experience list */
  education: {
    year: "2008 – 2012",
    title: "Bachelor of Engineering, Software Engineering",
    org: "Chengdu University of Information Technology",
  },
} as const;

/** The public profiles, in the order the site lists them; empty ones are left out */
export const SOCIALS: readonly { label: string; href: string }[] = [
  { label: "LinkedIn", href: PROFILE.links.linkedin },
  { label: "GitHub", href: PROFILE.links.github },
].filter((s) => s.href !== "");

/** What I do: five services with the real stack behind each */
export const SERVICES: { title: string; blurb: string; stack: string[]; proof: { label: string; href: string }[] }[] = [
  {
    title: "Backend services and APIs",
    blurb:
      "Spring Boot microservices and REST APIs behind enterprise applications, designed for clear contracts, steady latency, and tens of thousands of users.",
    stack: ["Java", "Spring Boot", "Spring Cloud", "REST APIs", "gRPC"],
    proof: [
      { label: "Workflow platform for 80,000 users", href: "#case-enterprise-workflow-platform" },
      { label: "Legacy APIs rebuilt, 38% faster", href: "#case-api-modernization" },
    ],
  },
  {
    title: "Event-driven and distributed systems",
    blurb:
      "Asynchronous pipelines and background processing that keep requests fast while the heavy work runs elsewhere.",
    stack: ["Apache Kafka", "RabbitMQ", "Redis", "Microservices", "WebSocket"],
    proof: [
      { label: "1.5 million events a day on Kafka", href: "#case-kafka-event-pipelines" },
      { label: "Monolith split into services", href: "#case-cicd-and-services" },
    ],
  },
  {
    title: "Data and performance",
    blurb:
      "Schemas, indexes, and queries tuned against real workloads, with caching where it pays and multi-tenant isolation where it matters.",
    stack: ["PostgreSQL", "MySQL", "Redis", "Elasticsearch", "SQL optimization"],
    proof: [
      { label: "Multi-tenant SaaS for 120 customers", href: "#case-multi-tenant-saas" },
      { label: "Reporting time cut by 45%", href: "#case-multi-tenant-saas" },
    ],
  },
  {
    title: "Cloud, delivery, and testing",
    blurb:
      "Containers on Kubernetes, automated build and deployment pipelines, and unit and integration tests that make releases routine.",
    stack: ["Kubernetes", "Docker", "Alibaba Cloud", "Jenkins", "GitLab CI/CD"],
    proof: [
      { label: "Services moved to Kubernetes", href: "#case-kubernetes-migration" },
      { label: "Critical-service coverage at 85%", href: "#case-test-automation" },
    ],
  },
  {
    title: "Full-stack and AI features",
    blurb:
      "Dashboards in React and Vue with role-based access, and document search built on embeddings and retrieval-augmented generation.",
    stack: ["React", "TypeScript", "Vue.js", "Python", "RAG"],
    proof: [
      { label: "AI-powered knowledge search", href: "#case-knowledge-search" },
      { label: "Operations dashboards in React", href: "#case-ops-dashboards" },
    ],
  },
];
