import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { VerticalRules, TextMaskReveal, FadeIn } from '../animations';
import { Button } from '../ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY } from '../../data/translations';

interface JourneyEntry {
  kind: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
}

export function Experience() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].experience;

  const railRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 80%', 'end 60%'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [prefersReduced ? 1 : 0, 1]);

  const entries: JourneyEntry[] = [
    {
      kind: copy.educationKind,
      period: copy.educationPeriod,
      title: copy.educationSchool,
      subtitle: copy.educationDegree,
      description: copy.educationDesc,
    },
    ...copy.items,
  ];

  return (
    <section
      id="experience"
      data-band-tone="dark"
      className="step-top-dark relative z-40 bg-obsidian text-inkLight pt-24 pb-24 md:pt-32 md:pb-32 overflow-x-clip"
    >
      <VerticalRules tone="dark" />

      <div className="relative z-10 max-w-[1300px] mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-14 md:mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs md:text-[14px] uppercase tracking-[-0.02em] text-inkLight/80 mb-4">
              {copy.eyebrow}
            </p>
            <TextMaskReveal
              as="h2"
              className="font-sans text-3xl sm:text-5xl md:text-[52px] font-extrabold uppercase tracking-[-0.015em] leading-[1.32] text-white"
            >
              {copy.heading}
            </TextMaskReveal>
          </div>
          <FadeIn delay={0.08} className="lg:col-span-5">
            <p className="text-sm md:text-base text-inkLightMuted leading-relaxed">
              {copy.subtitle}
            </p>
          </FadeIn>
        </div>

        {/* Scroll-Driven Vermilion Progress Ledger */}
        <div ref={railRef} className="relative pl-6 md:pl-10 mb-20">
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-white/15"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-brand origin-top"
          />

          <div className="divide-y divide-white/12">
            {entries.map((entry, idx) => (
              <FadeIn key={entry.title} delay={idx * 0.07}>
                <div className="relative py-8 first:pt-2 last:pb-2 grid lg:grid-cols-12 gap-4 lg:gap-8">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] md:-left-[45px] ${
                      idx === 0 ? 'top-4' : 'top-10'
                    } w-2.5 h-2.5 border ${
                      idx === 0
                        ? 'bg-brand border-brand'
                        : 'bg-obsidian border-brand'
                    }`}
                  />

                  <div className="lg:col-span-4 space-y-1">
                    <div className="font-mono text-xs uppercase tracking-[0.04em] text-brandSoft">
                      0{idx + 1} // {entry.kind}
                    </div>
                    <div className="font-display text-3xl font-bold uppercase text-white">
                      {entry.period}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-sans text-xl md:text-2xl font-bold tracking-[-0.02em] text-white mb-1">
                      {entry.title}
                    </h3>
                    <p className="font-mono text-xs uppercase text-inkLightMuted mb-3">
                      {entry.subtitle}
                    </p>
                    <p className="text-sm md:text-base text-inkLight/80 leading-relaxed max-w-2xl">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Crisp Pure White Internship Panel */}
        <FadeIn delay={0.12}>
          <div className="bg-white text-ink p-8 sm:p-10 md:p-14 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-8 md:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.04em] text-brand font-semibold">
                  {copy.internshipEyebrow}
                </p>
                <h3 className="font-sans text-2xl sm:text-3xl md:text-[36px] font-extrabold uppercase tracking-[-0.015em] leading-[1.34] text-ink">
                  {copy.internshipTitle}
                </h3>
                <p className="text-sm md:text-base text-inkMuted leading-relaxed max-w-xl">
                  {copy.internshipBody}
                </p>
                <div className="pt-2">
                  <Button href="#contact" variant="brand" size="lg" icon="arrow">
                    {copy.internshipCta}
                  </Button>
                </div>
              </div>

              <ul className="lg:col-span-5 space-y-4">
                {copy.internshipGoals.map((goal) => (
                  <li key={goal} className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center shrink-0"
                    >
                      <Check className="w-4 h-4 stroke-[2.75]" />
                    </span>
                    <span className="text-sm md:text-[15px] font-medium text-ink leading-snug">
                      {goal}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
