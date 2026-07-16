"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { mangoVarieties } from "@/data/mangoes";

const comparisonData = mangoVarieties.map((m) => ({
  name: m.name,
  sweetness: m.sweetness,
  fiber: m.fiber,
  season: m.season,
  bestFor: m.bestFor,
}));

function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-24 rounded-full bg-cream-dark dark:bg-surface-elevated overflow-hidden">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-xs font-semibold w-8">{score}</span>
    </div>
  );
}

export default function VarietyComparison() {
  return (
    <section className="py-24 md:py-32 bg-cream dark:bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-4 py-1.5 text-sm font-medium text-mango-700 dark:text-mango-400 mb-4">
              Compare Varieties
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Find Your{" "}
              <span className="text-gradient-mango">Perfect Mango</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              Every variety has its own personality. Compare and discover which
              mango suits your taste.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="overflow-x-auto rounded-2xl glass-card">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-4 text-left text-sm font-semibold text-muted">
                    Variety
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-muted">
                    Sweetness
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-muted">
                    Fiber
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-muted">
                    Season
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-muted">
                    Best For
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((m, i) => (
                  <tr
                    key={m.name}
                    className={`border-b border-border/50 transition-colors hover:bg-mango-50/50 dark:hover:bg-mango-200/5 ${
                      i === comparisonData.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🥭</span>
                        <span className="font-semibold">{m.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <ScoreBar
                        score={m.sweetness}
                        color="bg-gradient-to-r from-yellow-400 to-orange-500"
                      />
                    </td>
                    <td className="p-4">
                      <ScoreBar
                        score={m.fiber}
                        color="bg-gradient-to-r from-leaf-400 to-leaf-600"
                      />
                    </td>
                    <td className="p-4 text-sm text-muted">{m.season}</td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {m.bestFor.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-mango-50 dark:bg-mango-200/10 px-2 py-0.5 text-[11px] font-medium text-mango-700 dark:text-mango-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
