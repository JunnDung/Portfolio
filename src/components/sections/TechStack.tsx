import { ArrowUpRight } from 'lucide-react';
import { techStack, learningHighlights } from '../../data/projects';
import { TextMaskReveal, FadeIn } from '../animations';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY } from '../../data/translations';

const ORDERED_CATEGORIES: Array<keyof typeof techStack> = [
  'ai',
  'llm',
  'languages',
  'backend',
  'frontend',
  'tools',
];

export function TechStack() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].tech;

  return (
    <section
      id="tech"
      data-band-tone="light"
      className="relative z-30 bg-white text-ink py-24 md:py-32 border-t border-line"
    >
      <div className="max-w-[1300px] mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs md:text-[14px] uppercase tracking-[-0.02em] text-brand font-medium mb-4">
              {copy.eyebrow}
            </p>
            <TextMaskReveal
              as="h2"
              className="font-sans text-3xl sm:text-5xl md:text-[52px] font-extrabold uppercase tracking-[-0.015em] leading-[1.32] text-ink"
            >
              {copy.heading}
            </TextMaskReveal>
          </div>
          <FadeIn delay={0.08} className="lg:col-span-5">
            <p className="text-sm md:text-base text-inkMuted leading-relaxed">
              {copy.subtitle}
            </p>
          </FadeIn>
        </div>

        {/* Crisp 2x3 Hairline Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-line mb-16">
          {ORDERED_CATEGORIES.map((category, idx) => {
            const meta = copy.categories[category];
            const items = techStack[category];

            return (
              <FadeIn
                key={category}
                delay={idx * 0.04}
                className="group border-r border-b border-line p-6 md:p-7 bg-white hover:bg-paper transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase mb-4">
                    <span className="text-brand font-semibold">0{idx + 1}</span>
                    <span className="text-inkMuted">
                      {items.length} {copy.toolsUnit}
                    </span>
                  </div>
                  <h3 className="font-sans text-lg font-bold tracking-[-0.02em] text-ink mb-1">
                    {meta.label}
                  </h3>
                  <p className="text-xs text-inkMuted mb-6">{meta.scope}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {items.map((tech) => (
                    <span
                      key={tech.name}
                      className="px-2.5 py-1 bg-paper group-hover:bg-white border border-line font-mono text-[11px] text-ink transition-colors"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Repository Evidence Cards */}
        <div>
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-line">
            <h3 className="font-sans text-2xl md:text-3xl font-extrabold uppercase tracking-[-0.015em] leading-[1.3] text-ink">
              {copy.evidenceTitle}
            </h3>
            <span className="font-mono text-xs uppercase text-inkMuted hidden sm:inline">
              {copy.evidenceTag}
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {learningHighlights.map((item, idx) => {
              const localized = copy.highlights[idx];
              return (
                <FadeIn key={item.title} delay={idx * 0.07} className="h-full">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kp-invert-card group h-full flex flex-col p-6 border border-line"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase mb-4">
                      <span className="text-brand group-hover:text-white font-semibold transition-colors">
                        {copy.evidencePrefix} 0{idx + 1}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-brand group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h4 className="font-sans text-lg font-bold tracking-[-0.02em] mb-2.5">
                      {localized?.title ?? item.title}
                    </h4>
                    <p className="text-sm text-inkMuted group-hover:text-white/90 leading-relaxed mb-6 transition-colors">
                      {localized?.description ?? item.description}
                    </p>
                    <span className="mt-auto font-mono text-[11px] uppercase tracking-[0.04em] font-semibold text-brand group-hover:text-white transition-colors">
                      {copy.evidenceLink}
                    </span>
                  </a>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
