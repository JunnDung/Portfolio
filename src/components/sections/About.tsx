import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { projects, techStack } from '../../data/projects';
import { CountUp, FadeIn } from '../animations';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY } from '../../data/translations';

function HighlightWord({
  children,
  progress,
  range,
}: {
  children: React.ReactNode;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
}) {
  const prefersReduced = useReducedMotion();
  const bgSize = useTransform(
    progress,
    range,
    prefersReduced ? ['100% 100%', '100% 100%'] : ['0% 100%', '100% 100%']
  );
  const textColor = useTransform(
    progress,
    range,
    prefersReduced ? ['#FFFFFF', '#FFFFFF'] : ['#0D0D0D', '#FFFFFF']
  );

  return (
    <motion.span
      style={{
        backgroundImage: 'linear-gradient(#D83320, #D83320)',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'left bottom',
        backgroundSize: bgSize,
        color: textColor,
      }}
      className="px-1.5 py-0.5 inline box-decoration-clone"
    >
      {children}
    </motion.span>
  );
}

export function About() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].about;

  const manifestoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 82%', 'end 45%'],
  });

  const aiAndRagCount = projects.filter(
    (p) => p.category === 'ai' || p.category === 'rag'
  ).length;
  const totalTools = Object.values(techStack).reduce((s, list) => s + list.length, 0);

  const metricValues = [
    <CountUp key="p" target={projects.length} padZero />,
    <CountUp key="a" target={aiAndRagCount} padZero />,
    <CountUp key="t" target={totalTools} suffix="+" />,
    '2023',
  ];

  return (
    <section
      id="about"
      data-band-tone="light"
      className="relative z-30 bg-paper text-ink py-24 md:py-36 shadow-[0_-24px_56px_-24px_rgba(0,0,0,0.45)]"
    >
      <div className="max-w-[1300px] mx-auto px-5 md:px-10">
        <p className="font-mono text-xs md:text-[14px] uppercase tracking-[-0.02em] text-brand font-medium mb-8">
          {copy.eyebrow}
        </p>

        {/* Scroll-Highlighted Editorial Manifesto */}
        <div ref={manifestoRef} className="max-w-5xl mb-16 md:mb-24">
          <h2 className="font-sans font-semibold tracking-[-0.035em] text-[clamp(1.65rem,3.6vw,3.15rem)] leading-[1.36] text-ink">
            {copy.manifestoLead}
            <HighlightWord progress={scrollYProgress} range={[0.05, 0.34]}>
              {copy.hl1}
            </HighlightWord>
            {copy.manifestoMid1}
            <HighlightWord progress={scrollYProgress} range={[0.3, 0.6]}>
              {copy.hl2}
            </HighlightWord>
            {copy.manifestoMid2}
            <HighlightWord progress={scrollYProgress} range={[0.56, 0.88]}>
              {copy.hl3}
            </HighlightWord>
            {copy.manifestoEnd}
          </h2>
        </div>

        {/* Supporting Grounded Narrative Columns */}
        <FadeIn className="grid md:grid-cols-2 gap-8 md:gap-12 border-t border-ink/12 pt-10 mb-16 md:mb-20">
          <p className="text-base md:text-[17px] text-ink/80 leading-[1.75]">
            {copy.p1Before}
            <strong className="font-semibold text-ink">{copy.p1Role}</strong>
            {copy.p1Mid}
            <strong className="font-semibold text-ink">{copy.p1School}</strong>
            {copy.p1After}
          </p>
          <p className="text-base md:text-[17px] text-ink/80 leading-[1.75]">
            {copy.p2Before}
            <strong className="font-semibold text-ink">{copy.p2Stack}</strong>
            {copy.p2After}
          </p>
        </FadeIn>

        {/* Elevated White Metric Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {copy.metrics.map((card, idx) => (
            <FadeIn key={card.label} delay={idx * 0.06} className="h-full">
              <div className="kp-invert-card group h-full p-6 flex flex-col justify-between min-h-[220px]">
                <p className="font-mono text-xs uppercase tracking-[-0.02em] font-medium">
                  {card.label}
                </p>
                <div className="font-display font-extrabold text-[72px] md:text-[82px] leading-[0.9] text-brand group-hover:text-white transition-colors my-4">
                  {metricValues[idx]}
                </div>
                <p className="text-[13px] leading-snug text-inkMuted group-hover:text-white/90 transition-colors">
                  {card.note}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
