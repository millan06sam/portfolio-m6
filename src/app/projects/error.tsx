"use client";


export default function ProjectsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="py-section" role="alert">
      <p className="font-display text-sm text-marker dark:text-marker-light">
        ERROR
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
        The projects could not be loaded
      </h1>
      <p className="mt-4">Something went wrong on our side. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 cursor-pointer bg-blueprint px-5 py-3 font-display text-paper motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:bg-paper dark:text-blueprint dark:shadow-marker-light dark:focus-visible:ring-marker-light"
      >
        Try again
      </button>
    </section>
  );
}