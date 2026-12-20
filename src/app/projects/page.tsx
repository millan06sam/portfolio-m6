import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import ProjectFilter from "@/components/ProjectFilter";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="mx-auto max-w-6xl px-6 py-section">
      <h1 className="font-display text-3xl font-semibold md:text-4xl">
        My projects
      </h1>
      <ProjectFilter projects={projects} />
    </section>
  );
}