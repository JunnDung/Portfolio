import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  useInView,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  Github,
  ExternalLink,
  LockKeyhole,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  X,
} from 'lucide-react';
import { projects, type Project } from '../../data/projects';
import {
  VerticalRules,
  FadeIn,
  EASE_EDITORIAL,
} from '../animations';
import {
  ProjectStickmanDemo,
  PROJECT_STORY_STEPS,
} from '../illustrations/ProjectStickmanDemos';
import { useLanguage } from '../../context/LanguageContext';
import { PROJECT_TRANSLATIONS, UI_COPY } from '../../data/translations';
import { useSmoothScroll } from '../scroll/SmoothScrollProvider';

type FilterKey = 'all' | 'cv-ai' | 'rag' | 'software';

const FILTER_KEYS: FilterKey[] = ['all', 'cv-ai', 'rag', 'software'];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  if (filter === 'cv-ai') return project.category === 'ai';
  if (filter === 'rag') return project.category === 'rag';
  return ['web', 'mobile', 'backend', 'coursework'].includes(project.category);
}

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export function Projects() {
  const { lang } = useLanguage();
  const { scrollTo, stop: stopLenis, start: startLenis } = useSmoothScroll();
  const copy = UI_COPY[lang].projects;
  const projectMap = PROJECT_TRANSLATIONS[lang];

  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [expandedArchiveId, setExpandedArchiveId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [offsetIndex, setOffsetIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [roomForSticky, setRoomForSticky] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [tooTightAt, setTooTightAt] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const lastStepRef = useRef(0);
  const prefersReduced = useReducedMotion();

  const featuredProjects = useMemo(() => projects.filter(
    (p) => p.featured && matchesFilter(p, activeFilter)
  ), [activeFilter]);
  const otherProjects = projects.filter(
    (p) => !p.featured && matchesFilter(p, activeFilter)
  );

  useEffect(() => {
    const updateMetrics = () => {
      const stage = stageRef.current;
      if (stage) {
        setStageWidth(stage.clientWidth);
      }
      setVisibleCount(getVisibleCount(window.innerWidth));
      // Short viewports show a normal vertical list rather than clipping a pinned card.
      setViewportHeight(window.innerHeight);
      setRoomForSticky(window.innerHeight >= (window.innerWidth < 640 ? 740 : 700));
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', updateMetrics);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateMetrics);
    };
  }, [featuredProjects.length]);

  const gap = visibleCount === 1 ? 12 : 16;
  // The selected demo and the left edge are different. Even with three posters
  // visible there are six selection stops, including the last two posters.
  const maxOffset = Math.max(0, featuredProjects.length - 1);
  const clampedOffset = Math.min(offsetIndex, maxOffset);
  const fitKey = [stageWidth, viewportHeight, activeFilter, lang].join(':');
  const stacked = !roomForSticky || tooTightAt === fitKey;
  const sticky = !stacked && maxOffset > 0;
  const railOffset = Math.min(clampedOffset, Math.max(0, featuredProjects.length - visibleCount));
  const cardWidth = stageWidth > 0
    ? (stageWidth - gap * (visibleCount - 1)) / visibleCount : 0;
  const translateX = cardWidth > 0 ? -railOffset * (cardWidth + gap) : 0;

  // Font size, translation and filter can change the minimum readable height.
  // If even one footer cannot fit, use ordinary page flow for this layout.
  useEffect(() => {
    const stage = stageRef.current;
    if (!sticky || !stage || stageWidth < 1) return;
    let frame = 0;
    const measure = () => {
      const truncated = [...stage.querySelectorAll('article')].some(card => {
        const footer = card.firstElementChild?.lastElementChild;
        return footer && footer.getBoundingClientRect().bottom > card.getBoundingClientRect().bottom + 1;
      });
      if (truncated) setTooTightAt(fitKey);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    const observer = new ResizeObserver(schedule);
    observer.observe(stage);
    stage.querySelectorAll('article > div > div:last-child').forEach(el => observer.observe(el));
    schedule();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [fitKey, sticky, stageWidth]);

  const select = useCallback((index: number) => {
    const next = Math.max(0, Math.min(maxOffset, index));
    lastStepRef.current = next;
    setOffsetIndex(next);
  }, [maxOffset]);

  useEffect(() => {
    if (modalProject) {
      stopLenis();
      return () => startLenis();
    }
  }, [modalProject, stopLenis, startLenis]);

  const goToStep = useCallback((index: number) => {
    const next = Math.max(0, Math.min(maxOffset, index));
    const track = trackRef.current;
    if (!track) return;
    select(next);
    const top = track.getBoundingClientRect().top + window.scrollY;
    // Move the page coordinate immediately; animate only the short lateral step.
    // This also resets Lenis's pending wheel target when using keys or controls.
    if (sticky) {
      const span = track.offsetHeight - (track.firstElementChild as HTMLElement).offsetHeight;
      scrollTo(top + next * span / maxOffset, { immediate: true });
    } else if (stacked && next > 0) {
      const card = stageRef.current?.querySelectorAll('article')[next];
      if (card) scrollTo(card.getBoundingClientRect().top + window.scrollY - 64, { immediate: true });
    } else if (stacked) scrollTo(top, { immediate: true });
  }, [sticky, stacked, maxOffset, scrollTo, select]);
  const stepDeck = useCallback((dir: -1 | 1) => goToStep(lastStepRef.current + dir), [goToStep]);
  const canStepPrev = clampedOffset > 0;
  const canStepNext = clampedOffset < maxOffset;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || maxOffset === 0 || modalProject) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      if (stacked) {
        const line = Math.min(window.innerHeight * 0.35, 190);
        let current = 0;
        stageRef.current?.querySelectorAll('article').forEach((card, i) => {
          if (card.getBoundingClientRect().top <= line) current = i;
        });
        if (current !== lastStepRef.current) select(current);
      } else if (sticky) {
        const span = track.offsetHeight - (track.firstElementChild as HTMLElement).offsetHeight;
        const next = Math.round(Math.min(1, Math.max(0, -rect.top / Math.max(1, span))) * maxOffset);
        if (next !== lastStepRef.current) select(next);
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [stacked, sticky, select, maxOffset, modalProject]);

  useEffect(() => {
    if (!sticky || modalProject) return;
    let previous = -Infinity, previousDir = 0, lastDistance = 0, lastAdvance = -Infinity;
    let total = 0, spent = false;
    const wheel = (event: WheelEvent) => {
      // Never consume pinch-zoom, horizontal panning or nested dialog scrolling.
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
        !event.cancelable || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const track = trackRef.current;
      if (!track) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
      const dir = Math.sign(delta), now = performance.now();
      const distance = Math.abs(delta), gap = now - previous;
      // Slow frames can space out momentum events. A decaying tail remains one
      // gesture, but a fresh push or sustained wheel notches can keep advancing.
      const tail = spent && distance < lastDistance && gap < 380;
      const renewed = spent && now - lastAdvance > 380 && distance >= 40 && distance >= lastDistance;
      if ((gap > 170 && !tail) || renewed || dir !== previousDir) { total = 0; spent = false; }
      previous = now; previousDir = dir; lastDistance = distance;
      const top = track.getBoundingClientRect().top;
      const span = track.offsetHeight - (track.firstElementChild as HTMLElement).offsetHeight;
      const above = top > 2, below = top < -span - 2;
      const entering = (above && dir > 0 && top <= delta) || (below && dir < 0 && -span - top <= -delta);
      if ((above || below) && !entering) return;
      const index = lastStepRef.current;
      // Release the next fresh gesture at either boundary; momentum from the
      // gesture that selected the final/first project must not race past it.
      if (!entering && !spent && ((dir < 0 && index === 0) || (dir > 0 && index === maxOffset))) return;
      event.preventDefault();
      // Lenis listens on window in the bubble phase. It must not replay our input.
      event.stopImmediatePropagation();
      if (spent) return;
      total += Math.abs(delta);
      if (!entering && total < 30) return;
      spent = true; lastAdvance = now;
      goToStep(entering ? (above ? 0 : maxOffset) : index + dir);
    };
    window.addEventListener('wheel', wheel, { passive: false, capture: true });
    return () => window.removeEventListener('wheel', wheel, true);
  }, [sticky, modalProject, maxOffset, goToStep]);

  // Support physical ArrowLeft / ArrowRight keys when #projects is in view
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (modalProject) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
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

      const section = sectionRef.current;
      if (!section) return;
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect) return;
      const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25;
      if (!inView) return;

      if (event.key === 'ArrowRight' && canStepNext) {
        event.preventDefault();
        stepDeck(1);
      } else if (event.key === 'ArrowLeft' && canStepPrev) {
        event.preventDefault();
        stepDeck(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canStepNext, canStepPrev, stepDeck, modalProject]);

  const handleFilterChange = (nextFilter: FilterKey) => {
    setActiveFilter(nextFilter);
    lastStepRef.current = 0;
    setOffsetIndex(0);
    if (trackRef.current) {
      const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top) {
        scrollTo(top, { immediate: true });
      }
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (maxOffset === 0 || !event.isPrimary || event.button !== 0 || (event.target as Element).closest('a, button')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { x: event.clientX, y: event.clientY };
    setIsDragging(true);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    const deltaX = event.clientX - dragStart.current.x, deltaY = event.clientY - dragStart.current.y;
    dragStart.current = null;
    setIsDragging(false);

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > 1.3 * Math.abs(deltaY)) {
      if (deltaX < 0 && canStepNext) stepDeck(1);
      else if (deltaX > 0 && canStepPrev) stepDeck(-1);
    }
  };

  const handlePointerCancel = () => {
    dragStart.current = null;
    setIsDragging(false);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-band-tone="dark"
      className="step-top-dark relative z-20 bg-obsidian text-inkLight pt-12 pb-24 md:pt-16 md:pb-32 overflow-x-clip"
    >
      <VerticalRules tone="dark" />

      {/* KP3 Sticky Vertical-to-Horizontal Scroll Track for Featured Projects */}
      {featuredProjects.length > 0 && (
        <div
          ref={trackRef}
          data-project-track={stacked ? 'stack' : 'deck'}
          className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-12 mb-16"
          style={
            sticky
              ? { height: `calc(100svh + ${maxOffset} * clamp(224px, 37svh, 380px))` }
              : undefined
          }
        >
          <div
            className={
              sticky
                ? 'project-pin sticky top-0 h-[100svh] flex flex-col justify-center pt-14 md:pt-16 pb-3 md:pb-5'
                : 'pt-10 pb-4'
            }
          >
            {/* KP3 Header Layout */}
            <div className="project-header flex flex-col lg:flex-row lg:items-end justify-between gap-2 md:gap-4 mb-3 md:mb-5 shrink-0">
              <div>
                <p className="font-mono text-xs md:text-[13px] uppercase tracking-[-0.02em] text-inkLight/90 mb-2">
                  {copy.eyebrow}
                </p>
                <h2 className="font-sans text-3xl sm:text-4xl md:text-[38px] font-semibold tracking-[-0.025em] leading-[1.2] text-white">
                  {copy.heading}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 justify-between lg:justify-end">
                {/* Category Filter Chips */}
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/[0.06] border border-white/12 rounded-[2px]"
                >
                  {FILTER_KEYS.map((filterId) => {
                    const isSelected = activeFilter === filterId;
                    return (
                      <button
                        key={filterId}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleFilterChange(filterId)}
                        className={`relative px-3 py-1.5 font-mono text-[11px] uppercase tracking-tight transition-colors ${
                          isSelected ? 'text-ink font-semibold' : 'text-inkLightMuted hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="kp-project-filter"
                            className="absolute inset-0 bg-white rounded-[2px]"
                            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                          />
                        )}
                        <span className="relative z-10">{copy.filters[filterId]}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Signature 52x52 Square White Arrow Controls + Range Counter */}
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-inkLightMuted tabular-nums mr-1">
                    {String(clampedOffset + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    disabled={!canStepPrev}
                    onClick={() => stepDeck(-1)}
                    aria-label="Previous featured project"
                    className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] bg-white text-obsidian hover:bg-brand hover:text-white disabled:opacity-25 disabled:hover:bg-white disabled:hover:text-obsidian disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    disabled={!canStepNext}
                    onClick={() => stepDeck(1)}
                    aria-label="Next featured project"
                    className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] bg-white text-obsidian hover:bg-brand hover:text-white disabled:opacity-25 disabled:hover:bg-white disabled:hover:text-obsidian disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Horizontal Sliding Stage */}
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onLostPointerCapture={handlePointerCancel}
              onPointerCancel={handlePointerCancel}
              className={`overflow-hidden select-none touch-pan-y ${
                sticky ? 'flex-1 min-h-0 flex items-stretch' : ''
              } ${maxOffset > 0 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''}`}
            >
              <motion.div
                className={stacked ? 'grid gap-4' : 'flex h-full'}
                style={stacked ? undefined : { gap }}
                animate={{ x: stacked ? 0 : translateX }}
                transition={{ duration: prefersReduced || stacked ? 0 : 0.3, ease: EASE_EDITORIAL }}
              >
                {featuredProjects.map((project, idx) => {
                  const isActive = idx === clampedOffset;
                  const hidden = !stacked && (idx < railOffset || idx >= railOffset + visibleCount);
                  return (
                    <article
                      key={project.id}
                      aria-current={isActive}
                      ref={(node) => { if (node) node.inert = hidden; }}
                      onClick={(e) => {
                        if (!isActive && !(e.target as Element).closest('a,button') && !stacked) goToStep(idx);
                      }}
                      style={!stacked && cardWidth > 0 ? { width: cardWidth } : undefined}
                      className={stacked ? 'w-full' : 'flex-none w-full h-full'}
                    >
                      <KpDemoPosterCard
                        project={project}
                        index={idx}
                        isActive={isActive}
                        compact={sticky}
                        canPlay={!modalProject}
                        onExpand={() => setModalProject(project)}
                      />
                    </article>
                  );
                })}
              </motion.div>
            </div>

            {/* Scroll / Slide Progress Indicator */}
            {maxOffset > 0 && (
              <div className="mt-1 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: maxOffset + 1 }).map((_, stepIdx) => {
                    const isCurrent = stepIdx === clampedOffset;
                    return (
                      <button
                        key={stepIdx}
                        type="button"
                        aria-current={isCurrent ? 'step' : undefined}
                        aria-label={`View slide ${stepIdx + 1} of ${maxOffset + 1}`}
                        onClick={() =>
                          goToStep(stepIdx)
                        }
                        className="project-step-hit"
                        data-selected={isCurrent}
                      />
                    );
                  })}
                </div>
                <span className="hidden sm:inline font-mono text-[10.5px] uppercase tracking-[0.06em] text-inkLightMuted">
                  {copy.dragHint}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* When filtered to "Software & Coursework" only (no featured cards), render filter bar cleanly */}
      {featuredProjects.length === 0 && (
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-12 pt-10 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs md:text-[14px] uppercase tracking-[-0.02em] text-inkLight/90 mb-3">
                {copy.eyebrow}
              </p>
              <h2 className="font-sans text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-[-0.025em] leading-[1.2] text-white">
                {copy.heading}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/[0.06] border border-white/12 rounded-[2px]"
            >
              {FILTER_KEYS.map((filterId) => {
                const isSelected = activeFilter === filterId;
                return (
                  <button
                    key={filterId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleFilterChange(filterId)}
                    className={`relative px-3 py-1.5 font-mono text-[11px] uppercase tracking-tight transition-colors ${
                      isSelected ? 'text-ink font-semibold' : 'text-inkLightMuted hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="kp-project-filter"
                        className="absolute inset-0 bg-white rounded-[2px]"
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      />
                    )}
                    <span className="relative z-10">{copy.filters[filterId]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* More Software & Coursework */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-12">
        <AnimatePresence mode="popLayout">
          {otherProjects.length > 0 && (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mb-14"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-2">
                <h3 className="font-sans text-2xl md:text-3xl font-extrabold uppercase tracking-[-0.015em] leading-[1.3] text-white">
                  {copy.archiveTitle}
                </h3>
                <span className="font-mono text-xs uppercase tracking-[0.06em] text-inkLightMuted">
                  {String(otherProjects.length).padStart(2, '0')} {copy.archiveBadge}
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {otherProjects.map((project, idx) => {
                  const isOpen = expandedArchiveId === project.id;
                  const t = projectMap[project.id];
                  const steps = t?.steps ?? PROJECT_STORY_STEPS[project.id] ?? [];

                  return (
                    <div key={project.id} className="py-5">
                      <div className="group grid md:grid-cols-12 gap-4 items-center px-3 -mx-3 py-1 transition-colors hover:bg-white/[0.04]">
                        <div className="md:col-span-4 flex items-baseline gap-3">
                          <span className="font-mono text-xs text-brandSoft">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div>
                            <h4 className="font-sans text-base md:text-lg font-semibold text-white group-hover:text-brandSoft transition-colors">
                              {project.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-0.5 font-mono text-[10.5px] uppercase text-inkLightMuted">
                              <span>{project.language}</span>
                              {(t?.contribution ?? project.contribution) && (
                                <>
                                  <span>·</span>
                                  <span>{t?.contribution ?? project.contribution}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <p className="md:col-span-3 text-sm text-inkLightMuted leading-relaxed">
                          {t?.description ?? project.description}
                        </p>

                        <div className="md:col-span-2 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 border border-white/12 font-mono text-[10px] text-inkLight/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="md:col-span-3 flex items-center md:justify-end gap-2.5 font-mono text-xs">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setExpandedArchiveId(isOpen ? null : project.id)
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] uppercase text-[11px] font-medium transition-colors ${
                              isOpen
                                ? 'bg-brand text-white'
                                : 'bg-white text-obsidian hover:bg-brand hover:text-white'
                            }`}
                          >
                            <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                            <span>{isOpen ? copy.hideDemo : copy.watchDemo}</span>
                          </button>

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              aria-label={`${project.name} on GitHub`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-white/15 text-white hover:border-brand hover:text-brandSoft transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>{copy.repo}</span>
                            </a>
                          )}
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 bg-brand text-white p-5 md:p-7 grid lg:grid-cols-12 gap-6 items-center">
                              <div className="lg:col-span-7 aspect-[16/9] w-full max-h-[300px] flex items-center justify-center">
                                <ProjectStickmanDemo projectId={project.id} active={true} />
                              </div>

                              <div className="lg:col-span-5 space-y-4">
                                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/80">
                                  {copy.storyboardPrefix} · {project.language}
                                </div>
                                <h5 className="font-display text-3xl md:text-4xl font-extrabold uppercase leading-[1.06]">
                                  {project.name}
                                </h5>
                                <p className="text-sm text-white/95 leading-relaxed">
                                  {t?.fullDescription ?? project.fullDescription}
                                </p>

                                {steps.length > 0 && (
                                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                                    {steps.map((step) => (
                                      <span
                                        key={step}
                                        className="px-2.5 py-1 bg-black/20 font-mono text-[10.5px] uppercase tracking-tight"
                                      >
                                        {step}
                                      </span>
                                    ))}
                                  </div>
                                )}

                                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                                  <button
                                    type="button"
                                    onClick={() => setModalProject(project)}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-ink font-mono text-[11px] uppercase font-semibold hover:bg-obsidian hover:text-white transition-colors"
                                  >
                                    <Maximize2 className="w-3.5 h-3.5" />
                                    <span>{copy.expandFullView}</span>
                                  </button>
                                  {project.githubUrl && (
                                    <a
                                      href={project.githubUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/40 font-mono text-[11px] uppercase hover:bg-white hover:text-ink transition-colors"
                                    >
                                      <Github className="w-3.5 h-3.5" />
                                      <span>{copy.viewSourceShort} ↗</span>
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom GitHub Action */}
        <FadeIn className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.04em] text-inkLightMuted">
            {copy.footerNote(projects.length)}
          </p>
          <a
            href="https://github.com/JunnDung"
            target="_blank"
            rel="noopener noreferrer"
            className="kp-shine inline-flex items-center gap-2.5 bg-white text-obsidian hover:bg-brand hover:text-white px-5 py-3 font-mono text-xs uppercase font-medium transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>{copy.browseAll}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </FadeIn>
      </div>

      {/* Fullscreen Widescreen Demo Storyboard Modal */}
      {createPortal(<AnimatePresence>
        {modalProject && (
          <DemoCinemaModal
            project={modalProject}
            onClose={() => setModalProject(null)}
          />
        )}
      </AnimatePresence>, document.body)}
    </section>
  );
}

function KpDemoPosterCard({
  project,
  index,
  isActive,
  compact,
  canPlay,
  onExpand,
}: {
  project: Project;
  index: number;
  isActive: boolean;
  compact: boolean;
  canPlay: boolean;
  onExpand: () => void;
}) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].projects;
  const t = PROJECT_TRANSLATIONS[lang][project.id];
  const steps = t?.steps ?? PROJECT_STORY_STEPS[project.id] ?? [];
  const previewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(previewRef, { amount: 0.3 });
  const reduced = useReducedMotion();
  const playing = isActive && inView && canPlay && !reduced;

  return (
    <div
      className={`h-full flex flex-col p-5 md:p-6 transition-colors duration-300 cursor-pointer ${
        compact ? 'min-h-0' : 'min-h-[560px]'
      } ${isActive ? 'bg-brand text-white' : 'bg-white text-ink'}`}
    >
      <div className="flex items-center justify-between font-mono text-[13px] font-medium leading-none mb-3.5 shrink-0">
        <span className={`transition-colors duration-300 ${isActive ? 'text-white' : 'text-brand'}`}>
          0{index + 1}
        </span>
        <span
          className={`text-[10.5px] uppercase tracking-tight transition-colors duration-300 ${
            isActive ? 'text-white/80' : 'text-inkMuted'
          }`}
        >
          {t?.contribution ?? project.contribution}
        </span>
      </div>

      <div className="shrink-0">
        <h3
          className={`font-display font-extrabold uppercase text-[38px] xl:text-[46px] leading-[1.18] tracking-[-0.005em] pt-0.5 transition-colors duration-300 mb-2 ${
            isActive ? 'text-white' : 'text-brand'
          }`}
        >
          {project.name}
        </h3>
        <p
          className={`font-sans text-[16px] xl:text-[18.5px] font-semibold tracking-[-0.015em] leading-[1.3] transition-colors duration-300 ${
            isActive ? 'text-white' : 'text-ink'
          }`}
        >
          {t?.description ?? project.description}
        </p>
      </div>

      {/* Every card has a readable poster; only its selected, visible storyboard plays. */}
      <div className="relative flex-1 min-h-[145px] my-2.5 flex flex-col items-center justify-center">
        <div
          ref={previewRef}
          data-playing={playing}
          className="project-preview-frame"
        >
          <ProjectStickmanDemo projectId={project.id} active={playing} />
        </div>

        {steps.length > 0 && (
          <div
            className={`mt-1 hidden xl:flex flex-wrap justify-center gap-x-2.5 gap-y-0.5 font-mono text-[9px] uppercase tracking-tight text-white/80 transition-opacity duration-300 ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {steps.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-auto space-y-3 shrink-0">
        <p
          className={`text-[13.5px] leading-[1.52] font-normal line-clamp-4 transition-colors duration-300 ${
            isActive ? 'text-white/95' : 'text-ink/80'
          }`}
        >
          {t?.fullDescription ?? project.fullDescription}
        </p>

        <ul className="space-y-1 font-mono text-[11px] uppercase tracking-[-0.01em]">
          <li className="flex items-start gap-2">
            <span aria-hidden="true">→</span>
            <span>{project.technologies.slice(0, 4).join(' · ')}</span>
          </li>

          <li>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpand();
              }}
              className="project-demo-trigger inline-flex items-center gap-2 underline underline-offset-4 decoration-1 hover:opacity-80"
            >
              <span aria-hidden="true">→</span>
              <span>{copy.watchFullDemo}</span>
              <Maximize2 aria-hidden="true" className="w-3 h-3" />
            </button>
          </li>

          {project.private ? (
            <li className="flex items-center gap-2 opacity-90">
              <span aria-hidden="true">→</span>
              <LockKeyhole aria-hidden="true" className="w-3.5 h-3.5" />
              <span>{copy.privateRepo}</span>
            </li>
          ) : (
            project.githubUrl && (
              <li>
                <a
                  href={project.githubUrl}
                  aria-label={`${project.name} source on GitHub`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 underline underline-offset-4 decoration-1 hover:opacity-80"
                >
                  <span aria-hidden="true">→</span>
                  <span>{copy.viewSource}</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </a>
              </li>
            )
          )}

          {project.liveUrl && (
            <li>
              <a
                href={project.liveUrl}
                aria-label={`${project.name} live demo`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 underline underline-offset-4 decoration-1 hover:opacity-80"
              >
                <span aria-hidden="true">→</span>
                <span>{copy.liveDemo}</span>
                <ExternalLink aria-hidden="true" className="w-3 h-3" />
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

function DemoCinemaModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].projects;
  const t = PROJECT_TRANSLATIONS[lang][project.id];
  const steps = t?.steps ?? PROJECT_STORY_STEPS[project.id] ?? [];

  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus({ preventScroll: true });
    return () => opener?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const controls = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]');
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      data-lenis-prevent="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center overflow-y-auto"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.985, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: 8 }}
        transition={{ duration: prefersReduced ? 0 : 0.24, ease: EASE_EDITORIAL }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-obsidian border border-white/15 shadow-2xl overflow-hidden my-auto"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-brandSoft">
              {t?.contribution ?? project.contribution ?? copy.modalFallback} · {project.language}
            </p>
            <h3
              id="demo-modal-title"
              className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.01em] text-white leading-[1.06] mt-1"
            >
              {project.name}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
              className="w-9 h-9 bg-white/10 text-white hover:bg-brand flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setReplayKey((k) => k + 1);
                setIsPlaying(true);
              }}
              aria-label="Replay animation from start"
              className="w-9 h-9 bg-white/10 text-white hover:bg-brand flex items-center justify-center transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              ref={closeRef}
              aria-label="Close demo preview"
              className="w-9 h-9 bg-white text-obsidian hover:bg-brand hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-brand p-4 sm:p-8 aspect-[16/9] max-h-[460px] w-full flex items-center justify-center">
          <ProjectStickmanDemo
            key={`${project.id}-${replayKey}`}
            projectId={project.id}
            active={isPlaying}
          />
        </div>

        {steps.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/12 divide-y sm:divide-y-0 sm:divide-x divide-white/12 bg-[#121215]">
            {steps.map((step) => (
              <div
                key={step}
                className="px-4 py-3 font-mono text-[11px] uppercase tracking-tight text-inkLight/90 text-center"
              >
                {step}
              </div>
            ))}
          </div>
        )}

        <div className="px-5 py-5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-inkLightMuted leading-relaxed max-w-2xl">
            {t?.fullDescription ?? project.fullDescription}
          </p>

          <div className="shrink-0">
            {project.private ? (
              <span className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 font-mono text-xs uppercase text-inkLightMuted">
                <LockKeyhole className="w-3.5 h-3.5" />
                {copy.privateShort}
              </span>
            ) : (
              project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kp-shine inline-flex items-center gap-2 px-4 py-2.5 bg-white text-obsidian hover:bg-brand hover:text-white font-mono text-xs uppercase font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>{copy.viewSourceShort}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
