export type SkillCategoryId = "frontend" | "backend" | "databases" | "tools";

export type SkillCategory = {
  id: SkillCategoryId;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    skills: [
      "React",
      "Next",
      "Angular",
      "Astro",
      "Tailwind",
      "TypeScript",
      "JavaScript",
      "Zustand",
    ],
  },
  {
    id: "backend",
    skills: ["NestJS", "FastAPI", "Java", "SpringBoot", "Python"],
  },
  {
    id: "databases",
    skills: ["PostgreSQL", "MongoDB"],
  },
  {
    id: "tools",
    skills: ["Git", "Github"],
  },
];
