import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

/**
 * Footer — a colophon, not a third contact section.
 *
 * The old one had three infinitely rotating/pulsing lucide icons above a
 * gradient-text copyright. Nothing there was information. This carries the
 * wordmark, the year (computed, so it can't go stale the way the hardcoded 2026
 * would have), the three links, and what the site is built with.
 */

const LINKS = [
  { icon: Github, label: "GitHub", href: "https://github.com/Zeerik4545" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/zeerik-raza/" },
  { icon: Mail, label: "Email", href: "mailto:ask2zeerik@gmail.com" },
];

export const Footer = () => (
  <footer className="border-t border-border">
    <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-12 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div>
          <p className="display text-[clamp(2rem,7vw,4.5rem)] text-foreground/90 leading-none">
            Zeerik Raza
          </p>
          <p className="eyebrow text-muted-foreground mt-4">
            Senior Salesforce Developer — Apex · LWC · Integrations
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {LINKS.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 flex items-center justify-center rounded-sm border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="w-10 h-10 flex items-center justify-center rounded-sm border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="eyebrow text-muted-foreground">
          © {new Date().getFullYear()} Zeerik Raza
        </p>
        <p className="eyebrow text-muted-foreground/70">
          React · Vite · Tailwind · Framer Motion
        </p>
      </div>
    </div>
  </footer>
);
