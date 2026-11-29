import { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SNAP: [number, number, number, number] = [0.19, 1, 0.22, 1];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#';

/**
 * KP3-inspired mono/editorial text scramble on hover.
 */
interface ScrambleTextProps {
  text: string;
  className?: string;
}

export function ScrambleText({ text, className = '' }: ScrambleTextProps) {
  const prefersReduced = useReducedMotion();
  const [output, setOutput] = useState(text);
  const rafRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (prefersReduced) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    let frame = 0;
    const totalFrames = Math.max(12, text.length * 2);

    const step = () => {
      frame += 1;
      const locked = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < locked) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setOutput(next);
      if (frame < totalFrames) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setOutput(text);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [text, prefersReduced]);

  useEffect(() => {
    setOutput(text);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [text]);

  return (
    <span onMouseEnter={runScramble} className={className}>
      {output}
    </span>
  );
}

/**
 * Subtle 5-column vertical architectural hairline backdrop used inside dark obsidian bands.
 */
export function VerticalRules({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const lineColor = tone === 'dark' ? 'bg-[#F3F3F3]/[0.09]' : 'bg-ink/[0.06]';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex justify-between px-[4.7vw]"
    >
      <span className={`w-px h-full ${lineColor}`} />
      <span className={`w-px h-full ${lineColor}`} />
      <span className={`hidden md:block w-px h-full ${lineColor}`} />
      <span className={`hidden md:block w-px h-full ${lineColor}`} />
      <span className={`w-px h-full ${lineColor}`} />
    </div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-brand origin-left z-[90] pointer-events-none"
    />
  );
}

interface TextMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'span' | 'h1' | 'h2' | 'h3';
}

export function TextMaskReveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
}: TextMaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced = useReducedMotion();

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <div
      ref={ref}
      className={`overflow-clip pt-[0.16em] pb-[0.08em] ${className}`}
    >
      <MotionTag
        initial={prefersReduced ? { opacity: 1 } : { y: '115%', opacity: 0.001 }}
        animate={
          isInView
            ? { y: '0%', opacity: 1 }
            : prefersReduced
              ? { opacity: 1 }
              : { y: '115%', opacity: 0.001 }
        }
        transition={{
          duration: prefersReduced ? 0 : 0.72,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </MotionTag>
    </div>
  );
}

interface KineticMarqueeProps {
  items: string[];
  className?: string;
  tone?: 'dark' | 'light';
}

export function KineticMarquee({
  items,
  className = '',
  tone = 'dark',
}: KineticMarqueeProps) {
  const repeated = [...items, ...items];
  const styles =
    tone === 'dark'
      ? 'border-y border-white/10 bg-obsidian text-inkLightMuted'
      : 'border-y border-line bg-white text-inkMuted';

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden py-3.5 select-none ${styles} ${className}`}
    >
      <div className="marquee-track items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em]">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 shrink-0"
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 bg-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}

interface CountUpProps {
  target: number;
  suffix?: string;
  padZero?: boolean;
}

export function CountUp({ target, suffix = '', padZero = false }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 850;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, prefersReduced]);

  const formatted = padZero && value < 10 ? `0${value}` : String(value);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced = useReducedMotion();

  const offsets = {
    up: { y: 20, x: 0 },
    down: { y: -20, x: 0 },
    left: { y: 0, x: 22 },
    right: { y: 0, x: -22 },
    none: { y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, ...offsets[direction] }}
      animate={
        isInView
          ? { opacity: 1, y: 0, x: 0 }
          : prefersReduced
            ? { opacity: 1 }
            : { opacity: 0, ...offsets[direction] }
      }
      transition={{
        duration: prefersReduced ? 0 : 0.6,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
}
