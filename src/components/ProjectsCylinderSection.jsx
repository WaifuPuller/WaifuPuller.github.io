import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';
import { GitHubIcon } from './GitHubIcon';

const ANGLE_STEP = 60;
const LERP_FACTOR = 0.08;
const MOMENTUM_DECAY = 0.91;
const DRAG_SENSITIVITY = 0.28;
const WHEEL_SENSITIVITY = 0.22;

function getResponsiveRadius(width) {
  if (width >= 1024) return 420;
  if (width >= 768) return 340;
  if (width >= 480) return 245;
  return 195;
}

export function ProjectsCylinderSection() {
  const { projectsCylinder } = profile;
  const projects = projectsCylinder.items;
  const projectCount = projects.length;

  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const cardRefs = useRef([]);

  const [radius, setRadius] = useState(() =>
    typeof window !== 'undefined' ? getResponsiveRadius(window.innerWidth) : 420
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const physicsRef = useRef({
    currentAngle: 0,
    targetAngle: 0,
    velocity: 0,
    isDragging: false,
    startX: 0,
    lastX: 0,
    dragDistance: 0,
    activeIdx: 0,
  });

  const spinToIndex = useCallback(
    (targetIdx) => {
      const state = physicsRef.current;
      const desired = -targetIdx * ANGLE_STEP;
      const diff = ((((desired - state.currentAngle) % 360) + 540) % 360) - 180;
      state.velocity = 0;
      state.targetAngle = state.currentAngle + diff;
    },
    []
  );

  const spinByStep = useCallback((direction) => {
    const state = physicsRef.current;
    const snappedBase = Math.round(state.targetAngle / ANGLE_STEP) * ANGLE_STEP;
    state.velocity = 0;
    state.targetAngle = snappedBase - direction * ANGLE_STEP;
  }, []);

  // Responsive cylinder radius
  useEffect(() => {
    const handleResize = () => {
      setRadius(getResponsiveRadius(window.innerWidth));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Main requestAnimationFrame physics & depth dimming loop
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const state = physicsRef.current;

      if (!state.isDragging && Math.abs(state.velocity) > 0.01) {
        state.targetAngle += state.velocity;
        state.velocity *= MOMENTUM_DECAY;
      } else if (!state.isDragging) {
        state.velocity = 0;
      }

      state.currentAngle += (state.targetAngle - state.currentAngle) * LERP_FACTOR;

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateY(${state.currentAngle.toFixed(3)}deg)`;
      }

      for (let i = 0; i < projectCount; i += 1) {
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;

        const worldRad = ((i * ANGLE_STEP + state.currentAngle) * Math.PI) / 180;
        const facing = Math.cos(worldRad);
        const norm = (facing + 1) * 0.5;
        const opacity = 0.16 + Math.pow(norm, 1.8) * 0.84;
        const brightness = 0.35 + Math.pow(norm, 1.45) * 0.65;

        cardEl.style.opacity = opacity.toFixed(3);
        cardEl.style.filter = `brightness(${brightness.toFixed(3)})`;
      }

      const nearestFront =
        ((-Math.round(state.currentAngle / ANGLE_STEP) % projectCount) + projectCount) %
        projectCount;

      if (nearestFront !== state.activeIdx) {
        state.activeIdx = nearestFront;
        setActiveIndex(nearestFront);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [projectCount]);

  // Horizontal & Shift+Wheel scrolling on cylinder stage
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const handleWheel = (event) => {
      const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 0;
      const isShiftScroll = event.shiftKey && Math.abs(event.deltaY) > 0;

      if (!isHorizontal && !isShiftScroll) return;

      event.preventDefault();
      const delta = isHorizontal ? event.deltaX : event.deltaY;
      const state = physicsRef.current;
      state.velocity = 0;
      state.targetAngle -= delta * WHEEL_SENSITIVITY;
    };

    stageEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => stageEl.removeEventListener('wheel', handleWheel);
  }, []);

  // Global pointer drag listeners while pointer is held down
  useEffect(() => {
    const handlePointerMove = (event) => {
      const state = physicsRef.current;
      if (!state.isDragging) return;

      const dx = event.clientX - state.lastX;
      state.lastX = event.clientX;
      state.dragDistance += Math.abs(dx);

      const angleDelta = dx * DRAG_SENSITIVITY;
      state.targetAngle += angleDelta;
      state.velocity = state.velocity * 0.45 + angleDelta * 0.55;
    };

    const handlePointerUp = () => {
      const state = physicsRef.current;
      if (!state.isDragging) return;
      state.isDragging = false;
      delete document.body.dataset.cursorDragging;
      setIsDraggingUI(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      delete document.body.dataset.cursorDragging;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  // Close drawer on Escape
  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handleStagePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const state = physicsRef.current;
    state.isDragging = true;
    state.startX = event.clientX;
    state.lastX = event.clientX;
    state.dragDistance = 0;
    state.velocity = 0;
    if (event.pointerType !== 'touch') {
      document.body.dataset.cursorDragging = 'true';
    }
    setIsDraggingUI(true);
  };

  const handleCardClick = (index) => {
    if (physicsRef.current.dragDistance >= 6) return;

    if (index === activeIndex) {
      setSelectedIndex(index);
      return;
    }

    spinToIndex(index);
  };

  const handleStageKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      spinByStep(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      spinByStep(1);
    }
  };

  const activeProject = projects[activeIndex];
  const selectedProject = selectedIndex !== null ? projects[selectedIndex] : null;

  const handleDrawerStep = (direction) => {
    if (selectedIndex === null) return;
    const nextIdx = (selectedIndex + direction + projectCount) % projectCount;
    setSelectedIndex(nextIdx);
    spinToIndex(nextIdx);
  };

  return (
    <section
      id="projects"
      className="relative border-b border-[#27272A] bg-[#09090B] py-16 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <ClipReveal>
          <div className="mb-10 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              {projectsCylinder.index} // {projectsCylinder.label}
            </span>
            <span className="h-px flex-1 bg-[#27272A]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              {activeProject.id} / {String(projectCount).padStart(2, '0')}
            </span>
          </div>
        </ClipReveal>

        <ClipReveal delay={0.06}>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                {projectsCylinder.title}
              </h2>
              <p className="mt-3 font-mono text-sm text-[#A1A1AA]">
                {projectsCylinder.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => spinByStep(-1)}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#27272A] bg-[#121215] text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => spinByStep(1)}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#27272A] bg-[#121215] text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </ClipReveal>
      </div>

      {/* 3D Cylinder Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-label="3D Project Cylinder Carousel"
        data-cursor="interactive"
        tabIndex={0}
        onPointerDown={handleStagePointerDown}
        onKeyDown={handleStageKeyDown}
        style={{
          perspective: '1400px',
          perspectiveOrigin: '50% 50%',
          touchAction: 'pan-y',
        }}
        className={`relative mx-auto h-[340px] w-full max-w-6xl select-none overflow-hidden outline-none sm:h-[380px] md:h-[440px] ${
          isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          ref={ringRef}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative flex h-full w-full items-center justify-center"
        >
          {projects.map((project, index) => {
            const isFront = index === activeIndex;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                style={{
                  transform: `rotateY(${index * ANGLE_STEP}deg) translateZ(${radius}px)`,
                  backfaceVisibility: 'visible',
                }}
                className="absolute h-[296px] w-[196px] sm:h-[320px] sm:w-[244px] md:h-[350px] md:w-[290px] lg:w-[336px]"
              >
                <button
                  type="button"
                  onClick={() => handleCardClick(index)}
                  aria-label={
                    isFront
                      ? `Open details for ${project.title}`
                      : `Focus ${project.title}`
                  }
                  className={`group flex h-full w-full flex-col justify-between border bg-[#121215] p-4 text-left transition-colors sm:p-5 md:p-6 ${
                    isFront
                      ? 'border-[#B91C1C]'
                      : 'border-[#27272A] hover:border-[#71717A]'
                  }`}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between border-b border-[#27272A] pb-3 font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`inline-block h-1.5 w-1.5 ${
                            isFront ? 'bg-[#B91C1C]' : 'bg-[#27272A]'
                          }`}
                        />
                        {project.id}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
                      {project.category}
                    </span>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 font-mono text-xs leading-relaxed text-[#A1A1AA]">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="border-t border-[#27272A] pt-4">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#F4F4F5]">
                      <span>{isFront ? 'Inspect Spec' : 'Bring to Front'}</span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isFront
                            ? 'text-[#B91C1C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                            : 'text-[#71717A]'
                        }`}
                      />
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Footer Controls */}
      <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 md:px-10">
        <div className="flex flex-wrap items-center gap-2">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => spinToIndex(index)}
              aria-label={`Select ${project.title}`}
              className={`border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                index === activeIndex
                  ? 'border-[#B91C1C] bg-[#B91C1C] text-[#F4F4F5]'
                  : 'border-[#27272A] bg-[#121215] text-[#A1A1AA] hover:border-[#71717A] hover:text-[#F4F4F5]'
              }`}
            >
              {project.id}
            </button>
          ))}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
          {projectsCylinder.interactionHint}
        </span>
      </div>

      {/* Slide-Over Project Detail Drawer */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <div
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <aside
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#27272A] bg-[#09090B] p-8 md:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#27272A] pb-5">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                  <span className="inline-block h-2 w-2 bg-[#B91C1C]" aria-hidden="true" />
                  <span>
                    {selectedProject.id} // {selectedProject.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#27272A] bg-[#121215] text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#71717A]">
                  YEAR // {selectedProject.year}
                </span>
                <h3
                  id="drawer-project-title"
                  className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-2 font-mono text-sm text-[#A1A1AA]">
                  {selectedProject.subtitle}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-[#D4D4D8]">
                  {selectedProject.summary}
                </p>

                <div className="mt-8 border-t border-[#27272A] pt-6">
                  <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
                    <Layers className="h-3.5 w-3.5 text-[#B91C1C]" />
                    <span>Architecture Notes</span>
                  </div>
                  <ul className="space-y-3">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 inline-block h-1 w-1 shrink-0 bg-[#B91C1C]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#27272A] pt-6">
                  <span className="mb-3 block font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
                    Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#27272A] bg-[#121215] px-3 py-1 font-mono text-xs text-[#F4F4F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#27272A] pt-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDrawerStep(-1)}
                  aria-label="Previous project in drawer"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#27272A] bg-[#121215] text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDrawerStep(1)}
                  aria-label="Next project in drawer"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#27272A] bg-[#121215] text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <a
                href={selectedProject.repoHref}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 border border-[#B91C1C] bg-[#B91C1C] px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-[#F4F4F5] transition-colors hover:bg-[#991B1B]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{projectsCylinder.drawerCtaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export { ProjectsCylinderSection as ProjectsCylinder };
export default ProjectsCylinderSection;
