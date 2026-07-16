"use client";

import { useState } from "react";
import { Leaf, Send, Heart, Globe, Video, MessageSquare } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Farm", href: "#story" },
  { label: "Mangoes", href: "#mangoes" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const productLinks = [
  { label: "Rupali Mango", href: "#mangoes" },
  { label: "Himsagar Mango", href: "#mangoes" },
  { label: "Langra Mango", href: "#mangoes" },
  { label: "Amrapali Mango", href: "#mangoes" },
  { label: "Gopalbhog Mango", href: "#mangoes" },
  { label: "Family Pack", href: "#pricing" },
];

const socialLinks = [
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: MessageSquare, href: "#", label: "Instagram" },
  { icon: Video, href: "#", label: "YouTube" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-cream dark:bg-surface border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <ScrollReveal delay={0}>
            <div>
              <button
                onClick={() => scrollTo("#home")}
                className="flex items-center gap-2 mb-4 group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-mango text-white transition-transform group-hover:scale-110">
                  <Leaf className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold font-display">
                  Mango<span className="text-mango-600">Farm</span>
                </span>
              </button>
              <p className="text-sm text-muted leading-relaxed mb-6">
                Three generations of organic farming excellence. Bringing
                you the finest mangoes from Chittagong, Bangladesh.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-mango-50 dark:bg-mango-200/10 text-muted hover:text-mango-600 dark:hover:text-mango-400 hover:bg-mango-100 dark:hover:bg-mango-200/20 transition-all"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-sm text-muted hover:text-mango-600 dark:hover:text-mango-400 transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
                Our Mangoes
              </h3>
              <ul className="space-y-2.5">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-sm text-muted hover:text-mango-600 dark:hover:text-mango-400 transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
                Stay Updated
              </h3>
              <p className="text-sm text-muted mb-4">
                Get notified about new harvests, seasonal offers, and
                mango tips.
              </p>
              {subscribed ? (
                <div className="rounded-xl bg-leaf-50 dark:bg-leaf-900/20 p-4 text-center">
                  <p className="text-sm font-medium text-leaf-700 dark:text-leaf-300">
                    Thank you for subscribing!
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-mango-400 focus:ring-2 focus:ring-mango-400/20 transition-all"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="h-10 w-10 flex items-center justify-center rounded-xl gradient-mango text-white shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} MangoFarm. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
          <p className="text-sm text-muted flex items-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" /> in Chittagong
          </p>
        </div>
      </div>
    </footer>
  );
}
