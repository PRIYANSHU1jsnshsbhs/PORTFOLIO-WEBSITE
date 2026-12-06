import { portfolioData } from '../data/portfolio';

export default function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2
            id="skills-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          >
            Technical Skills
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-secondary)] sm:text-base">
            Core languages, JVM backend frameworks, spatial/document datastores, cloud tooling, and
            smart-contract environments.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="divide-y divide-[var(--border-subtle)]">
            {skills.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-6"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)] sm:col-span-3">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2 sm:col-span-9">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--ink-primary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
