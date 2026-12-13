import {
  Bot,
  Boxes,
  Building2,
  Cloud,
  Database,
  FlaskConical,
  GitBranch,
  LayoutDashboard,
  Radio,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type ProjectCategory = "AI" | "Backend" | "Data" | "Cloud" | "DevOps" | "Full-stack" | "Testing";

export interface Project {
  slug: string; // URL friendly identifier
  title: string;
  cardTitle?: string; // The shorter title the Work card shows; falls back to title
  description: string;
  category?: ProjectCategory;
  /** Problem, approach and outcome: left out where there is nothing specific and true to say */
  problem?: string;
  solution?: string;
  outcome?: string;
  tags: string[];
  featured?: boolean;
  icon: LucideIcon;
  /** Own-time, open-source work: its repository */
  repo?: string;
  /** A line under the headline, such as the employer */
  origin?: string;
}

// Professional work from the résumé. Every figure here is one the résumé states.
export const projects: Project[] = [
  {
    slug: "enterprise-workflow-platform",
    title: "Enterprise Workflow and Operations Platform",
    cardTitle: "Enterprise Workflow Platform",
    description:
      "A scalable platform for managing approvals, financial records, internal operations, and reporting.",
    category: "Backend",
    problem:
      "Approvals, financial records, and internal operations needed one platform that scales with the business",
    solution:
      "Designed distributed backend services, optimized PostgreSQL query performance, and built React dashboards with role-based access controls and automated deployment pipelines",
    outcome:
      "About 80,000 active users, and more than 1.5 million events handled daily",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Kafka", "React", "Kubernetes"],
    icon: Workflow,
    featured: true,
    origin: "Chengdu Rongyun Digital Technology",
  },
  {
    slug: "kafka-event-pipelines",
    title: "Asynchronous Event Pipelines on Kafka",
    cardTitle: "Kafka Event Pipelines",
    description:
      "Asynchronous processing pipelines that move heavy business workloads off the request path.",
    category: "Data",
    solution:
      "Developed asynchronous processing pipelines with Apache Kafka for the platform's business events",
    outcome:
      "Over 1.5 million business events handled daily",
    tags: ["Apache Kafka", "Java", "Spring Boot", "Event processing"],
    icon: Radio,
    featured: true,
    origin: "Chengdu Rongyun Digital Technology",
  },
  {
    slug: "api-modernization",
    title: "Legacy REST APIs, Rebuilt",
    cardTitle: "API Modernization",
    description:
      "Legacy REST APIs rebuilt on Spring Boot and PostgreSQL, with slow queries tuned and hot paths cached.",
    category: "Backend",
    problem:
      "Legacy REST APIs had become slow",
    solution:
      "Rebuilt the APIs using Spring Boot and PostgreSQL, with query optimization and Redis caching",
    outcome:
      "Average response latency reduced by 38%",
    tags: ["Spring Boot", "PostgreSQL", "Redis", "REST APIs"],
    icon: Server,
    featured: true,
    origin: "Chengdu Rongyun Digital Technology",
  },
  {
    slug: "kubernetes-migration",
    title: "Kubernetes Migration on Alibaba Cloud",
    cardTitle: "Kubernetes Migration",
    description:
      "Containerized backend services moved onto Kubernetes on Alibaba Cloud.",
    category: "Cloud",
    solution:
      "Migrated containerized backend services to Kubernetes on Alibaba Cloud",
    outcome:
      "Better deployment reliability and service availability",
    tags: ["Kubernetes", "Docker", "Alibaba Cloud", "CI/CD"],
    icon: Cloud,
    featured: true,
    origin: "Chengdu Rongyun Digital Technology",
  },
  {
    slug: "test-automation",
    title: "Automated Testing for Critical Services",
    cardTitle: "Test Automation",
    description:
      "Unit and integration tests for the services the business depends on most.",
    category: "Testing",
    solution:
      "Introduced automated unit and integration tests with JUnit, Mockito, and Testcontainers",
    outcome:
      "Critical-service test coverage raised to 85%",
    tags: ["JUnit", "Mockito", "Testcontainers", "Java"],
    icon: FlaskConical,
    origin: "Chengdu Rongyun Digital Technology",
  },
  {
    slug: "knowledge-search",
    title: "AI-Powered Internal Knowledge Search",
    cardTitle: "AI Knowledge Search",
    description:
      "An internal application that lets employees search technical documentation with natural-language questions.",
    category: "AI",
    problem:
      "Employees needed a faster way to find answers in technical documentation",
    solution:
      "Implemented document ingestion, text chunking, embedding generation, vector search, and retrieval-augmented response generation, integrated with existing authentication and internal APIs",
    outcome:
      "Evaluation cases check answer relevance and reduce unsupported responses",
    tags: ["Python", "FastAPI", "LangChain", "PostgreSQL", "Vector search", "OpenAI API"],
    icon: Bot,
    featured: true,
    origin: "Chengdu Rongyun Digital Technology",
  },
  {
    slug: "ops-dashboards",
    title: "Operations Dashboards in React",
    cardTitle: "Operations Dashboards",
    description:
      "Internal dashboards that improve operational reporting and reduce manual processing.",
    category: "Full-stack",
    solution:
      "Built internal dashboards using React, TypeScript, and Ant Design",
    outcome:
      "Clearer operational reporting and less manual processing",
    tags: ["React", "TypeScript", "Ant Design"],
    icon: LayoutDashboard,
    origin: "Chengdu Rongyun Digital Technology",
  },
  {
    slug: "multi-tenant-saas",
    title: "Multi-Tenant SaaS Management System",
    cardTitle: "Multi-Tenant SaaS",
    description:
      "A multi-tenant business management platform for customer accounts, billing, reporting, and administrative workflows.",
    category: "Backend",
    problem:
      "Many business customers had to share infrastructure while their data stayed isolated",
    solution:
      "Designed tenant-aware database access, developed reusable API services, and introduced asynchronous background processing",
    outcome:
      "Reporting 45% faster through SQL tuning, caching, and indexing, for over 120 business customers",
    tags: ["Java", "Spring Cloud", "Vue.js", "MySQL", "Redis", "RabbitMQ"],
    icon: Boxes,
    featured: true,
    origin: "Chengdu Tiancheng Software Solutions",
  },
  {
    slug: "cicd-and-services",
    title: "CI/CD Pipelines and Independently Deployable Services",
    cardTitle: "CI/CD and Service Refactoring",
    description:
      "Automated builds, tests, and deployments, and legacy monolithic modules split into services.",
    category: "DevOps",
    solution:
      "Built CI/CD pipelines using Jenkins, Docker, and GitLab, and refactored legacy monolithic modules into independently deployable services",
    outcome:
      "Less release coordination and simpler maintenance",
    tags: ["Jenkins", "Docker", "GitLab", "Microservices"],
    icon: GitBranch,
    origin: "Chengdu Tiancheng Software Solutions",
  },
  {
    slug: "business-management-apps",
    title: "Java Business Management Applications",
    cardTitle: "Business Management Apps",
    description:
      "Business management applications for local enterprises: inventory, order management, and financial reporting.",
    category: "Backend",
    solution:
      "Built backend services with Java, Spring MVC, Hibernate, and MySQL, plus REST APIs connecting internal platforms with external business systems",
    outcome:
      "Daily transactional workflows supported, with fewer repeated application failures",
    tags: ["Java", "Spring MVC", "Hibernate", "MySQL", "JavaScript"],
    icon: Building2,
    origin: "Chengdu Qiyuan Information Technology",
  },
  {
    slug: "data-consistency",
    title: "Relational Schemas and Stored Procedures",
    cardTitle: "Database Design",
    description:
      "Relational database schemas, indexes, and stored procedures behind the business applications.",
    category: "Data",
    solution:
      "Designed and maintained relational database schemas, indexes, and stored procedures",
    outcome:
      "Better data consistency",
    tags: ["MySQL", "SQL", "Stored procedures", "Schema design"],
    icon: Database,
    origin: "Chengdu Qiyuan Information Technology",
  },
];

/** What the Work section shows, by slug, newest work first */
export const WORK = {
  rongyun: [
    "enterprise-workflow-platform",
    "kafka-event-pipelines",
    "api-modernization",
    "kubernetes-migration",
    "test-automation",
    "knowledge-search",
    "ops-dashboards",
  ],
  tiancheng: ["multi-tenant-saas", "cicd-and-services"],
  qiyuan: ["business-management-apps", "data-consistency"],
} as const;

/** Every project the Work section shows, in order */
export const WORK_ORDER: readonly string[] = [...WORK.rongyun, ...WORK.tiancheng, ...WORK.qiyuan];

export const projectBySlug = (slug: string) => {
  const found = projects.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown project: ${slug}`);
  return found;
};
