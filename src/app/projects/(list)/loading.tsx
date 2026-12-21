// Shown instantly while the projects list is being prepared.
export default function Loading() {
  return (
    <section className="py-section" aria-busy="true">
      <p className="font-display text-sm text-marker dark:text-marker-light">
        Loading projects…
      </p>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-64 border-2 border-dashed border-blueprint motion-safe:animate-pulse dark:border-paper"
          />
        ))}
      </div>
    </section>
  );
}