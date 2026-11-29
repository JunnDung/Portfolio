import { useRef, useState, type MouseEvent } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { projects, techStack } from '../../data/projects';
import { TextMaskReveal, FadeIn } from '../animations';
import { Button } from '../ui/Button';
import { HeroProjectTiles } from '../illustrations/HeroProjectTiles';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY } from '../../data/translations';

const DOMAIN_KEYS = ['CV', 'RG', 'ML', 'FS'] as const;

export function Hero() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].hero;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 50, y: 45, normX: 0, normY: 0 });

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });

  // KP3-style smooth scroll recession as the stepped dark Projects curtain glides up over Hero
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 0.94]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, prefersReduced ? 1 : 0.28]);
  const tilesY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -90]);

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y, normX, normY });
  };

  const aiCount = projects.filter((p) => p.category === 'ai' || p.category === 'rag').length;

  return (
    <div ref={wrapperRef} className="relative z-10">
      <section
        data-band-tone="light"
        onMouseMove={handlePointerMove}
        aria-label="Nguyen Viet Dung Introduction"
        className="md:sticky md:top-0 relative min-h-[96svh] flex flex-col justify-between bg-paper text-ink pt-24 pb-10 md:pt-28 md:pb-12 overflow-hidden"
      >
        {/* Subtle Base Architectural Blueprint Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-print-grid opacity-[0.22]"
        />

        {/* Pointer-Illuminated High-Contrast Blueprint Reveal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-print-grid opacity-85 transition-opacity duration-300"
          style={{
            maskImage: `radial-gradient(240px circle at ${pointer.x}% ${pointer.y}%, black 0%, transparent 100%)`,
            WebkitMaskImage: `radial-gradient(240px circle at ${pointer.x}% ${pointer.y}%, black 0%, transparent 100%)`,
          }}
        />

        {/* Rich Editorial Polaroid Project Previews with Scroll Depth Lift */}
        <motion.div
          style={{ y: tilesY, opacity: contentOpacity }}
          className="absolute inset-0 z-10 pointer-events-none"
        >
          <HeroProjectTiles normX={pointer.normX} normY={pointer.normY} />
        </motion.div>

        {/* Main Centered Editorial Core with Scroll Curtain Recession */}
        <motion.div
          style={{ scale: contentScale, y: contentY, opacity: contentOpacity }}
          className="relative z-20 max-w-5xl mx-auto px-5 md:px-8 my-auto text-center flex flex-col items-center will-change-transform"
        >
          {/* Overlapping Domain Tokens with Hover Mono Tooltips */}
          <FadeIn delay={0.04} className="mb-5 md:mb-7">
            <div className="inline-flex items-center">
              {DOMAIN_KEYS.map((abbr, idx) => (
                <div
                  key={abbr}
                  className={`group relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-paper font-mono text-[11px] font-semibold transition-transform duration-200 hover:z-20 hover:-translate-y-1 cursor-default ${
                    idx === 0
                      ? 'bg-brand text-white'
                      : idx % 2 === 1
                        ? 'bg-obsidian text-white'
                        : 'bg-white text-ink border-ink/15'
                  } ${idx > 0 ? '-ml-2.5' : ''}`}
                >
                  {abbr}
                  <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[2px] bg-ink text-white px-2 py-1 font-mono text-[10px] uppercase tracking-tight shadow-lg">
                    {copy.domainTips[abbr]}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Top Kicker */}
          <FadeIn delay={0.08}>
            <p className="font-mono text-[11px] md:text-[12.5px] uppercase tracking-[0.05em] text-inkMuted mb-5 md:mb-6">
              <span className="text-brand font-semibold">●</span> {copy.kicker}
            </p>
          </FadeIn>

          {/* Monumental Display Title (Native Vietnamese Be Vietnam Pro 800 — zero diacritic overlap, crisp 2-line balance) */}
          <h1 className="font-sans font-extrabold uppercase text-ink leading-[1.12] tracking-[-0.04em] text-[clamp(2.35rem,5.2vw,4.85rem)] mb-6 md:mb-8">
            <TextMaskReveal delay={0.1} as="span" className="block">
              {copy.nameLine}
            </TextMaskReveal>
            <TextMaskReveal delay={0.18} as="span" className="block">
              {copy.rolePrefix} <span className="text-brand">{copy.roleAccent}</span>
            </TextMaskReveal>
          </h1>

          {/* Concise Grounded Lead Copy */}
          <FadeIn delay={0.26} className="max-w-2xl mb-8 md:mb-9">
            <p className="text-[15px] md:text-[18px] text-ink/80 font-normal leading-relaxed">
              {copy.lead}
            </p>
          </FadeIn>

          {/* Primary CTA Row */}
          <FadeIn delay={0.32}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button href="#projects" variant="brand" size="lg" icon="arrow">
                {copy.ctaProjects}
              </Button>
              <Button href="#about" variant="dark" size="lg" icon="none">
                {copy.ctaAbout}
              </Button>
              <Button href="#contact" variant="outline" size="lg" icon="external">
                {copy.ctaContact}
              </Button>
            </div>
          </FadeIn>
        </motion.div>

        {/* Bottom Compact Architectural Spec Bar */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-20 max-w-7xl w-full mx-auto px-5 md:px-8 pt-10"
        >
          <div className="border-t border-ink/12 pt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.06em] text-inkMuted">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <span>
                <strong className="text-ink font-semibold">{String(projects.length).padStart(2, '0')}</strong> {copy.statProjects}
              </span>
              <span>
                <strong className="text-brand font-semibold">{String(aiCount).padStart(2, '0')}</strong> {copy.statAi}
              </span>
              <span>
                <strong className="text-ink font-semibold">{String(techStack.languages.length).padStart(2, '0')}</strong> {copy.statLangs}
              </span>
            </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-ink hover:text-brand transition-colors"
            >
              <span>{copy.scrollCue}</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
