import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  useInView,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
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
  const [activeCardId, setActiveCardId] = useState<string>('bien-so-viet');
  const [expandedArchiveId, setExpandedArchiveId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [offsetIndex, setOffsetIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [roomForSticky, setRoomForSticky] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const lastStepRef = useRef(0);
  const prefersReduced = useReducedMotion();

  const featuredProjects = projects.filter(
    (p) => p.featured && matchesFilter(p, activeFilter)
  );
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
      // Short viewports need natural document height, not a clipped sticky card.
      setRoomForSticky(window.innerHeight >= 900);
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
  const maxOffset = Math.max(0, featuredProjects.length - visibleCount);
  const clampedOffset = Math.min(offsetIndex, maxOffset);

  // KP3 signature sticky scroll-driven horizontal glide on tablet/desktop when > visibleCount cards exist
  const isStickyHorizontal = roomForSticky && !prefersReduced && visibleCount >= 2 && maxOffset > 0;

  const cardWidth =
    stageWidth > 0
      ? (stageWidth - gap * (visibleCount - 1)) / visibleCount
      : 0;
  const maxTravelPx = cardWidth > 0 ? maxOffset * (cardWidth + gap) : 0;
  const discreteTranslateX = cardWidth > 0 ? -clampedOffset * (cardWidth + gap) : 0;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const stickyX = useTransform(scrollYProgress, [0, 1], [0, -maxTravelPx]);

  // Sync live step indicator & active red card while scrolling vertically through sticky track
  useEffect(() => {
    if (!isStickyHorizontal) return;
    const unsubscribe = scrollYProgress.on('change', (progress) => {
      const nextStep = Math.max(0, Math.min(maxOffset, Math.round(progress * maxOffset)));
      if (nextStep !== lastStepRef.current) {
        const dir = nextStep > lastStepRef.current ? 1 : -1;
        lastStepRef.current = nextStep;
        setOffsetIndex(nextStep);
        const revealIdx =
          dir > 0
            ? Math.min(featuredProjects.length - 1, nextStep + visibleCount - 1)
            : nextStep;
        const nextProj = featuredProjects[revealIdx];
        if (nextProj) setActiveCardId(nextProj.id);
      }
    });
    return () => unsubscribe();
  }, [isStickyHorizontal, scrollYProgress, maxOffset, featuredProjects, visibleCount]);

  // Pause Lenis background scroll while modal dialog is open
  useEffect(() => {
    if (modalProject) {
      stopLenis();
      return () => startLenis();
    }
  }, [modalProject, stopLenis, startLenis]);

  const canStepPrev = clampedOffset > 0;
  const canStepNext = clampedOffset < maxOffset;

  const visibleProjects = featuredProjects.slice(clampedOffset, clampedOffset + visibleCount);
  const effectiveActiveId = visibleProjects.some((p) => p.id === activeCardId)
    ? activeCardId
    : visibleProjects[0]?.id ?? '';

  const goToStep = useCallback(
    (nextStep: number, dir: -1 | 1 = 1) => {
      const clamped = Math.max(0, Math.min(maxOffset, nextStep));
      lastStepRef.current = clamped;
      setOffsetIndex(clamped);

      const revealIdx =
        dir > 0
          ? Math.min(featuredProjects.length - 1, clamped + visibleCount - 1)
          : clamped;
      const targetProject = featuredProjects[revealIdx];
      if (targetProject) {
        setActiveCardId(targetProject.id);
      }

      if (isStickyHorizontal && trackRef.current && maxOffset > 0) {
        const track = trackRef.current;
        const trackTop = track.getBoundingClientRect().top + window.scrollY;
        const scrollableSpan = Math.max(1, track.offsetHeight - window.innerHeight);
        const targetY = trackTop + (clamped / maxOffset) * scrollableSpan;
        scrollTo(targetY, { duration: 0.85 });
      }
    },
    [featuredProjects, visibleCount, maxOffset, isStickyHorizontal, scrollTo]
  );

  const stepDeck = useCallback(
    (dir: -1 | 1) => {
      if (featuredProjects.length <= visibleCount) return;
      const next = Math.max(0, Math.min(maxOffset, clampedOffset + dir));
      if (next === clampedOffset) return;
      goToStep(next, dir);
    },
    [featuredProjects.length, visibleCount, maxOffset, clampedOffset, goToStep]
  );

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
      const rect = section.getBoundingClientRect();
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
    setActiveCardId(projects.find((p) => p.featured && matchesFilter(p, nextFilter))?.id ?? '');
    lastStepRef.current = 0;
    setOffsetIndex(0);
    if (trackRef.current) {
      const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top) {
        scrollTo(top, { duration: 0.65 });
      }
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest('a, button')) return;
    if (maxOffset > 0) event.currentTarget.setPointerCapture(event.pointerId);
    dragStartX.current = event.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = event.clientX - dragStartX.current;
    dragStartX.current = null;
    setIsDragging(false);

    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0 && canStepNext) stepDeck(1);
      else if (deltaX > 0 && canStepPrev) stepDeck(-1);
    }
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
    setIsDragging(false);
  };

  const rangeStart = featuredProjects.length > 0 ? clampedOffset + 1 : 0;
  const rangeEnd = Math.min(featuredProjects.length, clampedOffset + visibleCount);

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
          className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-12 mb-16"
          style={
            isStickyHorizontal
              ? { height: `calc(100svh + ${maxOffset * 380}px)` }
              : undefined
          }
        >
          <div
            className={
              isStickyHorizontal
                ? 'sticky top-0 h-[100svh] flex flex-col justify-center pt-[64px] pb-6'
                : 'pt-10 pb-4'
            }
          >
            {/* KP3 Header Layout */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-8 shrink-0">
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
                    0{rangeStart}–0{rangeEnd} / 0{featuredProjects.length}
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
                isStickyHorizontal ? 'flex-1 min-h-0 flex items-stretch' : ''
              } ${maxOffset > 0 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''}`}
            >
              <motion.div
                className="flex h-full will-change-transform"
                style={
                  isStickyHorizontal
                    ? { gap: `${gap}px`, x: stickyX }
                    : { gap: `${gap}px` }
                }
                animate={isStickyHorizontal ? undefined : { x: discreteTranslateX }}
                transition={
                  isStickyHorizontal
                    ? undefined
                    : { duration: prefersReduced ? 0 : 0.52, ease: EASE_EDITORIAL }
                }
              >
                {featuredProjects.map((project, idx) => {
                  const isActive = project.id === effectiveActiveId;
                  return (
                    <article
                      key={project.id}
                      onPointerMove={(e) => {
                        if (!isDragging && e.pointerType === 'mouse' && (e.movementX || e.movementY)) setActiveCardId(project.id);
                      }}
                      onFocusCapture={() => setActiveCardId(project.id)}
                      onClick={() => setActiveCardId(project.id)}
                      style={cardWidth > 0 ? { width: `${cardWidth}px` } : undefined}
                      className="flex-none w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] h-full"
                    >
                      <KpDemoPosterCard
                        project={project}
                        index={idx}
                        isActive={isActive}
                        compact={isStickyHorizontal}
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
              <div className="mt-4 flex items-center justify-between gap-4 shrink-0">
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
                          goToStep(stepIdx, stepIdx >= clampedOffset ? 1 : -1)
                        }
                        className={`h-1.5 transition-all duration-300 ${
                          isCurrent
                            ? 'w-10 bg-brand'
                            : 'w-4 bg-white/20 hover:bg-white/45'
                        }`}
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
