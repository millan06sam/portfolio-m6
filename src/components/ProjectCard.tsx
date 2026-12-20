import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="motion-safe:animate-fade-up">
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col gap-4 border-2 border-dashed border-blueprint bg-paper p-6 motion-safe:transition hover:border-solid hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:border-paper dark:bg-blueprint-deep dark:shadow-marker-light dark:focus-visible:ring-marker-light"
      >
        <div className="flex items-center justify-between font-display text-xs">
          <span className="text-marker dark:text-marker-light">
            {project.code} · {project.year}
          </span>
          <span className="border border-blueprint px-2 py-1 uppercase dark:border-paper">
            {project.type === "uni" ? "Uni" : "Personal"}
          </span>
        </div>

        <h2 className="font-display text-xl font-semibold">{project.title}</h2>
        <p className="leading-relaxed">{project.summary}</p>

        <ul className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="bg-blueprint px-2 py-1 font-display text-xs text-paper dark:bg-paper dark:text-blueprint"
            >
              {tech}
            </li>
          ))}
        </ul>

        <span className="mt-auto font-display text-sm underline group-hover:text-marker dark:group-hover:text-marker-light">
          View project{" "}
          <span
            aria-hidden="true"
            className="inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    </article>
  );
}