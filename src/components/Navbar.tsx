import React, { useState, useEffect } from 'react';
import { Command, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CommandPalette } from './CommandPalette';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const SECTION_LABELS: Record<string, string> = {
  home: 'Home',
  about: 'About',
  projects: 'Projects',
  'n8n-templates': 'Templates',
  skills: 'Skills',
  timeline: 'Learning',
  contact: 'Contact',
};

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  onOpenResume,
}) => {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [islandHovered, setIslandHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['home', 'about', 'projects', 'n8n-templates', 'skills', 'timeline', 'contact'];
      const scrollPosition = window.scrollY + 140;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenRex = () => {
    window.dispatchEvent(new CustomEvent('open-rex-chat'));
  };

  const activeLabel = SECTION_LABELS[activeSection] || 'Home';
  const islandCompact = scrolled && !islandHovered;

  return (
    <>
      <header className="sticky top-3 sm:top-4 z-40 px-3 sm:px-6 pointer-events-none">
        {/* Dynamic Island Container */}
        <motion.div
          onMouseEnter={() => setIslandHovered(true)}
          onMouseLeave={() => setIslandHovered(false)}
          animate={{
            scale: islandHovered ? 1.015 : 1,
          }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className={`pointer-events-auto mx-auto rounded-full transition-[max-width,padding,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border backdrop-blur-xl ${
            islandCompact ? 'max-w-[340px]' : 'max-w-[390px]'
          } ${
            isDark
              ? 'bg-[#131619]/92 border-[#2C3138] shadow-[0_14px_38px_-12px_rgba(0,0,0,0.72),0_0_0_1px_rgba(255,255,255,0.03)]'
              : 'bg-white/88 border-[var(--border-strong)] shadow-[0_12px_32px_-12px_rgba(23,23,23,0.16),0_2px_8px_-2px_rgba(23,23,23,0.06)]'
          }`}
        >
          {/* Main Dynamic Island Pill Bar */}
          <div
            className={`flex items-center justify-between gap-3 transition-[height,padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              islandCompact ? 'h-12 px-2.5 sm:px-3' : 'h-14 px-3 sm:px-3.5'
            }`}
          >
            {/* Left: Bespoke Monogram Logo + Live Morphing Section Indicator */}
            <div className="flex items-center gap-2.5 min-w-0">
              <a
                href="#home"
                className="min-h-[38px] pl-0.5 pr-1 inline-flex items-center text-base whitespace-nowrap shrink-0"
                aria-label="Rakesh Kumar Mondal — Home"
              >
                <BrandLogo size={islandCompact ? 'sm' : 'md'} />
              </a>

              <div className="h-3.5 w-px bg-[var(--border)] shrink-0" aria-hidden="true" />

              <div className="overflow-hidden min-w-[58px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeLabel}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="block font-mono text-[11px] font-medium text-[var(--text-secondary)] whitespace-nowrap"
                  >
                    {activeLabel}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Minimalistic Command Button + Theme Toggle */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={commandPaletteOpen}
                title="Command Menu (⌘K)"
                aria-label="Open navigation command menu"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-canvas)]/90 text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] active:scale-[0.96] transition-all duration-150 cursor-pointer shrink-0"
              >
                <Command className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-canvas)]/90 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] active:scale-[0.96] transition-all duration-150 cursor-pointer shrink-0"
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenRex={handleOpenRex}
        onOpenResume={onOpenResume}
        onToggleTheme={onToggleTheme}
        isDark={isDark}
        activeSection={activeSection}
      />
    </>
  );
};
