import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useRef } from 'react';

/**
 * Top progress bar plus a back-to-top dial.
 *
 * Everything here is driven by MotionValues rather than React state. The previous
 * version called setState from a scroll listener, which re-rendered this whole
 * component — SVG included — on every single scroll event. MotionValues write
 * straight to the DOM node, so scrolling now costs zero React renders.
 *
 * The percentage label is the one thing that needs real text, so it gets a manual
 * subscription that sets textContent directly.
 */

const CIRCUMFERENCE = 176; // 2πr for r=28

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const labelRef = useRef<HTMLSpanElement>(null);

  // A little spring smoothing stops the bar from twitching on trackpad scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const dashOffset = useTransform(smoothProgress, [0, 1], [CIRCUMFERENCE, 0]);

  // The dial only appears once you're a little way down the page
  const dialOpacity = useTransform(scrollYProgress, [0, 0.05, 0.06], [0, 0, 1]);
  const dialScale = useTransform(scrollYProgress, [0, 0.05, 0.06], [0.6, 0.6, 1]);
  const dialPointer = useTransform(scrollYProgress, (v) =>
    v > 0.055 ? 'auto' : 'none'
  );

  useEffect(() => {
    return smoothProgress.on('change', (v) => {
      if (labelRef.current) {
        labelRef.current.textContent = `${Math.round(v * 100)}%`;
      }
    });
  }, [smoothProgress]);

  return (
    <>
      {/* Top Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary z-50 origin-left"
        style={{ scaleX: smoothProgress }}
      />

      {/* Back-to-top dial */}
      <motion.div
        className="fixed right-8 bottom-8 z-50"
        style={{
          opacity: dialOpacity,
          scale: dialScale,
          pointerEvents: dialPointer,
        }}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="group relative w-16 h-16 cursor-pointer"
        >
          <svg className="w-full h-full transform -rotate-90" aria-hidden="true">
            {/* Track */}
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              className="text-border"
            />
            {/* Progress */}
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              className="text-primary"
              strokeDasharray={CIRCUMFERENCE}
              style={{ strokeDashoffset: dashOffset }}
              strokeLinecap="round"
            />
          </svg>

          {/* Percentage by default, up-arrow on hover */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              ref={labelRef}
              className="text-xs font-bold text-foreground transition-opacity duration-200 group-hover:opacity-0"
            >
              0%
            </span>
            <ArrowUp className="absolute w-5 h-5 text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
          </div>
        </button>
      </motion.div>
    </>
  );
};
