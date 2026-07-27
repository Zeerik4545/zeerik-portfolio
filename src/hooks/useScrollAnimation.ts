import { RefObject } from 'react';
import { useInView } from 'react-intersection-observer';
import { useScroll, useTransform, useReducedMotion, MotionValue } from 'framer-motion';

/**
 * Scroll-linked parallax that collapses to a no-op under prefers-reduced-motion.
 *
 * MotionConfig's reducedMotion="user" only suppresses *animations*; a MotionValue
 * piped into `style` is applied every frame regardless, so parallax has to opt out
 * here. Returns a MotionValue pinned to 0 when the user asks for less motion.
 */
export const useParallax = (
  progress: MotionValue<number>,
  range: [number, number],
  input: [number, number] = [0, 1]
) => {
  const shouldReduce = useReducedMotion();
  return useTransform(progress, input, shouldReduce ? [0, 0] : range);
};

export const useScrollAnimation = (threshold = 0.1, rootMargin = '0px 0px -10% 0px') => {
  const { ref, inView } = useInView({
    threshold,
    rootMargin,
    triggerOnce: true,
  });

  return { ref, inView };
};

/**
 * GPU-accelerated parallax hook using Framer Motion.
 * Returns MotionValues for different depth layers — no React state re-renders.
 * Attach to decorative/background elements only.
 */
export const useSectionParallax = (ref: RefObject<HTMLElement>) => {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Different speed layers for depth illusion
  const slow = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const medium = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const fast = useTransform(scrollYProgress, [0, 1], [180, -180]);
  const reverse = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return { scrollYProgress, slow, medium, fast, reverse, opacity };
};
