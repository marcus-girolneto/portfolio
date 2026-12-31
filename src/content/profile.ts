import type { FieldId } from "./career-graph";
export const experience = [
  {
    company: "Lob",
    role: "Senior Software Engineer",
    date: "From Jan 2027",
    intro: "",
    details: [],
    stack: "",
  },
  {
    company: "Mission Pet Health",
    role: "Senior Software Engineer",
    date: "Dec 2026 — Present",
    intro: "One consistent API over many veterinary practice systems.",
    details: [
      "Building the integration service that unifies data from on-premises and cloud practice systems.",
      "Own the billing data domain, from pending charges to finalized and voided invoices.",
    ],
    stack: "",
  },
  {
    company: "Constellation Network",
    role: "Specialist Software Engineer / Tech Lead",
    date: "Sep 2025 — Oct 2026",
    intro: "From a blank page to an AI security gateway.",
    details: [
      "Designed and built Constellation Gate from zero, then led its engineering team.",
      "Owned application architecture, infrastructure and database design; shipped security scanning, caching and verifiable audit records.",
      "Co-authored the public Gate AI security benchmark. Worked concurrently on consensus, snapshot recovery, synchronization and operator tooling.",
    ],
    stack: "TypeScript · Python · Scala · PostgreSQL · Redis · AWS",
  },
  {
    company: "Constellation Network",
    role: "Senior Full Stack Software Engineer",
    date: "May 2022 — Aug 2025",
    intro: "Building across a distributed-ledger ecosystem.",
    details: [
      "Built applications, backend services and developer tooling across the ecosystem.",
      "Maintained a production IoT partner application across mainnet and testnet, including protocol upgrades and reward-distribution logic.",
      "Built remote deployment tooling with Ansible and Docker, third-party integrations and transaction-pipeline monitoring.",
    ],
    stack: "Scala · TypeScript · Node.js · React · AWS · Ansible",
  },
  {
    company: "PagSeguro PagBank",
    role: "Senior Software Development Engineer",
    date: "Aug 2021 — Mar 2022",
    intro: "Modernizing systems at a major Brazilian fintech.",
    details: [
      "Helped lead a monolith-to-microservices modernization.",
      "Designed and delivered Node.js/TypeScript and Java/Kotlin services with Micronaut and Jenkins CI/CD.",
      "Supported engineers through architecture discussions and code reviews.",
    ],
    stack: "Node.js · TypeScript · Java · Kotlin · Micronaut · Jenkins",
  },
  {
    company: "Sistema Saipos",
    role: "Full Stack Developer",
    date: "May 2021 — Aug 2021",
    intro: "Practical engineering for restaurant-management SaaS.",
    details: [
      "Delivered features, automated tests and production fixes.",
      "Optimized PostgreSQL and Oracle queries and worked with AWS services.",
    ],
    stack: "Node.js · TypeScript · React · AngularJS · AWS",
  },
  {
    company: "ZG Soluções",
    role: "Software Developer",
    date: "Oct 2017 — May 2021",
    intro: "The foundations: enterprise software and production ownership.",
    details: [
      "Delivered enterprise product features and customer-reported fixes in Java/Groovy and JavaScript.",
      "Maintained CI/CD pipelines and automated tests with JUnit and Jest.",
    ],
    stack: "Java · Groovy · JavaScript · JUnit · Jest",
  },
  {
    company: "SIACON",
    role: "Technical Support Analyst",
    date: "Apr 2017 — Oct 2017",
    intro: "Technical support, directly with customers.",
    details: [
      "Investigated software issues and deployed products for customers.",
    ],
    stack: "",
  },
];
export const fields: {
  id: FieldId;
  name: string;
  where: string;
  description: string;
}[] = [
  {
    id: "ai",
    name: "Artificial intelligence",
    where: "Constellation Gate, Rolecall, Akibo",
    description:
      "Built a security gateway for AI applications from zero, then led its team. Also built permission tests for AI agents and an assistant that handles money by chat.",
  },
  {
    id: "health",
    name: "Healthcare",
    where: "Mission Pet Health, ZG Soluções",
    description:
      "Billing and integrations for veterinary clinics today. Before that, more than three years at the company behind ZeroGlosa, a healthcare billing platform.",
  },
  {
    id: "food",
    name: "Restaurants",
    where: "Sistema Saipos",
    description:
      "Restaurant management software: new features, production fixes and faster database queries.",
  },
  {
    id: "bank",
    name: "Banking and payments",
    where: "PagSeguro PagBank",
    description:
      "Helped split a large marketplace platform into microservices at one of Brazil’s major fintechs.",
  },
  {
    id: "chain",
    name: "Blockchain",
    where: "Constellation Network",
    description:
      "More than four years on a live distributed network: consensus, recovery, applications and tools for the people who run it.",
  },
  {
    id: "tax",
    name: "Finance and tax",
    where: "Akibo, Arconta",
    description:
      "Created two products of my own: a personal finance assistant and tax compliance software for accounting firms.",
  },
  {
    id: "support",
    name: "Customer support",
    where: "SIACON",
    description:
      "Where I started: investigating software problems and deploying products for customers.",
  },
];
export const skills = [
  {
    name: "Languages",
    items: "TypeScript, JavaScript, Python, Scala, Java, Kotlin, Go, SQL",
  },
  { name: "Backend", items: "Node.js, Fastify, Hono, FastAPI, Micronaut" },
  { name: "Frontend", items: "React, Next.js, Tailwind CSS" },
  { name: "Data", items: "PostgreSQL, Redis, MySQL, Oracle, MongoDB" },
  {
    name: "Cloud",
    items: "AWS, Docker, Ansible, GitHub Actions, Prometheus, Grafana",
  },
];
