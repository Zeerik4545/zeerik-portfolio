import { motion, useReducedMotion } from 'framer-motion';

/**
 * Per-character headline reveal.
 *
 * Accessibility: the visible characters are split into individual spans, which
 * screen readers would otherwise announce letter-by-letter. The wrapper carries
 * an aria-label with the intact phrase and the character spans are aria-hidden,
 * so assistive tech reads "Building Scalable Salesforce Solutions" as one string.
 *
 * Under prefers-reduced-motion the split still happens (layout is identical) but
 * every character shares one plain fade with no stagger, offset, or rotation.
 *
 * Keep this to short headlines — one span per character means long paragraphs
 * would balloon the DOM.
 */

// expo.out — matches the easing the design system recommends for headline reveals
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface SplitTextProps {
  text: string;
  className?: string;
  /** Seconds before the first character starts animating. */
  delay?: number;
  /** Seconds between consecutive characters. */
  stagger?: number;
}

export const SplitText = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.015,
}: SplitTextProps) => {
  const shouldReduce = useReducedMotion();

  // Split on words first so a word never wraps mid-way across a line break
  const words = text.split(' ');
  let charIndex = -1;

  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, wordIdx) => (
        <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, i) => {
            charIndex += 1;
            return (
              <motion.span
                key={i}
                aria-hidden="true"
                className="inline-block will-change-transform"
                initial={
                  shouldReduce
                    ? { opacity: 0 }
                    : { opacity: 0, y: 20, rotateX: -40 }
                }
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={
                  shouldReduce
                    ? { duration: 0.3, delay }
                    : {
                        duration: 0.6,
                        delay: delay + charIndex * stagger,
                        ease: EXPO_OUT,
                      }
                }
              >
                {char}
              </motion.span>
            );
          })}
          {/* Real space between words, outside the animated spans */}
          {wordIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
};
