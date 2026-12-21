import Link from "next/link";


export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center justify-between border-b-2 border-dashed border-blueprint py-3 font-display text-xs dark:border-paper"
      >
        <ol className="flex gap-2">
          <li>
            <Link
              href="/"
              className="underline hover:text-marker focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:hover:text-marker-light dark:focus-visible:ring-marker-light"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/projects"
              className="underline hover:text-marker focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:hover:text-marker-light dark:focus-visible:ring-marker-light"
            >
              Projects
            </Link>
          </li>
        </ol>
        <span className="hidden text-marker sm:inline dark:text-marker-light">DRAWING SET · PROJECTS</span>
      </nav>
      {children}
    </div>
  );
}