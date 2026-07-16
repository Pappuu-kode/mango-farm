"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Star, Shield, Leaf } from "lucide-react";

const badges = [
  { icon: Leaf, label: "100% Organic" },
  { icon: Shield, label: "Chemical Free" },
  { icon: Star, label: "Farm Fresh" },
  { icon: Check, label: "Premium Quality" },
];

const floatingMangos = [
  { emoji: "🥭", top: "15%", left: "8%", delay: 0, size: "text-5xl", animClass: "animate-float" },
  { emoji: "🥭", top: "25%", right: "10%", delay: 1, size: "text-6xl", animClass: "animate-float-delayed" },
  { emoji: "🥭", bottom: "20%", left: "15%", delay: 2, size: "text-4xl", animClass: "animate-float-slow" },
  { emoji: "🥭", top: "60%", right: "5%", delay: 0.5, size: "text-5xl", animClass: "animate-float" },
  { emoji: "🍃", top: "10%", right: "25%", delay: 1.5, size: "text-4xl", animClass: "animate-float-slow" },
  { emoji: "🍃", bottom: "30%", right: "20%", delay: 2.5, size: "text-3xl", animClass: "animate-float-delayed" },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden gradient-hero"
    >
      {floatingMangos.map((m, i) => (
        <span
          key={i}
          className={`absolute ${m.size} ${m.animClass} opacity-20 dark:opacity-10 select-none pointer-events-none hidden md:block`}
          style={{ top: m.top, left: m.left, right: m.right, bottom: m.bottom, animationDelay: `${m.delay}s` }}
        >
          {m.emoji}
        </span>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-leaf-100/80 dark:bg-leaf-800/30 px-4 py-2 text-sm font-medium text-leaf-700 dark:text-leaf-300"
          >
            <span className="flex h-2 w-2 rounded-full bg-leaf-500 animate-pulse" />
            Harvest Season 2025 — Now Available
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight"
          >
            Farm Fresh{" "}
            <span className="text-gradient-mango">Organic</span>
            <br />
            Mangoes From{" "}
            <span className="text-gradient-leaf">Chittagong</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg md:text-xl text-muted leading-relaxed"
          >
            Three generations of organic farming, hand-picked perfection,
            and naturally ripened mangoes delivered fresh from our family
            farm in Chittagong to your doorstep across Bangladesh.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollTo("pricing")}
              className="magnetic-btn group flex items-center gap-2 rounded-full gradient-mango px-8 py-4 text-base font-semibold text-white shadow-mango-lg transition-all hover:shadow-[0_8px_40px_rgba(255,193,7,0.3)]"
            >
              Order Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo("mangoes")}
              className="magnetic-btn flex items-center gap-2 rounded-full border-2 border-mango-300 dark:border-mango-600 px-8 py-4 text-base font-semibold text-foreground/80 transition-all hover:bg-mango-50 dark:hover:bg-mango-200/10"
            >
              View Mangoes
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16 flex flex-wrap gap-6"
          >
            {badges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-sm font-medium text-foreground/60 dark:text-foreground/50"
              >
                <badge.icon className="h-4 w-4 text-mango-600" />
                {badge.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
