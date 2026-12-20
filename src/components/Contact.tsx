export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-section">
      <div className="flex flex-col gap-8 bg-linear-to-br from-blueprint to-blueprint-deep p-8 text-paper md:flex-row md:items-center md:justify-between md:p-12 dark:from-paper dark:to-paper-shade dark:text-blueprint">
        <div className="max-w-xl">
          <p className="font-display text-sm text-marker-light dark:text-marker">
            CONTACT
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
            Let&apos;s build something
          </h2>
          <p className="mt-4 leading-relaxed">
            Looking for internships and side projects
          </p>
        </div>

        <a
          href="https://github.com/millan06sam"
          className="shrink-0 self-start border-2 border-paper px-6 py-3 font-display motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 hover:bg-paper hover:text-blueprint focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker-light md:self-center dark:border-blueprint dark:hover:bg-blueprint dark:hover:text-paper dark:shadow-marker dark:focus-visible:ring-marker"
        >
          Visit my GitHub →
        </a>
      </div>
    </section>
  );
}