export type FieldId =
  "ai" | "health" | "food" | "bank" | "chain" | "tax" | "support";
export type CareerNode = { name: string; fields: FieldId[]; tech: string[] };
export const careerNodes: CareerNode[] = [
  {
    name: "Constellation Gate",
    fields: ["ai"],
    tech: ["TypeScript", "Python", "PostgreSQL", "Redis", "AWS"],
  },
  { name: "Rolecall", fields: ["ai"], tech: ["TypeScript"] },
  {
    name: "Akibo",
    fields: ["ai", "tax"],
    tech: ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Redis"],
  },
  { name: "Mission Pet Health", fields: ["health"], tech: [] },
  { name: "ZeroGlosa", fields: ["health"], tech: ["Java", "JavaScript"] },
  {
    name: "Sistema Saipos",
    fields: ["food"],
    tech: ["Node.js", "TypeScript", "React", "AngularJS", "AWS"],
  },
  {
    name: "PagBank",
    fields: ["bank"],
    tech: ["Node.js", "TypeScript", "Java", "Kotlin", "Micronaut"],
  },
  {
    name: "Constellation Network",
    fields: ["chain"],
    tech: ["Scala", "TypeScript", "Node.js", "React", "AWS", "Ansible"],
  },
  {
    name: "Arconta",
    fields: ["tax"],
    tech: ["TypeScript", "Fastify", "Next.js", "PostgreSQL"],
  },
  { name: "SIACON", fields: ["support"], tech: [] },
];
