import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

export function CustomCursor() {
  const cursorRef = useRef(null);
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
    const dotEl = cursorRef.current;
    if (!dotEl) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lerp = prefersReducedMotion ? 1 : 0.22;

    const state = {
      targetX: -100,
      targetY: -100,
      currentX: -100,
      currentY: -100,
      scale: 1,
      targetScale: 1,
      visible: false,
      interactive: false,
      dragging: false,
    };

    let rafId = 0;

    const applyVisualState = () => {
      const isDragging = document.body.dataset.cursorDragging === 'true';
      if (isDragging !== state.dragging) {
        state.dragging = isDragging;
      }

      if (state.dragging) {
        state.targetScale = 2.6;
        dotEl.dataset.mode = 'dragging';
      } else if (state.interactive) {
        state.targetScale = 2.1;
        dotEl.dataset.mode = 'interactive';
      } else {
        state.targetScale = 1;
        dotEl.dataset.mode = 'idle';
      }
    };

    const tick = () => {
      applyVisualState();

      state.currentX += (state.targetX - state.currentX) * lerp;
      state.currentY += (state.targetY - state.currentY) * lerp;
      state.scale += (state.targetScale - state.scale) * 0.18;

      dotEl.style.opacity = state.visible ? '1' : '0';
      dotEl.style.transform = `translate3d(${state.currentX.toFixed(2)}px, ${state.currentY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${state.scale.toFixed(3)})`;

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
      data-mode="idle"
      className="pointer-events-none fixed top-0 left-0 z-[9999] h-2.5 w-2.5 rounded-full border border-[#F4F4F5] bg-[#F4F4F5] opacity-0 transition-colors duration-150 data-[mode=dragging]:border-[#B91C1C] data-[mode=dragging]:bg-[#B91C1C]/25 data-[mode=interactive]:border-[#F4F4F5] data-[mode=interactive]:bg-[#F4F4F5]/15"
    />
  );
}

export default CustomCursor;
