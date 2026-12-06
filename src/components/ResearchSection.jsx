import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ShieldAlert } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function ResearchSection({ onPlaceholderAction }) {
  const shouldReduceMotion = useReducedMotion();
  const [schematicActive, setSchematicActive] = useState(false);
  const { research } = portfolioData;

  const handlePaperClick = (e) => {
    if (research.paperUrl === '#') {
      e.preventDefault();
      onPlaceholderAction('Paper URL placeholder — add proceedings or preprint link in src/data/portfolio.js');
    }
  };

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2
            id="research-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          >
            Research &amp; Publications
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-secondary)] sm:text-base">
            Applied cryptography and distributed consensus research for post-quantum{'\u00A0'}resilience.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Publication spotlight content */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 font-medium text-[var(--accent)]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{research.role}</span>
                </span>
                {research.venues.map((venue) => (
                  <span
                    key={venue}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[var(--ink-primary)]"
                  >
                    {venue}
                  </span>
                ))}
              </div>

              <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                &ldquo;{research.paperTitle}&rdquo;
              </h3>

              <p className="mt-3 font-mono text-xs text-[var(--accent)]">{research.status}</p>

              <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {research.abstractNote}
              </p>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
                  Research Interests
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {research.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--ink-primary)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={research.paperUrl}
                  onClick={handlePaperClick}
                  target={research.paperUrl === '#' ? undefined : '_blank'}
                  rel={research.paperUrl === '#' ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                >
                  <span>Read Paper / Citation</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Geometric BFT Quorum Migration Diagram */}
            <div
              onMouseEnter={() => setSchematicActive(true)}
              onMouseLeave={() => setSchematicActive(false)}
              className="flex flex-col justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l"
            >
              <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-secondary)]">
                <span>PROTOCOL SCHEMATIC</span>
                <span className="text-[var(--accent)]">W-BFT QUORUM</span>
              </div>

              <svg
                viewBox="0 0 360 230"
                role="img"
                aria-label="Diagram showing quorum-aware validator migration from classical signatures to post-quantum signatures in a weighted BFT blockchain"
                className="my-6 h-auto w-full"
              >
                <defs>
                  <pattern
                    id="pqc-grid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="var(--grid-line)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="360" height="230" rx="8" fill="url(#pqc-grid)" />
                {/* Classical Phase Box */}
                <rect
                  x="12"
                  y="24"
                  width="96"
                  height="112"
                  rx="8"
                  fill="var(--bg-surface)"
                  stroke="var(--border-strong)"
                  strokeWidth="1"
                />
                <text
                  x="60"
                  y="46"
                  textAnchor="middle"
                  fill="var(--ink-secondary)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  PRE-PQC
                </text>
                <circle cx="38" cy="76" r="10" fill="var(--bg-canvas)" stroke="var(--border-strong)" />
                <circle cx="82" cy="76" r="10" fill="var(--bg-canvas)" stroke="var(--border-strong)" />
                <circle cx="60" cy="112" r="12" fill="var(--bg-canvas)" stroke="var(--border-strong)" />
                <text
                  x="60"
                  y="157"
                  textAnchor="middle"
                  fill="var(--ink-secondary)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  ECDSA Quorum
                </text>

                {/* Migration Arrow */}
                <line
                  x1="112"
                  y1="80"
                  x2="132"
                  y2="80"
                  stroke="var(--accent-solid)"
                  strokeWidth="1.5"
                />
                {!shouldReduceMotion && schematicActive && (
                  <motion.circle
                    cy="80"
                    r="2.5"
                    fill="var(--accent)"
                    initial={{ cx: 112, opacity: 0.9 }}
                    animate={{ cx: 134, opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <polygon points="132,76 140,80 132,84" fill="var(--accent-solid)" />

                {/* Quorum-Aware Migration Gate */}
                <rect
                  x="144"
                  y="14"
                  width="92"
                  height="132"
                  rx="8"
                  fill="var(--bg-surface)"
                  stroke="var(--accent-solid)"
                  strokeWidth="1.2"
                />
                <text
                  x="190"
                  y="36"
                  textAnchor="middle"
                  fill="var(--accent)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  MIGRATION
                </text>
                <rect
                  x="151"
                  y="48"
                  width="78"
                  height="24"
                  rx="4"
                  fill="var(--bg-canvas)"
                  stroke="var(--border-subtle)"
                />
                <text
                  x="190"
                  y="64"
                  textAnchor="middle"
                  fill="var(--ink-primary)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  Weight ≥ 2f+1
                </text>
                <rect
                  x="151"
                  y="82"
                  width="78"
                  height="24"
                  rx="4"
                  fill="var(--bg-canvas)"
                  stroke="var(--border-subtle)"
                />
                <text
                  x="190"
                  y="98"
                  textAnchor="middle"
                  fill="var(--ink-primary)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  Dual-Verify
                </text>
                <text
                  x="190"
                  y="130"
                  textAnchor="middle"
                  fill="var(--ink-secondary)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  Safety Kept
                </text>

                {/* Post-Quantum Arrow */}
                <line
                  x1="240"
                  y1="80"
                  x2="260"
                  y2="80"
                  stroke="var(--accent-solid)"
                  strokeWidth="1.5"
                />
                {!shouldReduceMotion && schematicActive && (
                  <motion.circle
                    cy="80"
                    r="2.5"
                    fill="var(--accent)"
                    initial={{ cx: 240, opacity: 0.9 }}
                    animate={{ cx: 262, opacity: 0 }}
                    transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <polygon points="260,76 268,80 260,84" fill="var(--accent-solid)" />

                {/* Post-Quantum Finality Box */}
                <rect
                  x="272"
                  y="24"
                  width="76"
                  height="112"
                  rx="8"
                  fill="var(--bg-surface)"
                  stroke="var(--accent-border)"
                  strokeWidth="1"
                />
                <text
                  x="310"
                  y="46"
                  textAnchor="middle"
                  fill="var(--accent)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  PQC
                </text>
                <circle cx="294" cy="76" r="10" fill="var(--accent-tint)" stroke="var(--accent-solid)" />
                <circle cx="326" cy="76" r="10" fill="var(--accent-tint)" stroke="var(--accent-solid)" />
                <circle cx="310" cy="110" r="12" fill="var(--accent-tint)" stroke="var(--accent-solid)" />
                <text
                  x="310"
                  y="157"
                  textAnchor="middle"
                  fill="var(--ink-secondary)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  Quantum-Safe
                </text>

                {/* Bottom invariant line */}
                <line
                  x1="12"
                  y1="184"
                  x2="348"
                  y2="184"
                  stroke="var(--border-subtle)"
                  strokeWidth="1"
                />
                <text
                  x="180"
                  y="206"
                  textAnchor="middle"
                  fill="var(--ink-secondary)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  INVARIANT: QUORUM INTERSECTION ACROSS EPOCHS
                </text>
              </svg>

              <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>Double-accepted: PQC4B Workshop &amp; SSR Main Track (2026)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
