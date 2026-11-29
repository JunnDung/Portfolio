import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ScrambleText, EASE_EDITORIAL } from '../animations';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY } from '../../data/translations';
import { useSmoothScroll } from '../scroll/SmoothScrollProvider';

export const NAV_KEYS = [
  { id: 'projects', key: 'P' },
  { id: 'about', key: 'A' },
  { id: 'tech', key: 'T' },
  { id: 'experience', key: 'E' },
  { id: 'contact', key: 'C' },
] as const;

function MiniFlag({ lang }: { lang: 'en' | 'vi' }) {
  if (lang === 'vi') {
    return (
      <svg viewBox="0 0 24 16" className="w-[15px] h-[10px] rounded-[1px] shrink-0" aria-hidden="true">
        <rect width="24" height="16" fill="#DA251D" />
        <polygon
          points="12,3 13.4,7.2 17.8,7.2 14.2,9.8 15.6,14 12,11.4 8.4,14 9.8,9.8 6.2,7.2 10.6,7.2"
          fill="#FFCD00"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="w-[15px] h-[10px] rounded-[1px] shrink-0" aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="2.6" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="4.4" />
      <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="2.4" />
    </svg>
  );
}

export function Header() {
  const { lang, toggleLang } = useLanguage();
  const { scrollTo } = useSmoothScroll();
  const copy = UI_COPY[lang].nav;

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [tone, setTone] = useState<'light' | 'dark'>('light');

  const navItems = NAV_KEYS.map((item) => ({
    ...item,
    label: copy[item.id],
  }));

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    const handleHotkey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = event.key.toUpperCase();
      const matched = NAV_KEYS.find((item) => item.key === key);
      if (matched) {
        const el = document.getElementById(matched.id);
        if (el) {
          scrollTo(el, {
            offset: matched.id === 'projects' || matched.id === 'experience' ? 0 : -48,
            duration: 1.05,
          });
          setMenuOpen(false);
        }
      }
    };

    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('keydown', handleHotkey);
    desktop.addEventListener('change', closeOnDesktop);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('keydown', handleHotkey);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [scrollTo]);

  useEffect(() => {
    const updateHeaderState = () => {
      const probeY = 36;
      const bands = Array.from(document.querySelectorAll<HTMLElement>('[data-band-tone]'));
      for (const band of bands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const bandTone = band.dataset.bandTone === 'dark' ? 'dark' : 'light';
          setTone(bandTone);
          break;
        }
      }

      const activeProbeY = window.innerHeight * 0.35;
      let current = '';
      for (const item of NAV_KEYS) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= activeProbeY && rect.bottom > activeProbeY) {
          current = item.id;
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState, { passive: true });
    updateHeaderState();
    return () => {
      window.removeEventListener('scroll', updateHeaderState);
      window.removeEventListener('resize', updateHeaderState);
    };
  }, []);

  const chipBase =
    tone === 'dark'
      ? 'bg-[#141416]/85 border border-white/15 text-[#F3F3F3] hover:bg-brand hover:border-brand hover:text-white'
      : 'bg-paper/85 border border-ink/12 text-ink hover:bg-brand hover:border-brand hover:text-white';

  const chipActive =
    tone === 'dark'
      ? 'bg-white border border-white text-ink font-semibold'
      : 'bg-ink border border-ink text-white font-semibold';

  return (
    <header
      data-tone={tone}
      className="fixed top-0 left-0 right-0 z-[70] h-[49px] pointer-events-none"
    >
      <div className="max-w-[1728px] mx-auto px-3 py-2.5 flex items-center justify-between gap-[3px]">
        {/* Left: Monogram Chip + Desktop Hotkey Chips */}
        <div className="flex items-center gap-[2px] pointer-events-auto">
          <a
            href="#"
            onClick={() => setActiveSection('')}
            aria-label="Nguyen Viet Dung — Home"
            className={`inline-flex items-center justify-center rounded-[2px] px-2.5 py-[5px] backdrop-blur-md font-display text-[17px] leading-none font-extrabold tracking-[0.02em] uppercase transition-colors ${chipBase}`}
          >
            NVD<span className="text-brand ml-0.5">.</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-[2px]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-keyshortcuts={item.key}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center rounded-[2px] px-2.5 py-[7px] backdrop-blur-md font-mono text-[11.5px] leading-none uppercase tracking-[-0.02em] whitespace-nowrap transition-colors ${
                    isActive ? chipActive : chipBase
                  }`}
                >
                  <span className="hidden xl:inline opacity-65 tracking-[-0.08em] mr-1">
                    [{item.key}]
                  </span>
                  <ScrambleText text={item.label} />
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: GitHub + Hire/Intern CTA + EN/VI Language Toggle + Mobile Menu */}
        <div className="flex items-center gap-[2px] pointer-events-auto">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-1 rounded-[2px] px-2.5 py-[7px] backdrop-blur-md font-mono text-[11.5px] leading-none uppercase tracking-[-0.02em] transition-colors ${chipBase}`}
          >
            <ScrambleText text="GitHub" />
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="kp-shine inline-flex items-center gap-1.5 rounded-[2px] bg-brand text-white hover:bg-brandDeep px-3 py-[7px] font-mono text-[11.5px] leading-none uppercase tracking-[-0.02em] font-medium"
          >
            <ScrambleText text={copy.hire} />
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>

          {/* EN / VI Language Switcher Chip */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={copy.switchLangAria}
            title={copy.switchLangAria}
            className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-[7px] backdrop-blur-md font-mono text-[11.5px] leading-none uppercase tracking-[-0.02em] transition-colors ${chipBase}`}
          >
            <MiniFlag lang={lang} />
            <span className={lang === 'en' ? 'font-bold' : 'opacity-50'}>EN</span>
            <span className="opacity-35">/</span>
            <span className={lang === 'vi' ? 'font-bold' : 'opacity-50'}>VI</span>
          </button>

          <button
            type="button"
            aria-label={menuOpen ? copy.closeNavAria : copy.openNavAria}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center rounded-[2px] px-2.5 py-[7px] backdrop-blur-md font-mono text-[11.5px] leading-none uppercase tracking-[-0.02em] transition-colors ${
              menuOpen ? chipActive : chipBase
            }`}
          >
            {menuOpen ? copy.close : copy.menu}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="md:hidden pointer-events-auto mx-3 mt-1 rounded-[4px] border border-ink/15 bg-white text-ink shadow-2xl overflow-hidden"
          >
            <div className="divide-y divide-line">
              {navItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 hover:bg-brand hover:text-white transition-colors"
                >
                  <span className="font-sans font-semibold text-base">{item.label}</span>
                  <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                </a>
              ))}
            </div>
            <div className="px-4 py-3 bg-paper flex items-center justify-between font-mono text-[11px] text-inkMuted">
              <span className="truncate mr-3">{profile.email}</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-semibold shrink-0"
              >
                GITHUB ↗
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
