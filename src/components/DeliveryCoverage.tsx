"use client";

import { Truck, MapPin, Clock, CreditCard } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { deliveryZones } from "@/data/mangoes";

export default function DeliveryCoverage() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-leaf-100/80 dark:bg-leaf-800/30 px-4 py-1.5 text-sm font-medium text-leaf-700 dark:text-leaf-300 mb-4">
              Delivery
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              We Deliver{" "}
              <span className="text-gradient-leaf">Across Bangladesh</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              From our orchards in Chittagong to your doorstep, anywhere in
              Bangladesh. Fresh, fast, and carefully handled.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Truck,
              title: "Same Day Harvest",
              description: "Mangoes harvested and shipped the same day for maximum freshness.",
            },
            {
              icon: MapPin,
              title: "Nationwide Delivery",
              description: "We deliver to all 64 districts across Bangladesh with care.",
            },
            {
              icon: CreditCard,
              title: "COD Available",
              description: "Pay on delivery with Cash on Delivery, bKash, Nagad, or cards.",
            },
          ].map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="glass-card p-6 text-center">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-leaf-50 dark:bg-leaf-900/20">
                  <item.icon className="h-7 w-7 text-leaf-600 dark:text-leaf-400" />
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="overflow-x-auto rounded-2xl glass-card">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-4 text-left text-sm font-semibold text-muted">
                    Delivery Zone
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-muted">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      Timeline
                    </div>
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-muted">
                    Delivery Fee
                  </th>
                </tr>
              </thead>
              <tbody>
                {deliveryZones.map((zone, i) => (
                  <tr
                    key={zone.zone}
                    className={`border-b border-border/50 transition-colors hover:bg-leaf-50/50 dark:hover:bg-leaf-900/10 ${
                      i === deliveryZones.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-leaf-500" />
                        <span className="font-medium">{zone.zone}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted">{zone.time}</td>
                    <td className="p-4">
                      <span
                        className={`font-semibold ${
                          zone.fee === "Free"
                            ? "text-leaf-600 dark:text-leaf-400"
                            : "text-foreground"
                        }`}
                      >
                        {zone.fee}
                      </span>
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
