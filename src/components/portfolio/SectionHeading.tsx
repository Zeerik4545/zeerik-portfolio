import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * The one section header used by every band on the page.
 *
 * Previously each section rolled its own — three floating lucide icons, a
 * centred gradient-text title, a centred lead. Ten sections meant ten slightly
 * different headers, so nothing read as a system.
 *
 * This is left-aligned and indexed: a mono `01 / EXPERIENCE` eyebrow over a
 * hairline rule, then the display title. The index is what ties the page
 * together — it turns a scroll into a document with numbered parts.
 */

interface SectionHeadingProps {
  /** Two-digit section index, e.g. "03". */
  index: string;
  /** Short mono label, rendered uppercase. */
  label: string;
  /** Display title. Pass a fragment to accent a run with <span className="text-primary">. */
  title: ReactNode;
  /** Optional lead paragraph under the title. */
  lead?: ReactNode;
  /** Optional right-aligned metadata, shown on the eyebrow row from md up. */
  meta?: ReactNode;
  id?: string;
  className?: string;
}

export const SectionHeading = ({
  index,
  label,
  title,
  lead,
  meta,
  id,
  className = "",
}: SectionHeadingProps) => (
  <motion.header
    className={className}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
  >
    {/* Eyebrow row: index, label, then a rule that eats the remaining width */}
    <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
      <span className="eyebrow text-primary shrink-0">{index}</span>
      <span className="eyebrow text-muted-foreground shrink-0">{label}</span>
      <span className="rule flex-1" aria-hidden="true" />
      {meta && (
        <span className="eyebrow text-muted-foreground shrink-0 hidden md:inline">
          {meta}
        </span>
      )}
    </div>

    <h2
      id={id}
      className="text-[clamp(2rem,5.5vw,3.75rem)] font-bold tracking-[-0.03em] leading-[1.02] text-foreground max-w-[22ch]"
    >
      {title}
    </h2>

    {lead && (
      <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
        {lead}
      </p>
    )}
  </motion.header>
);
