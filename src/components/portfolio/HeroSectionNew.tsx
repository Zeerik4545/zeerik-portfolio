import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { useRef } from "react";
import { SplitText } from "./SplitText";

/**
 * Hero — editorial split rather than a centred stack.
 *
 * The previous version was a column of centred elements: avatar, gradient name,
 * badge, headline, paragraph, three buttons, three social pills, scroll cue.
 * Nine stacked centred blocks with nothing establishing hierarchy, and the
 * gradient/shimmer treatment on the name is the single strongest "generated
 * site" tell there is.
 *
 * Now: the name is set as display type at clamp(3rem, 13vw, 10rem) in Satoshi
 * Black and left-aligned, so it acts as the page's masthead. Everything else is
 * metadata arranged around it — mono status line above, a spec table beside the
 * portrait, an integration ticker running full-bleed along the bottom edge.
 */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

/* Runs in the bottom ticker. Ordered so the Salesforce primitives lead and the
   third-party systems follow — it reads as a stack, not a word cloud. */
const TICKER = [
  "Apex",
  "LWC",
  "Aura",
  "Visualforce",
  "Flows",
  "Batch Apex",
  "Triggers",
  "SOQL / SOSL",
  "Platform Events",
  "REST API",
  "SOAP API",
  "Sales Cloud",
  "Service Cloud",
  "Experience Cloud",
];

/* Spec table beside the portrait. Deliberately reads like a datasheet. */
const SPECS: [string, string][] = [
  ["Role", "Senior Salesforce Developer"],
  ["Based", "Lahore, PK — remote"],
  ["Focus", "Integrations · Experience Cloud"],
  ["Certified", "Platform Developer I"],
];

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "https://github.com/Zeerik4545" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/zeerik-raza/" },
  {
    icon: Mail,
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=ask2zeerik@gmail.com&su=Hello+from+Portfolio&body=Hi+Zeerik,+I+came+across+your+portfolio+and+would+like+to+connect!",
    /* Gmail compose is blocked by some popup settings; fall back to the local
       mail client rather than leaving the click dead. */
    fallback:
      "mailto:ask2zeerik@gmail.com?subject=Hello from Portfolio&body=Hi Zeerik, I came across your portfolio and would like to connect!",
  },
];

export const HeroSectionNew = () => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Gentle departure as the hero scrolls away. Translate opts out under reduced
  // motion; opacity is safe to keep either way.
  const y = useTransform(scrollYProgress, [0, 1], shouldReduce ? ["0%", "0%"] : ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const goTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden pt-24"
    >
      {/* Hairline column guides — structural depth, no blurred orbs */}
      <div
        className="absolute inset-x-0 top-0 bottom-14 bg-guides opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-[1320px] mx-auto px-5 md:px-8 flex-1 flex flex-col justify-center pb-14"
      >
        {/* ── Status line ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3 md:gap-4 mb-8 md:mb-10"
        >
          <span className="pulse-dot" aria-hidden="true" />
          <span className="eyebrow text-foreground">Available for work</span>
          <span className="rule flex-1" aria-hidden="true" />
          <span className="eyebrow text-muted-foreground hidden sm:inline">
            5+ years · 15+ projects
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* ── Left: masthead ── */}
          <div className="lg:col-span-7">
            <h1 className="display text-[clamp(3rem,13vw,9.5rem)] text-foreground">
              <span className="block">
                <SplitText text="Zeerik" delay={0.15} stagger={0.03} />
              </span>
              <span className="block text-primary">
                <SplitText text="Raza" delay={0.34} stagger={0.03} />
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EXPO_OUT }}
              className="mt-8 md:mt-10 max-w-xl"
            >
              <p className="text-lg md:text-xl text-foreground leading-snug font-medium">
                I build Salesforce orgs that hold up under real data volumes —
                Apex, LWC, and the integrations that keep everything else in sync.
              </p>
              <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                Five years across Sales Cloud, Service Cloud and Experience Cloud.
                Eleven production integrations. Equally comfortable declarative or
                programmatic, and biased toward whichever survives the next admin.
              </p>
            </motion.div>

            {/* ── Actions ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.68, ease: EXPO_OUT }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <button onClick={() => goTo("projects")} className="btn-signal group">
                View the work
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button onClick={() => goTo("contact")} className="btn-outline group">
                Get in touch
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a href="/Zeerik-Raza-Resume.pdf" download className="btn-outline group">
                <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                CV
              </a>

              <span className="hidden sm:block w-px h-6 bg-border mx-1" aria-hidden="true" />

              <div className="flex items-center gap-1">
                {SOCIALS.map(({ icon: Icon, label, href, fallback }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    onClick={
                      fallback
                        ? (e) => {
                            e.preventDefault();
                            const win = window.open(href, "_blank");
                            if (!win) window.location.href = fallback;
                          }
                        : undefined
                    }
                    className="w-10 h-10 flex items-center justify-center rounded-sm border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right: portrait + spec table ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EXPO_OUT }}
            /* Capped at 400px on lg rather than filling the 5-column track: at
               full width the 4:5 portrait plus its spec table runs past 100svh
               and pushes the bottom ticker off screen. */
            className="lg:col-span-5 lg:pt-2 max-w-sm lg:max-w-[400px] lg:ml-auto w-full"
          >
            <div className="panel overflow-hidden group">
              <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden bg-background-secondary">
                <img
                  src="/zeerik.jpg"
                  alt="Zeerik Raza"
                  className="w-full h-full object-cover object-center grayscale-[0.4] contrast-[1.04] transition-[filter,transform] duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
                />
                {/* Corner brackets — a registration mark, not a frame */}
                <span className="absolute top-3 left-3 w-5 h-5 border-l-2 border-t-2 border-signal" aria-hidden="true" />
                <span className="absolute bottom-3 right-3 w-5 h-5 border-r-2 border-b-2 border-signal" aria-hidden="true" />
              </div>

              <dl className="divide-y divide-border border-t border-border">
                {SPECS.map(([key, value]) => (
                  <div key={key} className="flex items-baseline gap-4 px-4 py-2.5">
                    {/* 88px, not 68px: "Certified" at 11px mono with 0.22em
                        tracking is 84px wide and was colliding with its value */}
                    <dt className="eyebrow text-muted-foreground w-[88px] shrink-0">{key}</dt>
                    <dd className="text-[13px] text-foreground leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Bottom ticker ──
          Full-bleed and outside the parallax wrapper, so it stays welded to the
          viewport edge as the content above drifts. */}
      <div className="relative z-10 border-y border-border bg-background/60 backdrop-blur-sm py-3 overflow-hidden">
        {/* aria-hidden: this is the same stack already listed in the Skills
            section — announcing 28 duplicated marquee items adds nothing. */}
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {TICKER.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-6 px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground whitespace-nowrap"
                >
                  {item}
                  <span className="w-1 h-1 rounded-full bg-primary/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
