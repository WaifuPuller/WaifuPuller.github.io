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
    from: 'polygon(0% 145%, 100% 100%, 100% 100%, 0% 145%)',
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
        return;
      }

      const tweenConfig = {
        clipPath: clip.to,
        y: 0,
        duration,
        delay,
        ease: 'power4.out',
        clearProps: 'willChange',
      };

      if (!triggerOnMount) {
        tweenConfig.scrollTrigger = {
          trigger: element,
          start,
          once: true,
        };
      }

      gsap.fromTo(
        element,
        {
          clipPath: clip.from,
          y: yOffset,
          willChange: 'clip-path, transform',
        },
        tweenConfig
      );
    }, elementRef);

    return () => {
      ctx.revert();
    };
  }, [variant, triggerOnMount, delay, duration, yOffset, start]);

  return (
    <Component ref={elementRef} className={className}>
      {children}
    </Component>
  );
}

export default ClipReveal;
