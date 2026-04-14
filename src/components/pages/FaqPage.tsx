"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];

const FAQS = [
  {
    category: "Working with us",
    color: "#6c47ff",
    items: [
      {
        q: "How does the engagement process work?",
        a: "We start with a free 30-minute discovery call to understand your goals. We then send a detailed proposal within 48 hours. Once approved, we kick off with a one-week sprint to align on design direction and technical architecture before any production code is written.",
      },
      {
        q: "Do you work with clients outside your time zone?",
        a: "Yes. We are a fully async-first team and have clients across North America, Europe, and Australia. We typically schedule one weekly sync call at a time that works for both parties.",
      },
      {
        q: "What is your typical project size?",
        a: "Projects range from a focused two-week engagement (landing page + SEO audit) to multi-year retainers covering full product development and growth. Most new projects fall in the $15k–$80k range.",
      },
      {
        q: "Do you offer ongoing retainers after launch?",
        a: "Absolutely. About 70% of our clients move to a monthly retainer after the initial project. Retainers cover feature development, infrastructure management, SEO, and on-call support.",
      },
    ],
  },
  {
    category: "Technical",
    color: "#00d4ff",
    items: [
      {
        q: "Which technologies do you use?",
        a: "Our primary stack is Next.js (App Router), TypeScript strict, Tailwind CSS, and Framer Motion for web. React Native + Expo for mobile. Node.js, Go, and PostgreSQL on the backend. AWS, GCP, or Vercel for hosting depending on requirements.",
      },
      {
        q: "Will I own the source code?",
        a: "Yes — always. On contract signature you get a dedicated private GitHub repository. All code is yours from day one.",
      },
      {
        q: "How do you handle security?",
        a: "Security is baked in from the start: dependency scanning in CI, OWASP Top 10 review before every release, proper secret management, and HTTPS everywhere. For higher-security projects we can arrange a third-party penetration test.",
      },
      {
        q: "Can you migrate an existing codebase?",
        a: "Yes. We have migrated projects from CRA → Next.js, PHP → Node, and legacy Rails → modern stacks. We scope these carefully to minimise risk and typically run old and new systems in parallel during the transition.",
      },
    ],
  },
  {
    category: "Billing",
    color: "#00e5a0",
    items: [
      {
        q: "How are projects priced?",
        a: "Most projects are priced on a fixed-scope basis after a discovery phase. Retainers are priced per month with a defined scope of hours. We never bill by the hour for project work — it misaligns incentives.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Bank transfer (ACH / SWIFT), credit card via Stripe, and cryptocurrency (USDC / ETH). Invoices are issued in USD by default; EUR and CAD are available on request.",
      },
      {
        q: "What is your payment schedule?",
        a: "For project work: 40% upfront, 40% at mid-point milestone, 20% on final delivery. Retainers are billed monthly in advance.",
      },
    ],
  },
];

function FaqItem({ q, a, color }: { q: string; a: string; color: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{ width: "100%", textAlign: "left", padding: "20px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, background: "none", border: "none", cursor: "pointer" }}
      >
        <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", lineHeight: 1.5, flex: 1 }}>{q}</span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          style={{ width: 28, height: 28, borderRadius: "50%", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: open ? color : "var(--muted)", fontSize: 16, flexShrink: 0 }}
        >
          +
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: E }}
            style={{ overflow: "hidden" }}
          >
            <p style={{ paddingBottom: 20, fontSize: 13.5, color: "var(--muted)", lineHeight: 1.75, paddingRight: 44 }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqPage() {
  return (
    <div style={{ background: "var(--bg)" }}>
      <section style={{ padding: "80px 24px 100px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 45% at 70% 20%, rgba(0,212,255,0.07) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <ScrollReveal className="mb-3"><p className="eyebrow">FAQ</p></ScrollReveal>
          <ScrollReveal delay={0.07} style={{ marginBottom: 16 }}>
            <h1 className="section-title" style={{ fontSize: "clamp(2.2rem,4.5vw,3.5rem)" }}>
              Frequently asked{" "}<span className="g-text">questions</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.13} style={{ marginBottom: 64 }}>
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.75 }}>
              Can&apos;t find what you need?{" "}
              <a href="/contact" style={{ color: "var(--accent)", textDecoration: "none" }}
                onMouseEnter={e => (e.currentTarget.style.textDecoration = "underline")}
                onMouseLeave={e => (e.currentTarget.style.textDecoration = "none")}
              >
                Send us a message.
              </a>
            </p>
          </ScrollReveal>

          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {FAQS.map((cat, ci) => (
              <ScrollReveal key={cat.category} delay={ci * 0.07}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: cat.color, flexShrink: 0 }} />
                    <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: cat.color }}>
                      {cat.category}
                    </p>
                  </div>
                  <div className="card" style={{ padding: "0 24px" }}>
                    {cat.items.map(item => (
                      <FaqItem key={item.q} q={item.q} a={item.a} color={cat.color} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
