export type ProjectType = "uni" | "personal";

export type Project = {
  slug: string;
  code: string;
  title: string;
  summary: string;
  description: string;
  tech: string[];
  type: ProjectType;
  year: number;
  repo?: string;
};

const projects: Project[] = [
  {
    slug: "full-contact-forms",
    code: "P-01",
    title: "Full Contact Forms",
    summary: "Sign-up form with validation and a list of users from an API.",
    description:
      "WebI mission M4. A React app with a sign-up form validated with React Hook Form and Zod, and a list of users loaded from JSONPlaceholder with TanStack Query, including loading and error states.",
    tech: ["React", "React Hook Form", "Zod", "TanStack Query"],
    type: "uni",
    year: 2026,
  },
  {
    slug: "pixel-perfect",
    code: "P-02",
    title: "Pixel Perfect",
    summary: "One-page portfolio with a blueprint theme and dark mode.",
    description:
      "WebI mission M5. A responsive landing page built with Tailwind CSS v4, with a design system defined in @theme, a dark mode toggle and an entrance animation registered as a utility.",
    tech: ["React", "Tailwind CSS", "Vite"],
    type: "uni",
    year: 2026,
    repo: "https://github.com/millan06sam/portfolio-m5",
  },
  {
    slug: "final-boss",
    code: "P-03",
    title: "Final Boss",
    summary: "This portfolio, rebuilt with Next.js and its own API.",
    description:
      "WebI mission M6. The M5 portfolio rebuilt with the Next.js App Router: server components, a page per project with a dynamic route, and a Route Handler that receives the contact form.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    type: "uni",
    year: 2026,
    repo: "https://github.com/millan06sam/portfolio-m6",
  },
  {
    slug: "sample-project-a",
    code: "P-04",
    title: "Sample project A",
    summary: "Sample entry to show the Personal filter.",
    description:
      "Sample entry, not a real project. It is here to show how the Personal filter and the project pages work.",
    tech: ["JavaScript", "Canva", "Blender"],
    type: "personal",
    year: 2025,
  },
  {
    slug: "sample-project-b",
    code: "P-05",
    title: "Sample project B",
    summary: "Sample entry to show the Personal filter.",
    description:
      "Sample entry, not a real project. It is here to show how the Personal filter and the project pages work.",
    tech: ["Python"],
    type: "personal",
    year: 2024,
  },
  {
    slug: "sample-project-c",
    code: "P-06",
    title: "Sample project C",
    summary: "Sample entry to show the Personal filter.",
    description:
      "Sample entry, not a real project. It is here to show how the Personal filter and the project pages work.",
    tech: ["Unity", "C#", "Blender"],
    type: "personal",
    year: 2026,
  },
];

// async on purpose: the pages "await" the data the same way they would
// if it came from a database or an external API.
export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}