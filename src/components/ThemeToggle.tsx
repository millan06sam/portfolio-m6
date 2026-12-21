"use client";

import { useEffect } from "react";

export default function ThemeToggle() {
  // The script in layout.tsx applies the saved theme before the first paint.
  // React can redraw the whole page afterwards (for example on a project that
  // doesn't exist) and remove the class, so we apply it again once mounted.
  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="group size-11 cursor-pointer border-2 border-blueprint font-display motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 hover:bg-blueprint hover:text-paper focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:border-paper dark:hover:bg-paper dark:hover:text-blueprint dark:shadow-marker-light dark:focus-visible:ring-marker-light"
    >
      <span className="inline-block motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45">
        <span className="dark:hidden">☾</span>
        <span className="hidden dark:inline">☀</span>
      </span>
    </button>
  );
}