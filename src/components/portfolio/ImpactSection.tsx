import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Network } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

/**
 * Outcome metrics, as a data strip directly under the hero.
 *
 * These numbers otherwise only exist inside the collapsed "What I did" list on a
 * project card, behind a click. They are the most persuasive content on the site,
 * so they get the first band below the fold.
 *
 * Every figure is attributed to the client it came from — an unattributed
 * percentage reads as decoration, an attributed one reads as a case study.
 *
 * Styled as one bordered instrument panel rather than four rounded cards: shared
 * dividers, tabular figures, no shadows. It should read as a readout.
 */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface Metric {
  value: number;
  suffix: string;
  direction: "up" | "down" | "neutral";
  label: string;
  client: string;
}

const METRICS: Metric[] = [
  { value: 40, suffix: "%", direction: "down", label: "Faster document collection", client: "LUKE" },
  { value: 35, suffix: "%", direction: "up", label: "Processing efficiency", client: "LUKE" },
  { value: 30, suffix: "%", direction: "up", label: "Recruiter productivity", client: "LUKE" },
  {
    // Keep in step with the ITpipes entries in IntegrationFlowSection:
    // Gong, Outreach, Zendesk, Jira, Nalpeiron, Keygen.
    value: 6,
    suffix: "",
    direction: "neutral",
    label: "Systems integrated in one org",
    client: "ITpipes",
  },
];

const DIRECTION_ICON = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  neutral: Network,
} as const;

export const ImpactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="relative border-b border-border"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-14 md:py-20" ref={ref}>
        <motion.div
          className="flex items-center gap-3 md:gap-4 mb-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow text-primary shrink-0">Measured outcomes</span>
          <span className="rule flex-1" aria-hidden="true" />
          <h2 id="impact-heading" className="eyebrow text-muted-foreground shrink-0 hidden sm:inline">
            Shipped work, numbers attached
          </h2>
        </motion.div>

        {/* Bordered readout. The dividers are drawn with border-l on every cell
            except the first in each row, so the grid never doubles up a line. */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
          {METRICS.map((metric, index) => {
            const Icon = DIRECTION_ICON[metric.direction];
            return (
              <motion.div
                key={metric.label}
                className="group relative flex flex-col p-5 md:p-7 border-r border-b border-border hover:bg-card transition-colors duration-300"
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.07, ease: EXPO_OUT }}
              >
                {/* DOM order is dt-then-dd for a valid <dl>; `order-*` puts the
                    figure above its label visually. */}
                <dd className="order-1 flex items-start gap-2">
                  <span className="block text-[clamp(2.5rem,6vw,4rem)] font-black tnum tracking-[-0.04em] leading-none text-foreground">
                    <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                  </span>
                  <Icon
                    className={`w-4 h-4 mt-1.5 shrink-0 ${
                      metric.direction === "neutral" ? "text-muted-foreground" : "text-primary"
                    }`}
                    aria-hidden="true"
                  />
                </dd>
                <dt className="order-2 mt-4 text-sm text-muted-foreground leading-snug max-w-[22ch]">
                  {metric.label}
                </dt>
                <dd className="order-3 mt-5 pt-4 border-t border-border/60">
                  <span className="eyebrow text-muted-foreground group-hover:text-primary transition-colors">
                    {metric.client}
                  </span>
                </dd>
              </motion.div>
            );
          })}
        </dl>
      </div>
    </section>
  );
};
