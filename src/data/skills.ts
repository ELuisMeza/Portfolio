export type SkillCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "ai"
  | "tools"
  | "spoken";

export type Skill = {
  name: string;
  icon?: string;
};

export type SkillCategory = {
  id: SkillCategoryId;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    skills: [
      { name: "TypeScript", icon: "TypeScript" },
      { name: "JavaScript", icon: "JavaScript" },
      { name: "Python", icon: "Python" },
      { name: "Java", icon: "Java" },
    ],
  },
  {
    id: "frontend",
    skills: [
      { name: "React", icon: "React" },
      { name: "Next.js", icon: "Next" },
      { name: "Angular", icon: "Angular" },
      { name: "Astro", icon: "Astro" },
      { name: "Tailwind CSS", icon: "Tailwind" },
    ],
  },
  {
    id: "backend",
    skills: [
      { name: "NestJS", icon: "NestJS" },
      { name: "FastAPI", icon: "FastAPI" },
      { name: "Node.js" },
      { name: "Spring Boot", icon: "SpringBoot" },
      { name: "WebSockets (Socket.IO)" },
    ],
  },
  {
    id: "databases",
    skills: [
      { name: "PostgreSQL", icon: "PostgreSQL" },
      { name: "MySQL" },
      { name: "MongoDB", icon: "MongoDB" },
      { name: "ChromaDB" },
    ],
  },
  {
    id: "ai",
    skills: [{ name: "Ollama" }, { name: "RAG" }, { name: "Embeddings" }],
  },
  {
    id: "tools",
    skills: [
      { name: "Docker" },
      { name: "Git", icon: "Git" },
      { name: "Swagger" },
      { name: "AWS" },
      { name: "GCP" },
    ],
  },
];
