import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";

/**
 * Slim full-width bar, replacing the floating rounded pill.
 *
 * The pill was a widget hovering over the page; this is chrome — a hairline rule
 * at the top of the document with mono nav labels, which is what the rest of the
 * design system reads like. It is transparent over the hero and picks up a
 * blurred ground plus its bottom border once you scroll past it.
 */

const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Work", href: "#projects" },
  { name: "Systems", href: "#integrations" },
  { name: "Credentials", href: "#certificates" },
];

/**
 * Every scrollable section id -> the nav item that should light up for it.
 *
 * Not every section gets its own nav entry. `impact` reads as part of the
 * opening and `contact` is reached by the CTA rather than a link, so they borrow
 * a neighbour's highlight or none at all. Sections missing from this map would
 * match nothing while scrolling and snap the indicator back to the start.
 */
const SECTION_TO_NAV: Record<string, string> = {
  hero: "",
  impact: "",
  about: "about",
  experience: "experience",
  skills: "skills",
  projects: "projects",
  integrations: "integrations",
  certificates: "certificates",
  contact: "contact",
};

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Scroll spy via IntersectionObserver rather than a scroll listener that
     measures every section each frame. The trigger is a thin band between 12%
     and 20% of viewport height: whichever section crosses it owns the nav. Both
     insets must leave that band a positive height, or the observer never reports
     an intersection at all. */
  useEffect(() => {
    const observed = Object.keys(SECTION_TO_NAV)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(SECTION_TO_NAV[entry.target.id] ?? "");
          }
        }
      },
      { rootMargin: "-12% 0px -80% 0px", threshold: 0 }
    );

    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(href.replace("#", ""));
  };

  return (
    <motion.nav
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Back to top"
        >
          <span className="w-7 h-7 rounded-sm bg-signal text-signal-foreground font-mono text-[11px] font-medium flex items-center justify-center tracking-tight">
            ZR
          </span>
          <span className="hidden sm:block font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
            Zeerik Raza
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`relative px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="navActive"
                    className="absolute left-3 right-3 -bottom-px h-px bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            {/* mounted gate: resolvedTheme is undefined on the server pass and on
                the first client render, so rendering the icon before that would
                flip it after hydration */}
            {mounted && isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Contact isn't in navItems — it lives here as the standing CTA — so it
              carries its own active state rather than borrowing a neighbour's. */}
          <button
            onClick={() => scrollToSection("#contact")}
            className={`hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-sm border font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
              activeSection === "contact"
                ? "border-primary/60 bg-primary/[0.08] text-primary"
                : "border-border text-foreground hover:border-primary/60 hover:bg-primary/[0.06]"
            }`}
          >
            Contact
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            {menuOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <div className="px-5 py-3">
              {[...navItems, { name: "Contact", href: "#contact" }].map((item, i) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      scrollToSection(item.href);
                      setMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 py-3 border-b border-border/60 last:border-0 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    <span className="text-[10px] opacity-50 tnum">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
