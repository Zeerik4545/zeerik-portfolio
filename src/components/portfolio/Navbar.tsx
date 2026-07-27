import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Home, Sun, Moon, Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "#hero", icon: Home },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

/**
 * Every scrollable section id -> the nav item that should light up for it.
 *
 * Not every section gets its own nav entry. `impact` reads as part of the opening,
 * and `integrations` is a continuation of the project work, so they borrow the
 * neighbouring item's highlight. Without them listed here at all, scrolling
 * through either one would match nothing and snap the indicator back to Home.
 */
const SECTION_TO_NAV: Record<string, string> = {
  hero: "hero",
  impact: "hero",
  about: "about",
  experience: "experience",
  skills: "skills",
  projects: "projects",
  integrations: "projects",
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
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Scroll spy.
     Previously a scroll listener that called getBoundingClientRect on every
     section for every scroll event — a forced layout per frame while scrolling.
     An IntersectionObserver gets the same answer from the compositor and only
     fires when a section actually crosses the line.

     The trigger is a thin band between 15% and 20% of viewport height: whichever
     section is crossing it owns the nav. Both insets must leave the band a
     positive height — e.g. "-180px 0px -100%" would put the bottom edge above the
     top edge and the observer would never report an intersection at all. */
  useEffect(() => {
    const observed = Object.keys(SECTION_TO_NAV)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(SECTION_TO_NAV[entry.target.id] ?? "hero");
          }
        }
      },
      { rootMargin: "-15% 0px -80% 0px", threshold: 0 }
    );

    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    
    // Immediately highlight the clicked section
    const sectionId = href.replace("#", "");
    setActiveSection(sectionId);
  };

  const ThemeToggle = () => (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="relative p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary/50 transition-all duration-300"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.9 }}
    >
      {mounted && isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </motion.button>
  );

  return (
    <motion.nav
      className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className={`navbar-pill transition-all duration-300 ${
        scrolled ? "sm:scale-105" : "scale-100"
      }`}>
        <div className="flex items-center justify-center gap-1">
          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <motion.button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                      layoutId="activeIndicator"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary/50 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Theme Toggle */}
          <div className="w-px h-5 bg-border/70 mx-0.5 md:mx-1" />
          <ThemeToggle />
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 w-56 rounded-2xl border border-border bg-card/95 backdrop-blur-md shadow-lg p-2"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <button
                  key={item.name}
                  onClick={() => { scrollToSection(item.href); setMenuOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};