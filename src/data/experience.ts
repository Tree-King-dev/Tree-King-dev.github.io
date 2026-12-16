export interface Experience {
  company: string;
  role: string;
  period: string;
  /** A line under the role, in the accent colour */
  platform?: string;
  achievements: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    company: "Pareto AI",
    role: "Senior AI Training & LLM Evaluation Engineer",
    period: "Jan 2025 – Present",
    platform: "Remote, Philippines",
    achievements: [
      "Design challenging AI training and evaluation tasks in Python, C++, Go, Rust, and Java to assess coding accuracy, algorithmic reasoning, and compliance with technical requirements.",
      "Review AI-generated code for functional correctness, computational complexity, memory efficiency, execution behavior, and handling of edge cases.",
      "Develop golden solutions and reference implementations supported by deterministic tests, expected outputs, and clearly defined acceptance criteria.",
      "Investigate reasoning and implementation failures involving graph algorithms, dynamic programming, recursion, concurrency, and mathematical computations.",
      "Create structured evaluation rubrics to support consistent model comparisons, response ranking, and detailed technical feedback.",
      "Assess mathematical solutions involving probability, linear algebra, combinatorics, numerical analysis, and optimization, identifying errors in assumptions, calculations, and reasoning.",
      "Analyze programming-language-specific failures involving Rust's ownership and borrowing rules, Go concurrency patterns, and C++ memory management.",
      "Design adversarial and edge-case tests to uncover incomplete implementations, incorrect assumptions, and algorithmic weaknesses.",
      "Document reproducible failure cases, expected behaviors, and evaluation findings to support consistent reviews and improvements in AI training data quality.",
    ],
    technologies: ["Python", "C++", "Go", "Rust", "Java", "RLHF", "SFT", "LLM Evaluation"],
  },
  {
    company: "PAND.AI",
    role: "Senior AI Training & Machine Learning Engineer",
    period: "Sep 2022 – Oct 2024",
    platform: "Singapore",
    achievements: [
      "Developed workflows for assessing conversational AI performance, training-data quality, response consistency, and machine learning model behavior.",
      "Created and reviewed evaluation examples covering natural language understanding, programming, mathematical reasoning, and analytical problem-solving.",
      "Built Python utilities to prepare evaluation datasets, validate annotations, automate quality checks, and summarize assessment results.",
    ],
    technologies: ["Python", "NLP", "Machine Learning", "Data Evaluation", "Conversational AI"],
  },
  {
    company: "Senti AI",
    role: "Machine Learning & Data Evaluation Engineer",
    period: "Oct 2021 – Nov 2022",
    platform: "Makati City, Metro Manila, Philippines",
    achievements: [
      "Developed machine learning and data analysis workflows for statistical modeling, predictive analytics, and computational problem-solving.",
      "Prepared and processed structured datasets for supervised learning, classification, regression, and model evaluation.",
    ],
    technologies: ["Python", "Machine Learning", "Data Analysis", "Statistical Modeling"],
  },
];

/**
 * The employers in time order, for the Experience zoom: each fades in at `from` and out at the
 * next one's, as the year rolls from the first to today.
 */
export const ERAS = [
  { from: 2021, company: "Senti AI", line: "ML & data evaluation, statistical modeling" },
  { from: 2022, company: "PAND.AI", line: "Conversational AI assessment, training-data quality" },
  { from: 2025, company: "Pareto AI", line: "AI training tasks, LLM evaluation, RLHF, golden solutions" },
] as const;
