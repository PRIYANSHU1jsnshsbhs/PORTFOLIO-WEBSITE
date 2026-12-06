import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

export default function ProjectsSection({ onPlaceholderAction }) {
  const { projects } = portfolioData;

  const handleLinkClick = (e, url, label) => {
    if (url === '#') {
      e.preventDefault();
      onPlaceholderAction(`${label} placeholder — update URL in src/data/portfolio.js`);
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="projects-heading"
              className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
            >
              Featured Engineering Projects
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-secondary)] sm:text-base">
              Backend-heavy systems engineered with Spring Boot, relational and spatial data models,
              and client-side cryptography.
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
            {projects.length} Case Studies · Production Stack
          </span>
        </div>

        <div className="space-y-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-200 hover:border-[var(--border-strong)]"
            >
              <div className="p-5 sm:p-7">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
                        {project.title}
                      </h3>
                      <span className="text-sm text-[var(--ink-secondary)]">
                        — {project.subtitle}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="text-[var(--accent)]">{project.architectureTag}</span>
                      <span className="text-[var(--border-strong)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[var(--ink-secondary)] tabular-nums">
                        {project.timeline}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        onClick={(e) =>
                          handleLinkClick(e, project.liveDemoUrl, `${project.title} Live Demo`)
                        }
                        target={project.liveDemoUrl === '#' ? undefined : '_blank'}
                        rel={project.liveDemoUrl === '#' ? undefined : 'noopener noreferrer'}
                        className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      onClick={(e) =>
                        handleLinkClick(e, project.githubUrl, `${project.title} GitHub repo`)
                      }
                      target={project.githubUrl === '#' ? undefined : '_blank'}
                      rel={project.githubUrl === '#' ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                <p className="mt-4 max-w-[72ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.summary}
                </p>

                {/* Key engineering metrics strip (hairline grid, no nested cards) */}
                <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-[var(--border-subtle)] py-3.5 sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.key} className="flex flex-col gap-0.5">
                      <dt className="font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
                        {metric.key}
                      </dt>
                      <dd className="font-mono text-xs font-medium text-[var(--ink-primary)] tabular-nums">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Architecture & engineering highlights */}
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-solid)] transition-transform duration-200 group-hover:scale-125"
                        aria-hidden="true"
                      />
                      <span className="max-w-[72ch]">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack tags */}
                <div className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
