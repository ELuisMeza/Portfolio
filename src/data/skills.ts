export type SkillCategoryId = "frontend" | "backend" | "databases" | "tools";

export type SkillCategory = {
  id: SkillCategoryId;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    skills: ["Next", "Astro", "React", "Angular", "Tailwind", "Zustand"],
  },
  {
    id: "backend",
    skills: ["NestJS", "Java", "SpringBoot"],
  },
  {
    id: "databases",
    skills: ["PostgreSQL", "MongoDB"],
  },
  {
    id: "tools",
    skills: ["Python", "FastAPI", "Git", "Github"],
  },
];
