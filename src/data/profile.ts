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
  name: "Xander Luis Mercado",
  first: "Xander",
  last: "Mercado",
  title: "Senior AI / LLM Software Engineer",
  /** The second half of the hero's label: "Senior AI / LLM Software Engineer · AI Model Evaluation & RLHF" */
  focus: "AI Model Evaluation & RLHF",
  /** A line the hero and the About card show under the introduction */
  aka: "",
  email: "mankinreal.dev@gmail.com",
  /** Under public/, relative to BASE_URL */
  resume: "xander-luis-mercado-resume.pdf",
  resumeDownloadName: "xander-luis-mercado-resume.pdf",
  city: "Cebu, Philippines",
  timeZone: "Asia/Manila",
  /** Shown after the local time */
  timeZoneLabel: "UTC+8",
  careerStart: new Date("2021-10-01T00:00:00+08:00"),
  /** The hero statement, two lines in Antonio */
  headline: ["AI evaluation.", "Mathematical reasoning."],
  /** The hero line under the statement */
  tagline:
    "Senior AI / LLM Software Engineer specializing in AI model evaluation, RLHF, golden solutions, and mathematical reasoning across Python, C++, Go, Rust, and more.",
  intro:
    "I am an AI / ML and LLM Senior Software Engineer with a master's degree in Computer Science from the National University of Singapore. I specialize in AI model evaluation, RLHF data assessment, algorithm design, and mathematical reasoning. I build evaluation frameworks, develop rubrics, create golden solutions, and evaluate model outputs for correctness, efficiency, and reliability.",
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
      title: "Correctness before efficiency.",
      note: "Evaluate AI-generated code for functional correctness first, then assess computational complexity, memory efficiency, and edge-case handling.",
    },
    {
      title: "Mathematical rigor matters.",
      note: "Identify errors in assumptions, calculations, and reasoning in solutions involving probability, linear algebra, combinatorics, and optimization.",
    },
    {
      title: "Reproducible evaluation.",
      note: "Golden solutions with deterministic tests, expected outputs, and clearly defined acceptance criteria ensure consistent model comparisons.",
    },
  ],
  /** Closes the Experience list */
  education: {
    year: "2019 – 2021",
    title: "Master of Computing, Computer Science Specialization",
    org: "National University of Singapore (NUS)",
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
    title: "AI Model Evaluation & RLHF",
    blurb:
      "Design challenging AI training and evaluation tasks to assess coding accuracy, algorithmic reasoning, and compliance with technical requirements across multiple languages.",
    stack: ["Python", "C++", "Go", "Rust", "Java", "RLHF", "SFT"],
    proof: [
      { label: "LLM coding assessment tasks", href: "#case-llm-evaluation-tasks" },
      { label: "Evaluation rubrics & response ranking", href: "#case-evaluation-rubrics" },
    ],
  },
  {
    title: "Golden Solutions & Reference Implementations",
    blurb:
      "Develop reference implementations supported by deterministic tests, expected outputs, and clearly defined acceptance criteria for consistent model comparisons.",
    stack: ["Python", "C++", "Go", "Rust", "Unit Testing", "Integration Testing"],
    proof: [
      { label: "Golden solutions with deterministic tests", href: "#case-golden-solutions" },
      { label: "Adversarial & edge-case testing", href: "#case-adversarial-testing" },
    ],
  },
  {
    title: "Mathematical Reasoning Assessment",
    blurb:
      "Assess mathematical solutions involving probability, linear algebra, combinatorics, numerical analysis, and optimization, identifying errors in assumptions and calculations.",
    stack: ["Linear Algebra", "Probability", "Graph Theory", "Optimization", "Numerical Methods"],
    proof: [
      { label: "Mathematical solution evaluation", href: "#case-math-evaluation" },
      { label: "Algorithm correctness analysis", href: "#case-algorithm-analysis" },
    ],
  },
  {
    title: "AI Code Review & Debugging",
    blurb:
      "Review AI-generated code for functional correctness, computational complexity, memory efficiency, execution behavior, and language-specific failure patterns.",
    stack: ["Rust Ownership", "Go Concurrency", "C++ Memory Management", "Python", "Debugging"],
    proof: [
      { label: "Language-specific failure analysis", href: "#case-language-failures" },
      { label: "Reproducible failure documentation", href: "#case-failure-docs" },
    ],
  },
  {
    title: "ML Workflows & Data Evaluation",
    blurb:
      "Build evaluation datasets, validate annotations, automate quality checks, and develop workflows for assessing conversational AI performance and training-data quality.",
    stack: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "NLP", "RAG"],
    proof: [
      { label: "Conversational AI assessment", href: "#case-conversational-ai" },
      { label: "Evaluation dataset tooling", href: "#case-eval-tooling" },
    ],
  },
];
