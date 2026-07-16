"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Calendar,
  Droplets,
  TrendingUp,
  Star,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { mangoVarieties, type MangoVariety } from "@/data/mangoes";
import { cn } from "@/lib/utils";

const filterTabs = ["All", "Best Sellers", "Premium", "Value"];

function SweetnessBar({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 flex-1 rounded-full bg-mango-100 dark:bg-mango-200/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full gradient-mango"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        />
      </div>
      <span className="text-xs font-semibold text-mango-700 dark:text-mango-400 w-8">
        {level}%
      </span>
    </div>
  );
}

function MangoCard({ mango }: { mango: MangoVariety }) {
  const gradients: Record<string, string> = {
    rupali: "from-yellow-300 via-amber-400 to-orange-400",
    haribhanga: "from-amber-300 via-orange-400 to-red-400",
    himsagar: "from-yellow-200 via-amber-300 to-yellow-400",
    langra: "from-lime-300 via-yellow-400 to-amber-400",
    amrapali: "from-orange-300 via-red-400 to-rose-400",
    fazli: "from-yellow-200 via-orange-300 to-amber-400",
    gopalbhog: "from-amber-200 via-orange-300 to-amber-500",
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="glass-card overflow-hidden group h-full flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-110",
            gradients[mango.id] || "from-yellow-300 to-orange-400"
          )}
        />
        <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-60">
          🥭
        </div>
        {mango.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 dark:bg-surface/90 px-3 py-1 text-xs font-bold text-mango-700 shadow-sm">
            {mango.badge}
          </span>
        )}
        <div
          className={cn(
            "absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold",
            mango.inStock
              ? "bg-leaf-500/90 text-white"
              : "bg-red-500/90 text-white"
          )}
        >
          {mango.inStock ? "In Stock" : "Sold Out"}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold">{mango.name}</h3>
          <span className="text-lg font-bold text-mango-700 dark:text-mango-400 whitespace-nowrap">
            ৳{mango.pricePerKg}
            <span className="text-xs font-normal text-muted">/kg</span>
          </span>
        </div>

        <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-2 flex-1">
          {mango.description}
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-muted">
            <Calendar className="h-3.5 w-3.5" />
            <span>{mango.season}</span>
            <span className="mx-1">·</span>
            <Droplets className="h-3.5 w-3.5" />
            <span>{mango.weight}</span>
          </div>

          <div>
            <div className="flex items-center gap-1 mb-1.5">
              <TrendingUp className="h-3 w-3 text-mango-600" />
              <span className="text-xs font-medium text-muted">Sweetness</span>
            </div>
            <SweetnessBar level={mango.sweetness} />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {mango.bestFor.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-mango-50 dark:bg-mango-200/10 px-2.5 py-0.5 text-[11px] font-medium text-mango-700 dark:text-mango-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          disabled={!mango.inStock}
          className={cn(
            "mt-4 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all",
            mango.inStock
              ? "gradient-mango text-white shadow-mango hover:shadow-mango-lg magnetic-btn"
              : "bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
          )}
        >
          <ShoppingBag className="h-4 w-4" />
          {mango.inStock ? "Add to Order" : "Out of Stock"}
        </button>
      </div>
    </motion.div>
  );
}

export default function MangoCollection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? mangoVarieties
      : activeFilter === "Best Sellers"
        ? mangoVarieties.filter(
            (m) => m.badge === "Best Seller" || m.badge === "Premium"
          )
        : activeFilter === "Premium"
          ? mangoVarieties.filter(
              (m) => m.pricePerKg >= 340
            )
          : mangoVarieties.filter((m) => m.badge === "Value Pick");

  return (
    <section id="mangoes" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-4 py-1.5 text-sm font-medium text-mango-700 dark:text-mango-400 mb-4">
              Our Collection
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Premium{" "}
              <span className="text-gradient-mango">Organic Mangoes</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              Seven exquisite varieties, each with its own unique flavor story.
              Harvested at peak ripeness for the ultimate taste experience.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex justify-center gap-2 mb-12 flex-wrap">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all",
                  activeFilter === tab
                    ? "gradient-mango text-white shadow-mango"
                    : "bg-cream-dark dark:bg-surface-elevated text-muted hover:text-foreground"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((mango, i) => (
              <ScrollReveal key={mango.id} delay={i * 0.05}>
                <MangoCard mango={mango} />
              </ScrollReveal>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted">
            <p className="text-lg">No mangoes found for this filter.</p>
          </div>
        )}
      </div>
    </section>
  );
}
