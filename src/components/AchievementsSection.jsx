import { Award, ExternalLink, Terminal, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const ICON_MAP = {
  'sih-2025': Trophy,
  buildwithdelhi: Award,
  'dsa-problem-solving': Terminal,
  certifications: Award,
};

export default function AchievementsSection() {
  const { achievements } = portfolioData;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2
            id="achievements-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          >
            Achievements &amp; DSA
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-secondary)] sm:text-base">
            National hackathon leadership, DSA problem solving, and core engineering credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {achievements.map((item) => {
            const Icon = ICON_MAP[item.id] || Award;
            const spanClass =
              item.id === 'sih-2025' || item.id === 'dsa-problem-solving'
                ? 'md:col-span-2'
                : 'md:col-span-1';
            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6 ${spanClass}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-[var(--ink-primary)] sm:text-lg">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--accent)]">
                        {item.metric}
                      </span>
                      <span className="text-[var(--ink-secondary)]">{item.year}</span>
                    </div>
                  </div>

                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                </div>

                {item.items && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.items.map((cert) => (
                      <span
                        key={cert}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--ink-primary)]"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                )}

                {item.linkUrl && (
                  <div className="mt-4">
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
                    >
                      <span>{item.linkLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
