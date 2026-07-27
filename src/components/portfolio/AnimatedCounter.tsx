import { useMotionValue, useSpring, useReducedMotion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
}

/**
 * Counts from 0 up to `target` the first time it scrolls into view.
 *
 * The value is written straight to the DOM node via a spring subscription rather
 * than through React state — a re-render per frame for a number that changes 60
 * times a second is wasted work.
 *
 * Under prefers-reduced-motion the final value is rendered immediately; a number
 * rapidly churning through digits is exactly the kind of motion that setting is
 * asking us to skip.
 */
export const AnimatedCounter = ({ target, suffix = "", prefix = "" }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 60, damping: 20, mass: 1 });

  useEffect(() => {
    if (isInView) motionVal.set(target);
  }, [isInView, target, motionVal]);

  useEffect(() => {
    if (shouldReduce) return;
    return spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`;
    });
  }, [spring, suffix, prefix, shouldReduce]);

  // Reduced motion: render the destination value and never animate toward it
  if (shouldReduce) {
    return <span ref={ref}>{`${prefix}${target}${suffix}`}</span>;
  }

  return <span ref={ref}>{`${prefix}0${suffix}`}</span>;
};
