"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];

const SERVICES = [
  {
    color: "#6c47ff",
    label: "Web Development",
    sub: "From landing pages to complex SaaS",
    body: "We build blazing-fast, accessible web applications using the latest tooling. Whether it is a polished marketing site or a multi-tenant SaaS, we deliver production-ready code on time.",
    features: ["Next.js 16 App Router & React 19","TypeScript strict-mode","Edge-ready Vercel / Cloudflare deployment","WCAG 2.2 AA accessibility","Core Web Vitals — green from day one","Custom design system integration"],
  },
  {
    color: "#00d4ff",
    label: "Mobile Apps",
    sub: "Native-quality iOS & Android",
    body: "Beautiful, performant mobile apps shipped to both stores. We use React Native so you get a single codebase without sacrificing the native feel your users expect.",
    features: ["React Native + Expo","Shared iOS & Android codebase","Push notifications & offline support","App Store & Google Play submission","Over-the-air updates","Biometrics & secure storage"],
  },
  {
    color: "#ff6b6b",
    label: "Full-Cycle Deployment",
    sub: "CI/CD, containers, and cloud orchestration",
    body: "From a single Dockerfile to a full Kubernetes cluster with auto-scaling. We set up the infrastructure once and make sure it keeps running — no 3 AM pages.",
    features: ["GitHub Actions / GitLab CI","Docker & Kubernetes","AWS, GCP, and Azure","Zero-downtime blue-green deploys","Observability: logs, traces, alerts","Automated rollback on error spike"],
  },
  {
    color: "#00e5a0",
    label: "SEO & Indexing",
    sub: "Compounding organic growth",
    body: "Technical SEO done right means the rest compounds. We fix the foundation — crawlability, speed, structured data — then build content and link strategies that drive lasting traffic.",
    features: ["Technical SEO audit & remediation","Core Web Vitals green across the board","Structured data (JSON-LD)","International & hreflang setup","Content strategy & topical authority","Monthly reporting dashboard"],
  },
];

function ServiceBlock({ s, i }: { s: typeof SERVICES[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isEven = i % 2 === 0;

  return (
    <div
      ref={ref}
      style={{ padding: "64px 0", borderTop: "1px solid var(--border)" }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }} className={`md:flex-row ${isEven ? "" : "md:flex-row-reverse"}`}>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? -24 : 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: E }}
          style={{ flex: 1 }}
        >
          <span
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              fontSize: 11, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase",
              color: s.color, background: `${s.color}14`, border: `1px solid ${s.color}28`,
              borderRadius: 999, padding: "6px 14px", marginBottom: 20,
            }}
          >
            {s.label}
          </span>
          <h2 style={{ fontSize: "clamp(1.5rem,3vw,2.2rem)", fontWeight: 900, color: "var(--text)", lineHeight: 1.15, marginBottom: 16, letterSpacing: "-0.02em" }}>
            {s.sub}
          </h2>
          <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.75, maxWidth: 500, marginBottom: 28 }}>
            {s.body}
          </p>
          <a href="/contact" style={{ color: s.color, fontSize: 13, fontWeight: 600, textDecoration: "none" }}
            onMouseEnter={e => (e.currentTarget.style.textDecoration = "underline")}
            onMouseLeave={e => (e.currentTarget.style.textDecoration = "none")}
          >
            Start a project →
          </a>
        </motion.div>

        {/* Feature card */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? 24 : -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: E }}
          className="card"
          style={{ flex: 1, padding: 28 }}
        >
          <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--faint)", marginBottom: 20 }}>
            What&apos;s included
          </p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
            {s.features.map(f => (
              <li key={f} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13.5, color: "var(--text)" }}>
                <span style={{ width: 18, height: 18, borderRadius: "50%", background: `${s.color}1a`, color: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, flexShrink: 0 }}>✓</span>
                {f}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section style={{ padding: "80px 24px 64px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(0,212,255,0.1) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1152, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <ScrollReveal className="mb-3"><p className="eyebrow">What We Do</p></ScrollReveal>
          <ScrollReveal delay={0.07}>
            <h1 className="section-title" style={{ fontSize: "clamp(2.2rem,4.5vw,3.5rem)", maxWidth: 640 }}>
              End-to-end digital{" "}<span className="g-text">excellence</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.13}>
            <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 520, lineHeight: 1.75, marginTop: 20 }}>
              Four tightly integrated service lines delivered as a unified team — no hand-offs, no silos.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        {SERVICES.map((s, i) => <ServiceBlock key={s.label} s={s} i={i} />)}
      </div>

      {/* CTA */}
      <section style={{ padding: "72px 24px 88px", textAlign: "center", borderTop: "1px solid var(--border)", marginTop: 48 }}>
        <ScrollReveal>
          <h2 className="section-title" style={{ marginBottom: 16 }}>Not sure where to start?</h2>
          <p style={{ fontSize: 15, color: "var(--muted)", marginBottom: 28, maxWidth: 380, margin: "0 auto 28px" }}>
            Book a free 30-minute strategy call. We&apos;ll map out the exact service mix for your goals.
          </p>
          <a href="/contact" className="btn btn-accent">Book a free call →</a>
        </ScrollReveal>
      </section>
    </div>
  );
}
