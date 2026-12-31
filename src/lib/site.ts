export const site = {
  name: "Marcus Girolneto",
  fullName: "Marcus Vinicius Girolneto Sousa",
  title: "Senior Software Engineer",
  email: "marcus.girolneto@gmail.com",
  github: "https://github.com/marcus-girolneto",
  linkedin: "https://www.linkedin.com/in/marcusgirolneto/",
  resume: "/resume/Marcus_Girolneto_Sousa_Resume.pdf",
  benchmark:
    "https://constellationnetwork.io/papers/gate-ai-prompt-injection-benchmark.pdf",
  rolecall: "https://github.com/marcus-girolneto/rolecall",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://marcus-girolneto.io",
};
export const projectTypes = [
  "Full-time role",
  "Contract project",
  "Something else",
] as const;
