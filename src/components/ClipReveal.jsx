import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CLIP_PATHS = {
  up: {
    from: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
    to: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
  },
  diagonal: {
    from: 'polygon(0% 165%, 100% 100%, 100% 100%, 0% 165%)',
    to: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
  },
};

export function ClipReveal({
  children,
  variant = 'up',
  triggerOnMount = false,
  delay = 0,
  duration = 1.05,
  yOffset = 40,
  start = 'top 88%',
  className = '',
  as: Component = 'div',
}) {
  const elementRef = useRef(null);
  const slashRef = useRef(null);
  const isDiagonal = variant === 'diagonal';

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const clip = CLIP_PATHS[variant] ?? CLIP_PATHS.up;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(element, {
          clipPath: clip.to,
          y: 0,
          opacity: 1,
        });
        if (slashRef.current) {
          gsap.set(slashRef.current, { opacity: 0 });
        }
        return;
      }

      const tl = gsap.timeline({
        delay,
        scrollTrigger: triggerOnMount
          ? undefined
          : {
              trigger: element,
              start,
              once: true,
            },
      });

      tl.fromTo(
        element,
        {
          clipPath: clip.from,
          y: yOffset,
          willChange: 'clip-path, transform',
        },
        {
          clipPath: clip.to,
          y: 0,
          duration: isDiagonal ? Math.min(duration, 0.9) : duration,
          ease: 'power4.out',
          clearProps: 'willChange',
        },
        0
      );

      if (isDiagonal && slashRef.current) {
        tl.fromTo(
          slashRef.current,
          {
            scaleX: 0,
            opacity: 0.95,
            transformOrigin: 'right center',
          },
          {
            scaleX: 1,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
          },
          0
        );
      }
    }, elementRef);

    return () => {
      ctx.revert();
    };
  }, [variant, isDiagonal, triggerOnMount, delay, duration, yOffset, start]);

  return (
    <Component
      ref={elementRef}
      className={isDiagonal ? `relative ${className}`.trim() : className}
    >
      {children}
      {isDiagonal && (
        <span
          ref={slashRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-[#FF1E42] opacity-0"
        />
      )}
    </Component>
  );
}

export default ClipReveal;
