"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  ShieldCheck,
  Hand,
  Sun,
  Ban,
  Gem,
  Truck,
  TreePine,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const features = [
  {
    icon: Leaf,
    title: "100% Organic",
    description:
      "Grown without synthetic pesticides or fertilizers. Pure organic farming methods.",
    color: "text-leaf-600 dark:text-leaf-400",
    bg: "bg-leaf-50 dark:bg-leaf-900/20",
  },
  {
    icon: ShieldCheck,
    title: "Non-GMO",
    description:
      "Heritage mango varieties passed down through generations. Never genetically modified.",
    color: "text-mango-600 dark:text-mango-400",
    bg: "bg-mango-50 dark:bg-mango-200/10",
  },
  {
    icon: Hand,
    title: "Hand Picked",
    description:
      "Every mango is carefully selected by experienced farmers at the perfect moment.",
    color: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-900/20",
  },
  {
    icon: Sun,
    title: "Natural Ripening",
    description:
      "No chemicals or artificial ripening agents. Pure sun-ripened perfection.",
    color: "text-gold-600 dark:text-gold-400",
    bg: "bg-mango-50 dark:bg-mango-200/10",
  },
  {
    icon: Ban,
    title: "No Chemicals",
    description:
      "Zero post-harvest chemicals. What you receive is exactly what nature intended.",
    color: "text-red-500 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-900/20",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description:
      "5-point quality inspection ensures only the finest mangoes reach your table.",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-900/20",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Same-day harvest, temperature-controlled logistics. Fresh to your door.",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    icon: TreePine,
    title: "Farm Direct",
    description:
      "No middlemen. Directly from our family farm in Chittagong to your family.",
    color: "text-leaf-700 dark:text-leaf-300",
    bg: "bg-leaf-50 dark:bg-leaf-900/20",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-4 py-1.5 text-sm font-medium text-mango-700 dark:text-mango-400 mb-4">
              Why Choose Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Nature&apos;s Best,{" "}
              <span className="text-gradient-mango">Delivered Fresh</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              Every mango tells a story of tradition, care, and uncompromising quality.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-6 h-full"
              >
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${feature.bg}`}
                >
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
