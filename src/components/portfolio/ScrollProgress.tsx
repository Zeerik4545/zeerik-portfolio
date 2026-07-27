import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useRef } from 'react';

/**
 * Top progress hairline plus a back-to-top readout.
 *
 * Everything here is driven by MotionValues rather than React state. The bar and
 * the readout write straight to the DOM node, so scrolling costs zero React
 * renders — an earlier version called setState from a scroll listener and
 * re-rendered the whole component, SVG included, on every scroll event.
 *
 * The percentage label is the one thing that needs real text, so it gets a manual
 * subscription that sets textContent directly.
 *
 * Restyled from a 64px circular dial with a stroked ring to a squared readout
 * with a fill line along its bottom edge — same information, and it matches the
 * flat bordered surfaces the rest of the page uses.
 */

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const labelRef = useRef<HTMLSpanElement>(null);

  // A little spring smoothing stops the bar twitching on trackpad scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  // The readout only appears once you're a little way down the page
  const dialOpacity = useTransform(scrollYProgress, [0, 0.05, 0.07], [0, 0, 1]);
  const dialY = useTransform(scrollYProgress, [0, 0.05, 0.07], [12, 12, 0]);
  const dialPointer = useTransform(scrollYProgress, (v) => (v > 0.06 ? 'auto' : 'none'));

  useEffect(() => {
    return smoothProgress.on('change', (v) => {
      if (labelRef.current) {
        labelRef.current.textContent = String(Math.round(v * 100)).padStart(2, '0');
      }
    });
  }, [smoothProgress]);

  return (
    <>
      {/* Progress hairline — z above the navbar so it reads as the page edge */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[60] origin-left"
        style={{ scaleX: smoothProgress }}
      />

      {/* Back-to-top readout */}
      <motion.div
        className="fixed right-5 bottom-5 md:right-8 md:bottom-8 z-50"
        style={{ opacity: dialOpacity, y: dialY, pointerEvents: dialPointer }}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="group relative w-12 h-12 rounded-sm border border-border bg-background/85 backdrop-blur-md overflow-hidden hover:border-primary/60 transition-colors"
        >
          <span className="absolute inset-0 flex items-center justify-center">
            <span
              ref={labelRef}
              className="font-mono text-[11px] tnum text-muted-foreground transition-opacity duration-200 group-hover:opacity-0"
            >
              00
            </span>
            <ArrowUp className="absolute w-4 h-4 text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
          </span>

          {/* Fill line along the bottom edge */}
          <motion.span
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary origin-left"
            style={{ scaleX: smoothProgress }}
          />
        </button>
      </motion.div>
    </>
  );
};
