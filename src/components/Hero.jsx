import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Code2,
  Copy,
  FileDown,
  MapPin,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolio';
import SystemTopology from './SystemTopology';

const ROLE_ROTATION = [
  'Software Engineer & Full-Stack Developer',
  'Java, Spring Boot & React Systems',
  'Post-Quantum Cryptography Researcher',
];

export default function Hero({ copied, onCopyEmail, onPlaceholderAction }) {
  const shouldReduceMotion = useReducedMotion();
  const { profile } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [rolePaused, setRolePaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || rolePaused) return undefined;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_ROTATION.length);
    }, 5200);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, rolePaused]);

  const containerProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 1, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
      };

  const handleLinkClick = (e, url, label) => {
    if (url === '#') {
      e.preventDefault();
      onPlaceholderAction(`${label} placeholder — update URL in src/data/portfolio.js`);
    }
  };

  const nameWords = profile.name.split(' ');

  return (
    <section
      id="hero"
      className="border-b border-[var(--border-subtle)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...containerProps}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{profile.location}</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                /
              </span>
              <span className="text-[var(--ink-primary)]">DTU CS &rsquo;28</span>
            </div>

            <h1 className="flex flex-wrap gap-x-3 text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              {nameWords.map((word, index) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    className="inline-block"
                    initial={shouldReduceMotion ? false : { y: '28%', opacity: 1 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <div
              className="mt-2.5 min-h-[1.75rem] overflow-hidden sm:min-h-[2rem]"
              onMouseEnter={() => setRolePaused(true)}
              onMouseLeave={() => setRolePaused(false)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={ROLE_ROTATION[roleIndex]}
                  initial={shouldReduceMotion ? false : { y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { y: -10, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="text-lg font-medium text-[var(--accent)] sm:text-xl"
                >
                  {ROLE_ROTATION[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              {profile.subheadline}
            </p>

            {/* Quick Stats Strip (Monospace) */}
            <div
              aria-label="Key academic and engineering credentials"
              className="mt-7 grid grid-cols-1 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-xs tabular-nums sm:grid-cols-2 sm:divide-y-0"
            >
              {profile.quickStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={shouldReduceMotion ? false : { y: 6, opacity: 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.1 + idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex items-center justify-between gap-2 px-4 py-2.5 transition-colors hover:bg-[var(--bg-subtle)] ${
                    idx % 2 === 1 ? 'sm:border-l sm:border-[var(--border-subtle)]' : ''
                  } ${idx >= 2 ? 'sm:border-t sm:border-[var(--border-subtle)]' : ''}`}
                >
                  <span className="font-semibold text-[var(--ink-primary)]">{stat.label}</span>
                  <span className="text-[var(--ink-secondary)]">{stat.detail}</span>
                </motion.div>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-[var(--cta-bg)] px-4 py-2.5 text-sm font-medium text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
              >
                <span>View Projects</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
              >
                <span>Read Research</span>
              </a>

              <a
                href={profile.resumeUrl}
                onClick={(e) => handleLinkClick(e, profile.resumeUrl, 'Resume PDF')}
                target={profile.resumeUrl === '#' ? undefined : '_blank'}
                rel={profile.resumeUrl === '#' ? undefined : 'noopener noreferrer'}
                className="group inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
              >
                <FileDown
                  className="h-4 w-4 text-[var(--accent)] transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Profile & Email Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href={profile.links.github}
                onClick={(e) => handleLinkClick(e, profile.links.github, 'GitHub URL')}
                target={profile.links.github === '#' ? undefined : '_blank'}
                rel={profile.links.github === '#' ? undefined : 'noopener noreferrer'}
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.links.linkedin}
                onClick={(e) => handleLinkClick(e, profile.links.linkedin, 'LinkedIn URL')}
                target={profile.links.linkedin === '#' ? undefined : '_blank'}
                rel={profile.links.linkedin === '#' ? undefined : 'noopener noreferrer'}
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={profile.links.codolio}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Codolio DSA and coding profile"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Codolio</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                aria-label={`Copy email address ${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span className="text-[var(--accent)]">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SystemTopology />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
