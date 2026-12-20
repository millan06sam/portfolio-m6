import Link from "next/link";

const details = [
  { label: "Made by", value: "Samuel Millan Benedi" },
  { label: "Degree", value: "Software Engineer, U-tad" },
];

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-section">
      <div className="motion-safe:animate-fade-up">
        <p className="font-display text-base text-marker md:text-lg dark:text-marker-light">
          PORTFOLIO
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl lg:text-6xl">
          Samuel Millan Benedi
        </h1>
      </div>

      <dl className="mt-8 w-full max-w-md motion-safe:animate-fade-up-late border-x-2 border-t-2 border-blueprint bg-paper text-sm dark:border-paper dark:bg-blueprint-deep">
        {details.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-2 border-b-2 border-blueprint dark:border-paper"
          >
            <dt className="border-r-2 border-blueprint p-3 font-display text-marker dark:border-paper dark:text-marker-light">
              {item.label}
            </dt>
            <dd className="p-3">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap gap-4 motion-safe:animate-fade-up-late">
        <Link
          href="/projects"
          className="bg-blueprint px-5 py-3 font-display text-paper motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 hover:bg-blueprint-deep focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:bg-paper dark:text-blueprint dark:hover:bg-paper dark:shadow-marker-light dark:focus-visible:ring-marker-light"
        >
          See projects
        </Link>
        <a
          href="https://github.com/millan06sam"
          className="border-2 border-dashed border-blueprint px-5 py-3 font-display motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 hover:border-solid focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:border-paper dark:shadow-marker-light dark:focus-visible:ring-marker-light"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}