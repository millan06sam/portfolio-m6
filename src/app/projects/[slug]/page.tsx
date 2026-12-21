import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

// Build one static page per project when running "npm run build".
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

// The tab title changes with each project.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-section motion-safe:animate-fade-up">
      <Link
        href="/projects"
        className="font-display text-sm underline hover:text-marker focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:hover:text-marker-light dark:focus-visible:ring-marker-light"
      >
        ← All projects
      </Link>

      <div className="mt-8 flex items-center gap-4 font-display text-xs">
        <span className="text-marker dark:text-marker-light">
          {project.code} · {project.year}
        </span>
        <span className="border border-blueprint px-2 py-1 uppercase dark:border-paper">
          {project.type === "uni" ? "Uni" : "Personal"}
        </span>
      </div>

      <h1 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
        {project.title}
      </h1>
      <p className="mt-6 text-lg leading-relaxed">{project.description}</p>

      <h2 className="mt-10 font-display text-sm text-marker dark:text-marker-light">
        BUILT WITH
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="bg-blueprint px-2 py-1 font-display text-xs text-paper dark:bg-paper dark:text-blueprint"
          >
            {tech}
          </li>
        ))}
      </ul>

      {project.repo && (
        <a
          href={project.repo}
          className="mt-10 inline-block border-2 border-dashed border-blueprint px-5 py-3 font-display motion-safe:transition hover:border-solid hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:border-paper dark:shadow-marker-light dark:focus-visible:ring-marker-light"
        >
          View the code on GitHub →
        </a>
      )}
    </article>
  );
}