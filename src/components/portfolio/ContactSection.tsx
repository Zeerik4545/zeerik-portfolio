import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

/**
 * Contact — the close.
 *
 * Was a rounded glass card with a gradient-text heading, a "Sparkles" badge, a
 * three-up stat row, three magnetic-hover link tiles and then the same three
 * links again as a circular social row. Two of those elements were duplicates of
 * each other and one was a duplicate of the hero.
 *
 * Now: one display-scale statement, and a bordered table of exactly three ways to
 * reach him. The rows are large hit targets on touch and the whole row is the
 * link, not just the label.
 */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const EMAIL = "ask2zeerik@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Hello+from+Portfolio&body=Hi+Zeerik,+I+came+across+your+portfolio+and+would+like+to+connect!`;
const MAILTO = `mailto:${EMAIL}?subject=Hello from Portfolio&body=Hi Zeerik, I came across your portfolio and would like to connect!`;

interface Channel {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  /* Gmail's compose URL is blocked by some popup blockers; fall back to the local
     mail client rather than leaving the row dead. */
  fallback?: string;
}

const CHANNELS: Channel[] = [
  { icon: Mail, label: "Email", value: EMAIL, href: GMAIL_COMPOSE, fallback: MAILTO },
  { icon: Github, label: "GitHub", value: "@Zeerik4545", href: "https://github.com/Zeerik4545" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "in/zeerik-raza",
    href: "https://www.linkedin.com/in/zeerik-raza/",
  },
];

const FACTS: [string, string][] = [
  ["Response", "Under 24 hours"],
  ["Timezone", "UTC+5 — overlaps US mornings & EU afternoons"],
  ["Open to", "Contract, full-time remote, and one-off integration work"],
];

export const ContactSection = () => (
  <section id="contact" className="relative scroll-mt-20">
    <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
      <SectionHeading
        index="07"
        label="Contact"
        meta="Available for work"
        title={
          <>
            Let's build <span className="text-primary">something that lasts</span>
          </>
        }
        lead="A Salesforce project in mind, a tricky integration that keeps failing silently, or just a conversation — all welcome."
        className="mb-14 md:mb-20"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* ── Facts ── */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EXPO_OUT }}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="pulse-dot" aria-hidden="true" />
            <span className="eyebrow text-primary">Currently taking work</span>
          </div>

          <dl className="mt-8 border-t border-border">
            {FACTS.map(([key, value]) => (
              <div key={key} className="py-4 border-b border-border">
                <dt className="eyebrow text-muted-foreground mb-1.5">{key}</dt>
                <dd className="text-sm md:text-base text-foreground leading-snug">{value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={GMAIL_COMPOSE}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              const win = window.open(GMAIL_COMPOSE, "_blank");
              if (!win) window.location.href = MAILTO;
            }}
            className="btn-signal group mt-8"
          >
            Start a conversation
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        {/* ── Channels ── */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EXPO_OUT }}
        >
          <div className="border-t border-border">
            {CHANNELS.map(({ icon: Icon, label, value, href, fallback }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={
                  fallback
                    ? (e) => {
                        e.preventDefault();
                        const win = window.open(href, "_blank");
                        if (!win) window.location.href = fallback;
                      }
                    : undefined
                }
                className="group flex items-center gap-4 md:gap-6 py-6 md:py-7 border-b border-border hover:bg-card transition-colors"
              >
                <span className="font-mono text-[10px] text-muted-foreground/60 tnum shrink-0 w-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                <span className="flex-1 min-w-0">
                  <span className="block eyebrow text-muted-foreground mb-1">{label}</span>
                  <span className="block text-base md:text-xl font-medium text-foreground truncate group-hover:text-primary transition-colors">
                    {value}
                  </span>
                </span>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground shrink-0 transition-transform group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
