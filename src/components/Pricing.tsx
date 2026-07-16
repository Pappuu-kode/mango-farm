"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { pricingPlans } from "@/data/mangoes";
import { cn } from "@/lib/utils";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-cream dark:bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-4 py-1.5 text-sm font-medium text-mango-700 dark:text-mango-400 mb-4">
              Pricing
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Simple,{" "}
              <span className="text-gradient-mango">Transparent Pricing</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              Premium organic mangoes at fair prices. Every order supports
              local farming families.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <ScrollReveal key={plan.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "relative glass-card p-6 h-full flex flex-col",
                  plan.popular &&
                    "border-2 border-mango-400 dark:border-mango-600 shadow-mango"
                )}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-4 py-1 text-xs font-bold text-white",
                        plan.popular ? "gradient-mango" : "gradient-leaf"
                      )}
                    >
                      <Sparkles className="h-3 w-3" />
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <p className="text-sm text-muted mt-1">{plan.weight}</p>
                </div>

                <div className="mb-6">
                  {plan.price > 0 ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold">
                        ৳{plan.price.toLocaleString()}
                      </span>
                      {plan.originalPrice && (
                        <span className="text-lg text-muted line-through">
                          ৳{plan.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-2xl font-bold">Custom Quote</span>
                  )}
                  {plan.discount && (
                    <span className="inline-block mt-1 rounded-full bg-leaf-100 dark:bg-leaf-800/30 px-2.5 py-0.5 text-xs font-bold text-leaf-700 dark:text-leaf-300">
                      {plan.discount}
                    </span>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm"
                    >
                      <Check className="h-4 w-4 text-leaf-500 mt-0.5 shrink-0" />
                      <span className="text-foreground/70">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={cn(
                    "magnetic-btn flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all w-full",
                    plan.popular
                      ? "gradient-mango text-white shadow-mango hover:shadow-mango-lg"
                      : "border-2 border-border hover:border-mango-300 dark:hover:border-mango-600 hover:bg-mango-50 dark:hover:bg-mango-200/10"
                  )}
                >
                  {plan.price > 0 ? "Order Now" : "Contact Us"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <p className="text-center mt-12 text-sm text-muted">
            All prices in Bangladeshi Taka (BDT). Free delivery for orders
            above 5 KG in Chittagong. COD available nationwide.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
