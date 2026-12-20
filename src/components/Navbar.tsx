import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b-2 border-dashed border-blueprint bg-paper dark:border-paper dark:bg-blueprint">
      <nav className="mx-auto flex max-w-6xl items-center justify-end px-6 py-3 md:justify-between">
        <ul className="hidden gap-6 font-display text-sm md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="hover:text-marker focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:hover:text-marker-light dark:focus-visible:ring-marker-light"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-display text-sm font-semibold hover:text-marker focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:hover:text-marker-light dark:focus-visible:ring-marker-light"
          >
            Samuel Millan Benedi
            <span className="hidden font-normal sm:inline"> — Portfolio</span>
          </Link>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}