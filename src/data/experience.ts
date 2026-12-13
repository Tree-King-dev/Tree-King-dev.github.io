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
    company: "Chengdu Rongyun Digital Technology",
    role: "Senior Software Engineer",
    period: "Jul 2021 – Present",
    platform: "Chengdu, China",
    achievements: [
      "Designed and developed Java Spring Boot microservices supporting enterprise workflow applications with more than 80,000 active users.",
      "Rebuilt legacy REST APIs using Spring Boot and PostgreSQL, reducing average response latency by 38% through query optimization and Redis caching.",
      "Developed asynchronous processing pipelines with Apache Kafka to handle over 1.5 million business events daily.",
      "Built internal dashboards using React, TypeScript, and Ant Design to improve operational reporting and reduce manual processing.",
      "Migrated containerized backend services to Kubernetes on Alibaba Cloud, improving deployment reliability and service availability.",
      "Introduced automated unit and integration tests with JUnit, Mockito, and Testcontainers, raising critical-service test coverage to 85%.",
      "Implemented a Python-based document search service using embeddings and retrieval-augmented generation.",
      "Led code reviews, architecture discussions, and production incident investigations across an eight-engineer team.",
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Kafka", "Kubernetes", "React", "Python"],
  },
  {
    company: "Chengdu Tiancheng Software Solutions",
    role: "Software Engineer / Technical Lead",
    period: "Mar 2017 – Jun 2021",
    platform: "Chengdu, China",
    achievements: [
      "Developed enterprise SaaS modules using Java, Spring Boot, MySQL, and Vue.js for customer management, billing, and operational reporting.",
      "Designed multi-tenant database structures to isolate customer data while maintaining shared infrastructure across 120 business customers.",
      "Implemented RESTful APIs and third-party integrations for payment processing, account management, and automated notifications.",
      "Optimized complex SQL queries, indexing strategies, and connection pooling, reducing average reporting time by 45%.",
      "Introduced Redis caching and RabbitMQ-based background processing to improve responsiveness during peak usage.",
      "Built CI/CD pipelines using Jenkins, Docker, and GitLab to automate builds, testing, and deployments.",
      "Refactored legacy monolithic modules into independently deployable services.",
      "Mentored four junior engineers through code reviews, technical planning, and debugging sessions.",
    ],
    technologies: ["Java", "Spring Boot", "MySQL", "Vue.js", "Redis", "RabbitMQ", "Jenkins", "Docker"],
  },
  {
    company: "Chengdu Qiyuan Information Technology",
    role: "Software Engineer",
    period: "Jul 2012 – Feb 2017",
    platform: "Chengdu, China",
    achievements: [
      "Developed Java-based business management applications for local enterprises, focusing on inventory, order management, and financial reporting.",
      "Built backend services using Java, Spring MVC, Hibernate, and MySQL to support daily transactional workflows.",
      "Created reusable application components and REST APIs to connect internal platforms with external business systems.",
      "Designed and maintained relational database schemas, indexes, and stored procedures to improve data consistency.",
      "Developed frontend modules using JavaScript, HTML, CSS, jQuery, and Bootstrap for administrative dashboards.",
      "Added automated regression tests and improved exception handling to reduce repeated application failures.",
    ],
    technologies: ["Java", "Spring MVC", "Hibernate", "MySQL", "JavaScript", "Bootstrap"],
  },
];

/**
 * The employers in time order, for the Experience zoom: each fades in at `from` and out at the
 * next one's, as the year rolls from the first to today.
 */
export const ERAS = [
  { from: 2012, company: "Chengdu Qiyuan", line: "Java business applications, software engineer" },
  { from: 2017, company: "Chengdu Tiancheng", line: "Multi-tenant SaaS, engineer and technical lead" },
  { from: 2021, company: "Chengdu Rongyun", line: "Microservices, Kafka, and Kubernetes, senior engineer" },
] as const;
