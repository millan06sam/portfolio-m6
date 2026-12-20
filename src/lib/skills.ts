export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "A",
    title: "Languages",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "C", "Python"],
  },
  {
    id: "B",
    title: "Frameworks and libraries",
    items: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod"],
  },
  {
    id: "C",
    title: "Tools",
    items: ["Git", "GitHub", "Vite", "npm", "VS Code", "Virtual machines", "Google colab/kaggle"],
  },
];