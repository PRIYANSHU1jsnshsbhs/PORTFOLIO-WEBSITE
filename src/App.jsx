import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolio';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ResearchSection from './components/ResearchSection';
import AchievementsSection from './components/AchievementsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import FooterContact from './components/FooterContact';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [copied, setCopied] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!statusNotice) return undefined;
    const timer = window.setTimeout(() => setStatusNotice(''), 3400);
    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopied(true);
      setStatusNotice(`Copied ${portfolioData.profile.email} to clipboard`);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusNotice(`Email: ${portfolioData.profile.email}`);
    }
  };

  const handlePlaceholderAction = (message) => {
    setStatusNotice(message);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--cta-bg)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-[var(--cta-ink)]"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onPlaceholderAction={handlePlaceholderAction}
        />

        <main id="main-content">
          <Hero
            copied={copied}
            onCopyEmail={handleCopyEmail}
            onPlaceholderAction={handlePlaceholderAction}
          />
          <ProjectsSection onPlaceholderAction={handlePlaceholderAction} />
          <ResearchSection onPlaceholderAction={handlePlaceholderAction} />
          <AchievementsSection />
          <SkillsSection />
          <EducationSection />
        </main>

        <FooterContact
          copied={copied}
          onCopyEmail={handleCopyEmail}
          onPlaceholderAction={handlePlaceholderAction}
        />

        {statusNotice && (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-4 bottom-4 z-50 max-w-sm rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs text-[var(--ink-primary)]"
          >
            {statusNotice}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
