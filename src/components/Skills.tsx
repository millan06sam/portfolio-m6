import { skillGroups } from "@/lib/skills";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-section">
      <p className="font-display text-sm text-marker dark:text-marker-light">
        SKILLS
      </p>
      <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
        list
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="border-2 border-blueprint bg-paper p-6 dark:border-paper dark:bg-blueprint-deep"
          >
            <h3 className="font-display text-lg font-semibold">
              <span className="text-marker dark:text-marker-light">{group.id}.</span>{" "}
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border border-dashed border-blueprint px-3 py-1 text-sm dark:border-paper"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}