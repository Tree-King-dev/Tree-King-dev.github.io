import {
  Bot,
  Brain,
  Bug,
  Calculator,
  Code,
  FlaskConical,
  GitBranch,
  Microscope,
  Shield,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type ProjectCategory = "AI" | "Evaluation" | "Math" | "ML" | "Testing" | "Research";

export interface Project {
  slug: string;
  title: string;
  cardTitle?: string;
  description: string;
  category?: ProjectCategory;
  problem?: string;
  solution?: string;
  outcome?: string;
  tags: string[];
  featured?: boolean;
  icon: LucideIcon;
  repo?: string;
  origin?: string;
}

export const projects: Project[] = [
  {
    slug: "llm-evaluation-tasks",
    title: "LLM Coding Assessment & Training Tasks",
    cardTitle: "LLM Evaluation Tasks",
    description:
      "Challenging AI training and evaluation tasks in Python, C++, Go, Rust, and Java to assess coding accuracy, algorithmic reasoning, and technical compliance.",
    category: "AI",
    problem:
      "AI models need rigorous evaluation across multiple programming languages and problem domains",
    solution:
      "Designed multi-language evaluation tasks covering algorithms, data structures, concurrency, and mathematical computations with structured rubrics",
    outcome:
      "Consistent model comparisons, response ranking, and detailed technical feedback",
    tags: ["Python", "C++", "Go", "Rust", "Java", "RLHF", "SFT"],
    icon: Code,
    featured: true,
    origin: "Pareto AI",
  },
  {
    slug: "golden-solutions",
    title: "Golden Solutions & Reference Implementations",
    cardTitle: "Golden Solutions",
    description:
      "Reference implementations supported by deterministic tests, expected outputs, and clearly defined acceptance criteria.",
    category: "Evaluation",
    problem:
      "Model evaluation requires ground-truth solutions with verifiable correctness",
    solution:
      "Developed golden solutions with comprehensive test suites, edge-case coverage, and acceptance criteria for consistent evaluation",
    outcome:
      "Reproducible evaluation framework supporting consistent model comparisons",
    tags: ["Python", "C++", "Go", "Rust", "Unit Testing", "Integration Testing"],
    icon: FlaskConical,
    featured: true,
    origin: "Pareto AI",
  },
  {
    slug: "evaluation-rubrics",
    title: "Structured Evaluation Rubrics & Response Ranking",
    cardTitle: "Evaluation Rubrics",
    description:
      "Structured rubrics for consistent model comparisons, response ranking, and detailed technical feedback.",
    category: "Evaluation",
    solution:
      "Created multi-dimensional rubrics covering correctness, efficiency, edge-case handling, and code quality",
    outcome:
      "Standardized evaluation process for AI model assessment",
    tags: ["RLHF", "Human Preference Evaluation", "Response Ranking", "Benchmarking"],
    icon: Workflow,
    featured: true,
    origin: "Pareto AI",
  },
  {
    slug: "math-evaluation",
    title: "Mathematical Solution Assessment",
    cardTitle: "Math Evaluation",
    description:
      "Assessment of mathematical solutions involving probability, linear algebra, combinatorics, numerical analysis, and optimization.",
    category: "Math",
    problem:
      "AI-generated mathematical solutions often contain subtle errors in assumptions, calculations, and reasoning",
    solution:
      "Developed systematic assessment methodologies for mathematical reasoning across probability, linear algebra, graph theory, and optimization",
    outcome:
      "Identified and documented recurring error patterns in AI mathematical reasoning",
    tags: ["Probability", "Linear Algebra", "Combinatorics", "Optimization", "Numerical Methods"],
    icon: Calculator,
    featured: true,
    origin: "Pareto AI",
  },
  {
    slug: "adversarial-testing",
    title: "Adversarial & Edge-Case Testing",
    cardTitle: "Adversarial Testing",
    description:
      "Adversarial and edge-case tests designed to uncover incomplete implementations, incorrect assumptions, and algorithmic weaknesses.",
    category: "Testing",
    solution:
      "Designed adversarial test cases targeting boundary conditions, concurrent access patterns, memory edge cases, and algorithmic corner cases",
    outcome:
      "Uncovered hidden failures in AI-generated implementations",
    tags: ["Adversarial Testing", "Edge Cases", "Debugging", "Error Analysis"],
    icon: Shield,
    featured: true,
    origin: "Pareto AI",
  },
  {
    slug: "language-failures",
    title: "Language-Specific Failure Analysis",
    cardTitle: "Language Failure Analysis",
    description:
      "Analysis of programming-language-specific failures involving Rust ownership, Go concurrency patterns, and C++ memory management.",
    category: "AI",
    solution:
      "Investigated and documented language-specific failure patterns in AI-generated code across Rust, Go, and C++",
    outcome:
      "Reproducible failure cases and documented patterns to improve AI training data quality",
    tags: ["Rust", "Go", "C++", "Memory Management", "Concurrency", "Ownership"],
    icon: Bug,
    featured: true,
    origin: "Pareto AI",
  },
  {
    slug: "algorithm-analysis",
    title: "Algorithm & Complexity Analysis",
    cardTitle: "Algorithm Analysis",
    description:
      "Investigation of reasoning and implementation failures involving graph algorithms, dynamic programming, recursion, and concurrency.",
    category: "Math",
    solution:
      "Analyzed algorithmic implementations for correctness, computational complexity, and handling of edge cases in graph theory, DP, and recursive solutions",
    outcome:
      "Identified systematic failure patterns in AI algorithmic reasoning",
    tags: ["Graph Theory", "Dynamic Programming", "Recursion", "Algorithmic Complexity"],
    icon: Brain,
    origin: "Pareto AI",
  },
  {
    slug: "conversational-ai",
    title: "Conversational AI Performance Assessment",
    cardTitle: "Conversational AI Assessment",
    description:
      "Workflows for assessing conversational AI performance, training-data quality, response consistency, and ML model behavior.",
    category: "ML",
    solution:
      "Developed assessment workflows covering NLU, programming, mathematical reasoning, and analytical problem-solving evaluation",
    outcome:
      "Improved training-data quality and model behavior consistency",
    tags: ["NLP", "Conversational AI", "Machine Learning", "Data Quality"],
    icon: Bot,
    origin: "PAND.AI",
  },
  {
    slug: "eval-tooling",
    title: "Evaluation Dataset Tooling",
    cardTitle: "Eval Dataset Tools",
    description:
      "Python utilities to prepare evaluation datasets, validate annotations, automate quality checks, and summarize assessment results.",
    category: "ML",
    solution:
      "Built Python utilities for dataset preparation, annotation validation, automated quality checks, and result summarization",
    outcome:
      "Streamlined evaluation pipeline with automated quality assurance",
    tags: ["Python", "Data Processing", "Automation", "Quality Assurance"],
    icon: GitBranch,
    origin: "PAND.AI",
  },
  {
    slug: "ml-workflows",
    title: "ML & Data Analysis Workflows",
    cardTitle: "ML Workflows",
    description:
      "Machine learning and data analysis workflows for statistical modeling, predictive analytics, and computational problem-solving.",
    category: "ML",
    solution:
      "Developed ML workflows for supervised learning, classification, regression, and model evaluation with structured datasets",
    outcome:
      "Reliable data processing pipeline for statistical modeling and predictive analytics",
    tags: ["Python", "Machine Learning", "Statistical Modeling", "Predictive Analytics"],
    icon: Microscope,
    origin: "Senti AI",
  },
];

/** What the Work section shows, by slug, newest work first */
export const WORK = {
  pareto: [
    "llm-evaluation-tasks",
    "golden-solutions",
    "evaluation-rubrics",
    "math-evaluation",
    "adversarial-testing",
    "language-failures",
    "algorithm-analysis",
  ],
  pandai: ["conversational-ai", "eval-tooling"],
  sentiai: ["ml-workflows"],
} as const;

/** Every project the Work section shows, in order */
export const WORK_ORDER: readonly string[] = [...WORK.pareto, ...WORK.pandai, ...WORK.sentiai];

export const projectBySlug = (slug: string) => {
  const found = projects.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown project: ${slug}`);
  return found;
};
