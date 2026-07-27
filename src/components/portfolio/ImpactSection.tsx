import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingDown, TrendingUp, Plug } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

/**
 * Outcome metrics, surfaced high on the page.
 *
 * These numbers previously only existed inside the collapsed "What I did" list on
 * the project cards, behind a "View more" click. They are the most persuasive
 * content on the site, so they get their own band above the fold-and-a-half.
 *
 * Every figure is attributed to the client it came from — an unattributed
 * percentage reads as decoration, an attributed one reads as a case study.
 */

// back.out(1.4) — the overshoot easing the design system pairs with grid staggers
const BACK_OUT = [0.34, 1.56, 0.64, 1] as const;

interface Metric {
  value: number;
  suffix: string;
  direction: "up" | "down" | "neutral";
  label: string;
  client: string;
}

const METRICS: Metric[] = [
  {
    value: 40,
    suffix: "%",
    direction: "down",
    label: "Faster document collection",
    client: "LUKE",
  },
  {
    value: 35,
    suffix: "%",
    direction: "up",
    label: "Processing efficiency",
    client: "LUKE",
  },
  {
    value: 30,
    suffix: "%",
    direction: "up",
    label: "Recruiter productivity",
    client: "LUKE",
  },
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
  up: TrendingUp,
  down: TrendingDown,
  neutral: Plug,
} as const;

export const ImpactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="relative py-16 px-4 overflow-hidden"
    >
      {/* Hairline rules instead of blurred orbs — this band should read as data, not atmosphere */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">
            Measured Outcomes
          </p>
          <h2
            id="impact-heading"
            className="text-3xl md:text-4xl font-bold text-foreground"
          >
            Shipped work, with the numbers attached
          </h2>
        </motion.div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {METRICS.map((metric, index) => {
            const Icon = DIRECTION_ICON[metric.direction];
            return (
              <motion.div
                key={metric.label}
                /* DOM order is dt-then-dd to keep the <dl> valid; `order-*` puts the
                   number above its label visually. */
                className="group relative flex flex-col p-6 rounded-xl bg-card/60 border border-border/40 hover:border-primary/40 transition-colors duration-300"
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: BACK_OUT,
                }}
              >
                <dt className="order-2 text-sm text-muted-foreground leading-snug mb-3">
                  {metric.label}
                </dt>
                <dd className="order-1">
                  <Icon
                    className={`w-5 h-5 mb-4 ${
                      metric.direction === "neutral"
                        ? "text-muted-foreground"
                        : "text-primary"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="block text-4xl md:text-5xl font-bold text-foreground tabular-nums tracking-tight mb-2">
                    <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                  </span>
                </dd>
                <dd className="order-3 mt-auto">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-secondary/60 text-muted-foreground border border-border/40">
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
