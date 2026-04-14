"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];

const SVCS = [
  {
    color: "#6c47ff",
    label: "Web Development",
    desc: "Blazing-fast web apps with Next.js & React. From marketing sites to complex SaaS — accessible, performant, pixel-perfect.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
  {
    color: "#00d4ff",
    label: "Mobile Apps",
    desc: "Native-quality iOS & Android with React Native. One shared codebase, submitted to both stores, loved by users.",
    tags: ["React Native", "Expo", "iOS", "Android"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5"/>
      </svg>
    ),
  },
  {
    color: "#ff6b6b",
    label: "Full-Cycle Deployment",
    desc: "CI/CD, Docker, Kubernetes, and cloud orchestration. Zero-downtime deploys with full observability from day one.",
    tags: ["Docker", "Kubernetes", "CI/CD", "AWS"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
  {
    color: "#00e5a0",
    label: "SEO & Growth",
    desc: "Technical SEO, Core Web Vitals, structured data, and content strategy that compounds into lasting organic traffic.",
    tags: ["Technical SEO", "Core Web Vitals", "Analytics"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
];

function Card({ s, i }: { s: typeof SVCS[0]; i: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.1, ease: E }}
      className="group card relative overflow-hidden flex flex-col"
      style={{ padding: 28 }}
    >
      {/* Colored corner gradient — always subtle, brighter on hover */}
      <div
        className="absolute inset-0 rounded-[20px] pointer-events-none transition-opacity duration-400"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 0% 0%, ${s.color}18 0%, transparent 55%)`,
          opacity: 1,
        }}
      />
      <div
        className="absolute inset-0 rounded-[20px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 0% 0%, ${s.color}32 0%, transparent 55%)`,
        }}
      />

      {/* Icon */}
      <div
        className="relative z-10 flex items-center justify-center mb-6"
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: `${s.color}1a`,
          border: `1px solid ${s.color}30`,
          color: s.color,
          flexShrink: 0,
        }}
      >
        {s.icon}
      </div>

      {/* Text */}
      <div className="relative z-10 flex-1 flex flex-col" style={{ gap: 10 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", lineHeight: 1.3 }}>
          {s.label}
        </h3>
        <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.7, flex: 1 }}>
          {s.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap" style={{ gap: 6, marginTop: 8 }}>
          {s.tags.map(t => (
            <span
              key={t}
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: s.color,
                background: `${s.color}12`,
                border: `1px solid ${s.color}22`,
                borderRadius: 999,
                padding: "3px 10px",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href="/services"
          className="inline-flex items-center opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0"
          style={{ fontSize: 12, fontWeight: 600, color: s.color, gap: 5, marginTop: 4 }}
        >
          Learn more
          <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      style={{ background: "var(--bg)", padding: "96px 0 112px", position: "relative", overflow: "hidden" }}
    >
      {/* Blobs */}
      <div className="absolute pointer-events-none" style={{ top: "15%", left: "-8%",  width: 480, height: 480, borderRadius: "50%", background: "rgba(108,71,255,0.05)", filter: "blur(120px)" }} />
      <div className="absolute pointer-events-none" style={{ bottom: "10%", right: "-8%", width: 480, height: 480, borderRadius: "50%", background: "rgba(0,212,255,0.04)",  filter: "blur(120px)" }} />

      <div className="relative z-10" style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div className="text-center" style={{ marginBottom: 56 }}>
          <ScrollReveal className="mb-3">
            <p className="eyebrow">What We Do</p>
          </ScrollReveal>
          <ScrollReveal delay={0.07}>
            <h2 className="section-title">
              End-to-end digital{" "}
              <span className="g-text">excellence</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.13}>
            <p style={{ fontSize: 15, color: "var(--muted)", maxWidth: 400, margin: "14px auto 0", lineHeight: 1.7 }}>
              Four integrated service lines, delivered by one obsessive team.
            </p>
          </ScrollReveal>
        </div>

        {/* 2 × 2 Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {SVCS.map((s, i) => <Card key={s.label} s={s} i={i} />)}
        </div>

        <ScrollReveal delay={0.1} className="text-center" style={{ marginTop: 40 }}>
          <a href="/services" style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}
            className="hover:underline underline-offset-4">
            View full service list →
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
