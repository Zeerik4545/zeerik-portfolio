import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ReactNode, useRef } from 'react';

/**
 * Wrapper that gives its child a subtle pull toward the cursor.
 *
 * The displacement is deliberately small (8px by default). A magnetic button that
 * visibly chases the pointer reads as a gimmick and makes the target harder to
 * click; at this amplitude it registers as responsiveness rather than movement,
 * and the button stays under the cursor.
 *
 * Pointer position is applied through `style`, which MotionConfig's reducedMotion
 * doesn't intercept, so the preference is checked here directly. It also bails on
 * devices without a fine pointer — there's no cursor to be magnetic toward, and
 * on touch the transform would only fight the tap.
 */

interface MagneticButtonProps {
  children: ReactNode;
  /** Maximum pull in px at the edge of the element. */
  strength?: number;
  className?: string;
}

export const MagneticButton = ({
  children,
  strength = 8,
  className = '',
}: MagneticButtonProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  const handleMove = (e: React.MouseEvent) => {
    if (shouldReduce) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    // -1..1 across each axis, scaled to the pull limit
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(dx * strength * 2);
    y.set(dy * strength * 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};
