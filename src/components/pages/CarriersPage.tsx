"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];

const PERKS = ["100% Remote","Async-first","Competitive salary","Annual retreat","Equipment budget","Learning stipend"];

const OPENINGS = [
  {
    id: "fe",
    title: "Senior Front-End Engineer",
    type: "Full-time",
    location: "Remote",
    color: "#6c47ff",
    tags: ["React","TypeScript","Next.js"],
    body: "We are looking for a senior front-end engineer who obsesses over performance, accessibility, and animation. You will lead client-facing feature work across multiple projects and mentor junior engineers.",
    requirements: [
      "5+ years of production React experience",
      "Deep TypeScript knowledge",
      "Experience with animation libraries (Framer Motion, GSAP)",
      "Strong understanding of Core Web Vitals",
    ],
  },
  {
    id: "be",
    title: "Full-Stack Engineer (Node / Go)",
    type: "Full-time",
    location: "Remote",
    color: "#00d4ff",
    tags: ["Node.js","Go","PostgreSQL"],
    body: "Own backend services from design to production. We work with Node.js and Go depending on the use case and expect you to have strong opinions about architecture.",
    requirements: [
      "4+ years of backend development",
      "Experience with Node.js and/or Go",
      "PostgreSQL or equivalent, ideally with query optimisation experience",
      "Comfort with Docker and CI/CD pipelines",
    ],
  },
  {
    id: "design",
    title: "Product Designer",
    type: "Full-time",
    location: "Remote",
    color: "#00e5a0",
    tags: ["Figma","Motion","Design Systems"],
    body: "Shape the product experience across our client portfolio. You care deeply about typography, spacing, and motion — and you can defend every decision in a code review.",
    requirements: [
      "3+ years of product design experience",
      "Proficiency with Figma and design systems",
      "Motion design skills (Figma Prototyping, After Effects, or similar)",
      "Ability to produce developer-ready specs",
    ],
  },
  {
    id: "seo",
    title: "SEO & Growth Specialist",
    type: "Part-time / Contract",
    location: "Remote",
    color: "#ff6b6b",
    tags: ["SEO","Analytics","Content Strategy"],
    body: "Drive measurable organic growth for our clients. You combine technical SEO expertise with content strategy and can read a GA4 dashboard as fluently as a Figma file.",
    requirements: [
      "3+ years of technical SEO experience",
      "Google Search Console & GA4 proficiency",
      "Experience with structured data and Core Web Vitals",
      "Content strategy and topical authority building",
    ],
  },
];

function RoleCard({ role, index }: { role: typeof OPENINGS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: E }}
      className="card"
      style={{ overflow: "hidden" }}
    >
      <button
        onClick={() => setOpen(v => !v)}
        style={{ width: "100%", textAlign: "left", padding: 24, display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, background: "none", border: "none", cursor: "pointer" }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            {role.tags.map(tag => (
              <span key={tag} style={{ fontSize: 10, fontWeight: 600, padding: "4px 10px", borderRadius: 999, background: `${role.color}18`, color: role.color, border: `1px solid ${role.color}30` }}>
                {tag}
              </span>
            ))}
          </div>
          <p style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>{role.title}</p>
          <div style={{ display: "flex", gap: 12, fontSize: 12, color: "var(--muted)" }}>
            <span>{role.type}</span>
            <span>·</span>
            <span>{role.location}</span>
          </div>
        </div>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          style={{ width: 32, height: 32, borderRadius: "50%", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontSize: 18, flexShrink: 0, marginTop: 2 }}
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
            transition={{ duration: 0.35, ease: E }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ padding: "20px 24px 24px", borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.75, marginBottom: 20 }}>{role.body}</p>
              <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--faint)", marginBottom: 12 }}>Requirements</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                {role.requirements.map(req => (
                  <li key={req} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13.5, color: "var(--text)" }}>
                    <span style={{ width: 18, height: 18, borderRadius: "50%", background: `${role.color}1a`, color: role.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, flexShrink: 0, marginTop: 2 }}>✓</span>
                    {req}
                  </li>
                ))}
              </ul>
              <a href={`/contact?role=${role.id}`} style={{ color: role.color, fontSize: 13, fontWeight: 600, textDecoration: "none" }}
                onMouseEnter={e => (e.currentTarget.style.textDecoration = "underline")}
                onMouseLeave={e => (e.currentTarget.style.textDecoration = "none")}
              >
                Apply for this role →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function CarriersPage() {
  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section style={{ padding: "80px 24px 64px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(0,229,160,0.09) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1152, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <ScrollReveal className="mb-3"><p className="eyebrow">Careers</p></ScrollReveal>
          <ScrollReveal delay={0.07}>
            <h1 className="section-title" style={{ fontSize: "clamp(2.2rem,4.5vw,3.5rem)", maxWidth: 640 }}>
              Build the future{" "}<span className="g-text">with us</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.13}>
            <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 560, lineHeight: 1.75, marginTop: 20, marginBottom: 36 }}>
              We are a small, fully-remote team. Everyone ships. No middle management,
              no endless meetings — just a high-trust environment where great work speaks for itself.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.18}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {PERKS.map(perk => (
                <span key={perk} style={{ fontSize: 12, fontWeight: 500, padding: "6px 14px", borderRadius: 999, border: "1px solid var(--border)", color: "var(--muted)" }}>
                  {perk}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Open roles */}
      <section style={{ borderTop: "1px solid var(--border)", padding: "64px 24px 96px" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <ScrollReveal className="mb-3"><p className="eyebrow">Open Roles</p></ScrollReveal>
          <ScrollReveal delay={0.06} style={{ marginBottom: 40 }}>
            <h2 className="section-title">Current openings</h2>
          </ScrollReveal>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {OPENINGS.map((role, i) => (
              <RoleCard key={role.id} role={role} index={i} />
            ))}
          </div>

          <ScrollReveal delay={0.1} style={{ marginTop: 40 }}>
            <div className="card" style={{ padding: 28, textAlign: "center" }}>
              <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 16 }}>
                Don&apos;t see a role that fits? We occasionally hire outstanding people speculatively.
              </p>
              <a href="/contact" className="btn btn-ghost" style={{ display: "inline-flex" }}>
                Send an open application →
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
