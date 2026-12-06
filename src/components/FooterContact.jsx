import { useState } from 'react';
import { Check, Code2, Copy, Mail, Phone } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolio';
import profilePhoto from '../assets/DP.jpeg';

export default function FooterContact({ copied, onCopyEmail, onPlaceholderAction }) {
  const [showPhone, setShowPhone] = useState(false);
  const { profile, contact } = portfolioData;

  const handleLinkClick = (e, url, label) => {
    if (url === '#') {
      e.preventDefault();
      onPlaceholderAction(`${label} placeholder — update URL in src/data/portfolio.js`);
    }
  };

  return (
    <footer id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                {contact.heading}
              </h2>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {contact.subcopy}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--cta-bg)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)] sm:text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied: {profile.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{profile.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={profile.links.github}
                  onClick={(e) => handleLinkClick(e, profile.links.github, 'GitHub URL')}
                  target={profile.links.github === '#' ? undefined : '_blank'}
                  rel={profile.links.github === '#' ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.links.linkedin}
                  onClick={(e) => handleLinkClick(e, profile.links.linkedin, 'LinkedIn URL')}
                  target={profile.links.linkedin === '#' ? undefined : '_blank'}
                  rel={profile.links.linkedin === '#' ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={profile.links.codolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Codolio</span>
                </a>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setShowPhone((prev) => !prev)}
                  aria-expanded={showPhone}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{showPhone ? 'Hide phone' : 'Show phone'}</span>
                </button>
                {showPhone && (
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[var(--ink-primary)] tabular-nums hover:border-[var(--accent-border)]"
                  >
                    {profile.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 text-xs text-[var(--ink-secondary)] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 font-mono">
            <img
              src={profilePhoto}
              alt=""
              width={1260}
              height={1104}
              loading="lazy"
              decoding="async"
              className="h-6 w-6 rounded-md border border-[var(--border-subtle)] object-cover object-top"
            />
            <span>
              {profile.name} · {profile.location}
            </span>
          </div>
          <p className="font-mono">Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
