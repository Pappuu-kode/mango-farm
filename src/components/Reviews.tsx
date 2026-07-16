"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { reviews } from "@/data/mangoes";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? "fill-mango-400 text-mango-400"
              : "text-gray-300 dark:text-gray-600"
          }`}
        />
      ))}
    </div>
  );
}

function AverageRating() {
  const avg =
    reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${
              i < Math.round(avg)
                ? "fill-mango-400 text-mango-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
      <span className="text-lg font-bold">{avg.toFixed(1)}</span>
      <span className="text-sm text-muted">
        Based on {reviews.length}+ reviews
      </span>
    </div>
  );
}

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const navigate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => {
      if (dir === 1) return (prev + 1) % reviews.length;
      return (prev - 1 + reviews.length) % reviews.length;
    });
  };

  const reviewVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
    }),
  };

  return (
    <section id="reviews" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-4 py-1.5 text-sm font-medium text-mango-700 dark:text-mango-400 mb-4">
              Customer Love
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              What People{" "}
              <span className="text-gradient-mango">Are Saying</span>
            </h2>
            <div className="mt-6 flex justify-center">
              <AverageRating />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative max-w-3xl mx-auto">
            <div className="overflow-hidden rounded-3xl glass-card p-8 md:p-12 min-h-[300px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={reviewVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                >
                  <StarRating rating={reviews[current].rating} />
                  <p className="mt-6 text-lg md:text-xl leading-relaxed text-foreground/80 italic">
                    &ldquo;{reviews[current].text}&rdquo;
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-mango-300 to-orange-400 flex items-center justify-center text-white font-bold text-lg">
                      {reviews[current].name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">
                          {reviews[current].name}
                        </span>
                        {reviews[current].verified && (
                          <BadgeCheck className="h-4 w-4 text-leaf-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted">
                        <span>{reviews[current].date}</span>
                        {reviews[current].verified && (
                          <span className="text-leaf-600 dark:text-leaf-400 font-medium">
                            · Verified Google Review
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => navigate(-1)}
                aria-label="Previous review"
                className="h-10 w-10 flex items-center justify-center rounded-full border border-border hover:bg-cream-dark dark:hover:bg-surface-elevated transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > current ? 1 : -1);
                      setCurrent(i);
                    }}
                    aria-label={`Go to review ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-8 gradient-mango"
                        : "w-2 bg-border hover:bg-mango-300"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => navigate(1)}
                aria-label="Next review"
                className="h-10 w-10 flex items-center justify-center rounded-full border border-border hover:bg-cream-dark dark:hover:bg-surface-elevated transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
