import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Samuel Millan Benedi — Portfolio",
    template: "%s — Samuel Millan Benedi",
  },
  description: "Portfolio of Samuel Millan Benedi, Software Engineering student at U-tad.",
};

// Runs in the browser before the page is painted, so a saved dark theme
// is applied at once (no flash of the light theme).
const themeScript = `if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-linear-to-b from-paper to-paper-shade text-blueprint dark:from-blueprint dark:to-blueprint-night dark:text-paper">
        <div className="flex min-h-screen flex-col bg-grid dark:bg-grid-dark">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}