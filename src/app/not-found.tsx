import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-section">
      <p className="font-display text-sm text-marker dark:text-marker-light">
        ERROR 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
        Page not found
      </h1>
      <p className="mt-4">There is nothing on this sheet of the blueprint.</p>
      <Link
        href="/"
        className="mt-8 inline-block bg-blueprint px-5 py-3 font-display text-paper motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:bg-paper dark:text-blueprint dark:shadow-marker-light dark:focus-visible:ring-marker-light"
      >
        Back to home
      </Link>
    </section>
  );
}