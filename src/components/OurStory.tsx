"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";

const timeline = [
  {
    year: "1965",
    title: "The Beginning",
    description:
      "Grandfather Abdul Karim planted the first mango saplings on the fertile hills of Chittagong, establishing our family farm with a dream of growing the finest organic mangoes.",
  },
  {
    year: "1985",
    title: "Growing Legacy",
    description:
      "Second generation took charge, expanding the orchard to 50 acres and introducing rare heritage varieties from across Bengal. The farm became known for exceptional quality.",
  },
  {
    year: "2005",
    title: "Organic Certification",
    description:
      "Received official organic certification, validating decades of chemical-free farming. Started direct-to-consumer sales, bringing fresh mangoes to families across Bangladesh.",
  },
  {
    year: "2020",
    title: "Digital Farm",
    description:
      "Launched our online presence, making premium organic mangoes accessible to everyone. Introduced same-day harvest delivery and premium gift packaging.",
  },
  {
    year: "Today",
    title: "Third Generation",
    description:
      "Now run by three brothers passionate about sustainable farming. We combine traditional wisdom with modern logistics to deliver nature's finest mangoes to your doorstep.",
  },
];

export default function OurStory() {
  return (
    <section id="story" className="py-24 md:py-32 bg-cream dark:bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="inline-block rounded-full bg-leaf-100/80 dark:bg-leaf-800/30 px-4 py-1.5 text-sm font-medium text-leaf-700 dark:text-leaf-300 mb-4">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Three Generations of{" "}
              <span className="text-gradient-leaf">Organic Excellence</span>
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted leading-relaxed">
              Since 1965, our family has nurtured these ancient hills in Chittagong,
              growing mangoes the way nature intended — with patience, love, and
              zero compromise.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-mango-200 via-mango-400 to-leaf-400 dark:from-mango-800 dark:via-mango-600 dark:to-leaf-600" />

          {timeline.map((item, i) => (
            <ScrollReveal
              key={item.year}
              delay={i * 0.1}
              direction={i % 2 === 0 ? "left" : "right"}
            >
              <div
                className={`relative flex items-start gap-8 mb-16 ${
                  i % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block md:w-1/2" />

                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="h-4 w-4 rounded-full gradient-mango shadow-mango"
                  />
                </div>

                <div className="ml-12 md:w-1/2">
                  <span className="inline-block rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-3 py-1 text-xs font-bold text-mango-700 dark:text-mango-400 mb-3">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
