"use client";

import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1700-000000",
    href: "tel:+8801700000000",
    color: "text-leaf-600 dark:text-leaf-400",
    bg: "bg-leaf-50 dark:bg-leaf-900/20",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+880 1700-000000",
    href: "https://wa.me/8801700000000",
    color: "text-green-600",
    bg: "bg-green-50 dark:bg-green-900/20",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@mangofarm.bd",
    href: "mailto:hello@mangofarm.bd",
    color: "text-mango-600 dark:text-mango-400",
    bg: "bg-mango-50 dark:bg-mango-200/10",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Chittagong, Bangladesh",
    href: "https://maps.google.com/?q=Chittagong,Bangladesh",
    color: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-900/20",
  },
];

const businessHours = [
  { day: "Monday - Friday", hours: "8:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 4:00 PM" },
  { day: "Sunday", hours: "10:00 AM - 2:00 PM" },
  { day: "Public Holidays", hours: "Closed" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-mango-100/80 dark:bg-mango-200/10 px-4 py-1.5 text-sm font-medium text-mango-700 dark:text-mango-400 mb-4">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              We&apos;d Love to{" "}
              <span className="text-gradient-mango">Hear From You</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              Whether you have a question, want to place a bulk order, or
              just want to say hello — reach out anytime.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <ScrollReveal>
              <div className="space-y-4 mb-10">
                {contactMethods.map((method) => (
                  <a
                    key={method.label}
                    href={method.href}
                    target={
                      method.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      method.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="glass-card flex items-center gap-4 p-4 transition-all hover:shadow-mango group"
                  >
                    <div
                      className={`h-12 w-12 rounded-xl ${method.bg} flex items-center justify-center transition-transform group-hover:scale-110`}
                    >
                      <method.icon className={`h-5 w-5 ${method.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-muted">{method.label}</p>
                      <p className="font-semibold">{method.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-5 w-5 text-mango-600 dark:text-mango-400" />
                  <h3 className="font-bold">Business Hours</h3>
                </div>
                <div className="space-y-2">
                  {businessHours.map((item) => (
                    <div
                      key={item.day}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-muted">{item.day}</span>
                      <span className="font-medium">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.15}>
            <div className="glass-card p-6 rounded-3xl">
              <h3 className="text-lg font-bold mb-6">Send Us a Message</h3>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-mango-400 focus:ring-2 focus:ring-mango-400/20 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+880..."
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-mango-400 focus:ring-2 focus:ring-mango-400/20 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-mango-400 focus:ring-2 focus:ring-mango-400/20 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-mango-400 focus:ring-2 focus:ring-mango-400/20 transition-all"
                  >
                    <option>General Inquiry</option>
                    <option>Bulk Order</option>
                    <option>Corporate Gifting</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us how we can help..."
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-mango-400 focus:ring-2 focus:ring-mango-400/20 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="magnetic-btn flex items-center justify-center gap-2 rounded-full gradient-mango px-8 py-3.5 text-sm font-semibold text-white shadow-mango w-full transition-all hover:shadow-mango-lg"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <div className="mt-16 rounded-3xl overflow-hidden glass-card">
            <div className="aspect-[21/9] w-full bg-gradient-to-br from-leaf-100 via-mango-50 to-leaf-200 dark:from-leaf-900/30 dark:via-mango-900/10 dark:to-leaf-900/30 flex items-center justify-center relative">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-leaf-500 mx-auto mb-3" />
                <p className="text-lg font-bold">Our Farm Location</p>
                <p className="text-sm text-muted">
                  Chittagong Hill Tracts, Bangladesh
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
