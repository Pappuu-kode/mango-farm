"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTABanner() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero opacity-50" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-mango-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-leaf-300/20 rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <div className="glass-card p-12 md:p-16 rounded-3xl shadow-mango-lg">
            <div className="inline-flex items-center gap-2 rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-4 py-1.5 text-sm font-medium text-mango-700 dark:text-mango-400 mb-6">
              <Sparkles className="h-4 w-4" />
              Limited Harvest — Order Now
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Taste the Difference of{" "}
              <span className="text-gradient-mango">Truly Organic</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              Don&apos;t miss this season&apos;s harvest. Our mangoes sell out fast
              every year. Secure your order now and experience the finest
              organic mangoes Chittagong has to offer.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => scrollTo("pricing")}
                className="magnetic-btn group flex items-center gap-2 rounded-full gradient-mango px-8 py-4 text-base font-semibold text-white shadow-mango-lg transition-all hover:shadow-[0_8px_40px_rgba(255,193,7,0.3)]"
              >
                Order Your Mangoes
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="https://wa.me/8801700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn flex items-center gap-2 rounded-full border-2 border-border px-8 py-4 text-base font-semibold transition-all hover:bg-cream-dark dark:hover:bg-surface-elevated"
              >
                Chat on WhatsApp
              </a>
            </div>
            <p className="mt-8 text-sm text-muted">
              🥭 COD Available · 🚚 Free Delivery Over 5KG · 🌱 100% Organic
              Guarantee
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
