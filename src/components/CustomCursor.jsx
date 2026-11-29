import { useEffect, useRef, useState } from 'react';
import { CrimsonXMark } from './CrimsonMark';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

export function CustomCursor() {
  const cursorRef = useRef(null);
  const reticleRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerSupport = () => {
      setEnabled(pointerQuery.matches);
    };

    syncPointerSupport();
    pointerQuery.addEventListener?.('change', syncPointerSupport);

    const disableOnTouch = () => setEnabled(false);
    window.addEventListener('touchstart', disableOnTouch, { passive: true, once: true });

    return () => {
      pointerQuery.removeEventListener?.('change', syncPointerSupport);
      window.removeEventListener('touchstart', disableOnTouch);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const cursorEl = cursorRef.current;
    const reticleEl = reticleRef.current;
    const ringEl = ringRef.current;
    if (!cursorEl || !reticleEl || !ringEl) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lerp = prefersReducedMotion ? 1 : 0.24;

    const state = {
      targetX: -100,
      targetY: -100,
      currentX: -100,
      currentY: -100,
      visible: false,
      interactive: false,
      activeMode: 'idle',
    };

    let rafId = 0;

    const syncMode = () => {
      const isDragging = document.body.dataset.cursorDragging === 'true';
      const nextMode = isDragging ? 'dragging' : state.interactive ? 'interactive' : 'idle';

      if (nextMode !== state.activeMode) {
        state.activeMode = nextMode;
        reticleEl.dataset.mode = nextMode;
        ringEl.dataset.mode = nextMode;
      }
    };

    const tick = () => {
      syncMode();

      state.currentX += (state.targetX - state.currentX) * lerp;
      state.currentY += (state.targetY - state.currentY) * lerp;

      cursorEl.style.opacity = state.visible ? '1' : '0';
      cursorEl.style.transform = `translate3d(${state.currentX.toFixed(2)}px, ${state.currentY.toFixed(2)}px, 0) translate(-50%, -50%)`;

      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') {
        state.visible = false;
        return;
      }

      if (!state.visible) {
        state.currentX = event.clientX;
        state.currentY = event.clientY;
        state.visible = true;
      }

      state.targetX = event.clientX;
      state.targetY = event.clientY;

      const target = event.target instanceof Element ? event.target : null;
      state.interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
    };

    const handleMouseLeave = () => {
      state.visible = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center opacity-0"
    >
      <span
        ref={ringRef}
        data-mode="idle"
        className="pointer-events-none absolute h-7 w-7 rounded-full border border-[#C8102E] opacity-0 scale-50 transition-all duration-200 ease-out data-[mode=interactive]:scale-100 data-[mode=interactive]:opacity-85 data-[mode=dragging]:scale-[1.15] data-[mode=dragging]:border-[#FF1E42] data-[mode=dragging]:opacity-100"
      />
      <span
        ref={reticleRef}
        data-mode="idle"
        className="pointer-events-none inline-flex items-center justify-center text-[#FF1E42] transition-transform duration-200 ease-out data-[mode=interactive]:rotate-45 data-[mode=dragging]:rotate-45"
      >
        <CrimsonXMark className="h-3.5 w-3.5" strokeWidth={1.75} />
      </span>
    </div>
  );
}

export default CustomCursor;
