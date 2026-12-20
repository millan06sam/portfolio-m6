"use client";

import { useState } from "react";
import type { Project, ProjectType } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

type Filter = "all" | ProjectType;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "uni", label: "University" },
  { value: "personal", label: "Personal" },
];

export default function ProjectFilter({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.type === filter);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setFilter(option.value)}
            aria-pressed={filter === option.value}
            className={`min-h-11 cursor-pointer border-2 border-blueprint px-4 font-display text-sm motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:border-paper dark:shadow-marker-light dark:focus-visible:ring-marker-light ${
              filter === option.value
                ? "bg-blueprint text-paper dark:bg-paper dark:text-blueprint"
                : "border-dashed bg-paper hover:border-solid dark:bg-blueprint-deep"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div key={filter} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}