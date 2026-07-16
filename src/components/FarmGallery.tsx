"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { galleryItems } from "@/data/mangoes";

const categories = ["All", "Orchard", "Harvest", "Packaging", "Quality", "Display"];

const gradients = [
  "from-yellow-200 via-amber-300 to-orange-300",
  "from-green-200 via-emerald-300 to-teal-300",
  "from-amber-200 via-orange-300 to-red-300",
  "from-yellow-300 via-amber-400 to-orange-400",
  "from-lime-200 via-green-300 to-emerald-300",
  "from-orange-200 via-amber-300 to-yellow-300",
  "from-emerald-200 via-green-300 to-lime-300",
  "from-amber-100 via-yellow-200 to-orange-200",
  "from-green-300 via-emerald-400 to-teal-400",
  "from-yellow-200 via-amber-300 to-orange-300",
  "from-lime-100 via-green-200 to-emerald-200",
  "from-amber-200 via-orange-300 to-red-300",
];

export default function FarmGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block rounded-full bg-leaf-100/80 dark:bg-leaf-800/30 px-4 py-1.5 text-sm font-medium text-leaf-700 dark:text-leaf-300 mb-4">
              Gallery
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Life on the{" "}
              <span className="text-gradient-leaf">Farm</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              A glimpse into our organic orchards, from sunrise harvests to
              premium packaging.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex justify-center gap-2 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "gradient-leaf text-white shadow-lg"
                    : "bg-cream-dark dark:bg-surface-elevated text-muted hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 0.03}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative break-inside-avoid overflow-hidden rounded-2xl cursor-pointer group"
                style={{ aspectRatio: item.aspectRatio }}
                onClick={() => setLightbox(i)}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradients[i % gradients.length]}`}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="h-8 w-8 mb-2" />
                  <span className="text-sm font-medium">{item.title}</span>
                  <span className="text-xs opacity-75">{item.category}</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                  <span className="rounded-full bg-black/40 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
                    {item.title}
                  </span>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full aspect-video rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradients[lightbox % gradients.length]}`}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <span className="text-6xl mb-4">📸</span>
                <h3 className="text-2xl font-bold mb-1">
                  {filtered[lightbox]?.title}
                </h3>
                <p className="text-sm opacity-75">
                  {filtered[lightbox]?.category}
                </p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
