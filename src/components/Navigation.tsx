"use client";

import { useState, useEffect } from "react";
import { Menu, X, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DarkModeToggle from "@/components/DarkModeToggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Farm", href: "#story" },
  { label: "Mangoes", href: "#mangoes" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "glass py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => scrollTo("#home")}
            className="flex items-center gap-2 group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-mango text-white transition-transform group-hover:scale-110">
              <Leaf className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-foreground font-display">
              Mango<span className="text-mango-600">Farm</span>
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-colors rounded-full",
                  activeSection === link.href.replace("#", "")
                    ? "text-mango-700 dark:text-mango-400"
                    : "text-foreground/70 hover:text-foreground"
                )}
              >
                {activeSection === link.href.replace("#", "") && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-full bg-mango-100/80 dark:bg-mango-200/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <DarkModeToggle />
            <button
              onClick={() => scrollTo("#pricing")}
              className="magnetic-btn rounded-full gradient-mango px-6 py-2.5 text-sm font-semibold text-white shadow-mango transition-all hover:shadow-mango-lg"
            >
              Order Now
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <DarkModeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-mango-50/80 dark:bg-mango-200/10"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-40 glass border-t border-border lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-6 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={cn(
                    "block w-full rounded-xl px-4 py-3 text-left text-base font-medium transition-colors",
                    activeSection === link.href.replace("#", "")
                      ? "bg-mango-100/80 dark:bg-mango-200/10 text-mango-700 dark:text-mango-400"
                      : "text-foreground/70 hover:bg-cream-dark dark:hover:bg-surface-elevated"
                  )}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("#pricing")}
                className="mt-4 w-full rounded-full gradient-mango px-6 py-3 text-center text-sm font-semibold text-white shadow-mango"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
