"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { faqs } from "@/data/mangoes";
import { cn } from "@/lib/utils";

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        "glass-card overflow-hidden transition-all",
        isOpen && "shadow-mango"
      )}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between p-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="pr-4 text-base font-semibold">{faq.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0"
        >
          <ChevronDown className="h-5 w-5 text-muted" />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="px-5 pb-5 text-sm text-muted leading-relaxed border-t border-border/50 pt-4">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("1");

  return (
    <section id="faq" className="py-24 md:py-32 bg-cream dark:bg-surface">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-4 py-1.5 text-sm font-medium text-mango-700 dark:text-mango-400 mb-4">
              FAQ
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Frequently Asked{" "}
              <span className="text-gradient-mango">Questions</span>
            </h2>
            <p className="mt-4 text-lg text-muted">
              Everything you need to know about our mangoes, delivery, and more.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() =>
                  setOpenId(openId === faq.id ? null : faq.id)
                }
              />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-12 text-center">
            <div className="glass-card p-8 rounded-3xl">
              <HelpCircle className="h-10 w-10 text-mango-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Still Have Questions?</h3>
              <p className="text-sm text-muted mb-4">
                Our team is happy to help. Reach out anytime.
              </p>
              <a
                href="tel:+8801700000000"
                className="inline-flex items-center gap-2 rounded-full gradient-mango px-6 py-3 text-sm font-semibold text-white shadow-mango magnetic-btn"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
