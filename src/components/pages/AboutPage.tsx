"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];

const TEAM = [
  { name: "Alex Rivera",   role: "Founder & CEO",        color: "#6c47ff", init: "A" },
  { name: "Mia Chen",      role: "Lead Designer",         color: "#00d4ff", init: "M" },
  { name: "Jordan Blake",  role: "Head of Engineering",   color: "#00e5a0", init: "J" },
  { name: "Sam Torres",    role: "SEO & Growth",          color: "#ff6b6b", init: "S" },
];

const VALUES = [
  { title: "Craft over quantity",    body: "We take on fewer clients so we can go deeper on each one. Every pixel is intentional." },
  { title: "Radical transparency",   body: "No surprises on scope or billing. You see everything we see, in real time." },
  { title: "Speed without debt",     body: "We ship fast, but never by cutting corners. Clean code today means no rewrites tomorrow." },
  { title: "Long-term partnership",  body: "We measure success in years, not sprints. Many clients have been with us since day one." },
];

const STATS = [
  { n: "120+", l: "Projects delivered" },
  { n: "6+",   l: "Years operating"    },
  { n: "98%",  l: "Client retention"   },
  { n: "5",    l: "Countries served"   },
];

function TeamCard({ m, i }: { m: typeof TEAM[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: i * 0.09, ease: E }}
      className="card group"
      style={{ padding: 24 }}
    >
      <div
        className="absolute inset-0 rounded-[20px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ background: `radial-gradient(ellipse 55% 45% at 50% 0%, ${m.color}18 0%, transparent 60%)` }}
      />
      <div
        className="relative z-10 flex items-center justify-center font-black mb-4"
        style={{
          width: 52, height: 52, borderRadius: "50%",
          background: `${m.color}18`, border: `1.5px solid ${m.color}40`,
          color: m.color, fontSize: 20,
        }}
      >
        {m.init}
      </div>
      <p className="relative z-10 font-bold" style={{ fontSize: 14, color: "var(--text)", marginBottom: 4 }}>{m.name}</p>
      <p className="relative z-10" style={{ fontSize: 12.5, color: "var(--muted)" }}>{m.role}</p>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div style={{ background: "var(--bg)" }}>

      {/* ── Hero ── */}
      <section style={{ padding: "80px 24px 96px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(108,71,255,0.13) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1152, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <ScrollReveal className="mb-3"><p className="eyebrow">Who We Are</p></ScrollReveal>
          <ScrollReveal delay={0.07}>
            <h1 className="section-title" style={{ maxWidth: 640, fontSize: "clamp(2.2rem,4.5vw,3.5rem)" }}>
              We are <span className="g-text">Apex Digital</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.13}>
            <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 580, lineHeight: 1.75, marginTop: 20 }}>
              A small, obsessively talented team of engineers, designers, and growth strategists.
              We build digital products that work beautifully — from the first pixel to the last
              query plan. Founded in 2019, we have shipped over 120 products for clients on five continents.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div
          style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))" }}
        >
          {STATS.map((s, i) => (
            <ScrollReveal key={s.l} delay={i * 0.07}>
              <div
                style={{
                  padding: "40px 24px",
                  textAlign: "center",
                  borderRight: i < STATS.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <div className="g-text font-black" style={{ fontSize: "clamp(2rem,3.5vw,2.75rem)", lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 8 }}>{s.l}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Values ── */}
      <section style={{ padding: "80px 24px 96px" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <ScrollReveal className="mb-3"><p className="eyebrow">Our Values</p></ScrollReveal>
          <ScrollReveal delay={0.07} style={{ marginBottom: 48 }}>
            <h2 className="section-title">What we stand for</h2>
          </ScrollReveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.07}>
                <div className="card" style={{ padding: 28, height: "100%" }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 10 }}>{v.title}</p>
                  <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.7 }}>{v.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section style={{ padding: "0 24px 96px", borderTop: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto", paddingTop: 72 }}>
          <ScrollReveal className="mb-3"><p className="eyebrow">The Team</p></ScrollReveal>
          <ScrollReveal delay={0.07} style={{ marginBottom: 48 }}>
            <h2 className="section-title">People behind the work</h2>
          </ScrollReveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
            {TEAM.map((m, i) => <TeamCard key={m.name} m={m} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "64px 24px 88px", textAlign: "center", borderTop: "1px solid var(--border)" }}>
        <ScrollReveal>
          <h2 className="section-title" style={{ marginBottom: 16 }}>Ready to work with us?</h2>
          <p style={{ fontSize: 15, color: "var(--muted)", marginBottom: 28 }}>Let&apos;s build something great together.</p>
          <a href="/contact" className="btn btn-accent">Start a project →</a>
        </ScrollReveal>
      </section>
    </div>
  );
}
