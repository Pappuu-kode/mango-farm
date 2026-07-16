"use client";

import { motion } from "framer-motion";
import {
  Sprout,
  Flower2,
  Cherry,
  Sun,
  Hand,
  CheckCircle,
  Package,
  Truck,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { harvestSteps } from "@/data/mangoes";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sprout,
  Flower: Flower2,
  Cherry,
  Sun,
  Hand,
  CheckCircle,
  Package,
  Truck,
};

const gradientColors = [
  "from-leaf-400 to-leaf-600",
  "from-pink-400 to-rose-500",
  "from-green-400 to-emerald-500",
  "from-yellow-400 to-orange-500",
  "from-amber-400 to-orange-500",
  "from-mango-400 to-mango-600",
  "from-blue-400 to-indigo-500",
  "from-leaf-500 to-leaf-700",
];

export default function HarvestProcess() {
  return (
    <section className="py-24 md:py-32 bg-cream dark:bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="inline-block rounded-full bg-leaf-100/80 dark:bg-leaf-800/30 px-4 py-1.5 text-sm font-medium text-leaf-700 dark:text-leaf-300 mb-4">
              Our Process
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              From{" "}
              <span className="text-gradient-leaf">Tree to Table</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              Every step is guided by nature and perfected by three generations
              of organic farming expertise.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative max-w-5xl mx-auto">
          <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-leaf-300 via-mango-400 to-leaf-500 dark:from-leaf-700 dark:via-mango-600 dark:to-leaf-700" />

          {harvestSteps.map((step, i) => {
            const Icon = iconMap[step.icon] || CheckCircle;
            const isLeft = i % 2 === 0;

            return (
              <ScrollReveal
                key={step.step}
                delay={i * 0.08}
                direction={isLeft ? "left" : "right"}
              >
                <div
                  className={`relative flex items-center mb-12 md:mb-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="hidden md:block md:w-1/2">
                    <div
                      className={`${
                        isLeft ? "text-right pr-12" : "text-left pl-12"
                      }`}
                    >
                      <span className="text-xs font-bold text-mango-600 dark:text-mango-400 tracking-wider uppercase">
                        Step {step.step} · {step.duration}
                      </span>
                      <h3 className="text-xl font-bold mt-1 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed max-w-sm inline-block">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    whileInView={{ scale: [0, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`absolute left-4 md:left-1/2 -translate-x-1/2 z-10 h-12 w-12 rounded-full bg-gradient-to-br ${
                      gradientColors[i % gradientColors.length]
                    } flex items-center justify-center text-white shadow-lg`}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>

                  <div className="md:hidden ml-16">
                    <span className="text-xs font-bold text-mango-600 dark:text-mango-400 tracking-wider uppercase">
                      Step {step.step} · {step.duration}
                    </span>
                    <h3 className="text-xl font-bold mt-1 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="hidden md:block md:w-1/2" />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
