import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function EducationSection() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2
            id="education-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          >
            Education &amp; Coursework
          </h2>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent)]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-[var(--ink-primary)] sm:text-xl">
                  {education.institution}, {education.location}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">{education.degree}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums sm:flex-col sm:items-end">
              <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 font-semibold text-[var(--accent)]">
                CGPA: {education.cgpa} ({education.standing})
              </span>
              <span className="text-[var(--ink-secondary)]">{education.duration}</span>
            </div>
          </div>

          <div className="pt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
              Relevant Coursework
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
