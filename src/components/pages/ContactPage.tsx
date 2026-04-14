"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];

const INFO = [
  { label: "Email",    value: "hello@apexdigital.studio",    color: "#6c47ff" },
  { label: "Phone",    value: "+1 (555) 000-0000",            color: "#00d4ff" },
  { label: "Location", value: "Montreal, QC — Remote-first",  color: "#00e5a0" },
];

function ContactForm() {
  const [focused, setFocused] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const fields = [
    { id: "name",    label: "Your name",                  type: "text",     req: true  },
    { id: "email",   label: "Email address",              type: "email",    req: true  },
    { id: "company", label: "Company (optional)",         type: "text",     req: false },
    { id: "budget",  label: "Estimated budget",           type: "text",     req: false },
    { id: "message", label: "Tell us about your project", type: "textarea", req: true  },
  ];

  if (sent) return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "60px 0", gap: 14, textAlign: "center" }}>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 240, delay: 0.1 }}
        style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(0,229,160,0.1)", border: "1px solid rgba(0,229,160,0.3)", color: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
        ✓
      </motion.div>
      <p style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>Message sent!</p>
      <p style={{ fontSize: 14, color: "var(--muted)" }}>We&apos;ll get back to you within 24 hours.</p>
    </motion.div>
  );

  return (
    <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }} className="grid-cols-1 sm:grid-cols-2">
        {fields.slice(0, 2).map(f => (
          <div key={f.id} style={{ position: "relative" }}>
            <label htmlFor={f.id}
              className={cn("absolute left-3.5 pointer-events-none transition-all duration-200 z-10",
                focused === f.id ? "top-[8px] text-[10px]" : "top-[14px] text-[13px]")}
              style={{ color: focused === f.id ? "var(--accent)" : "var(--muted)" }}>
              {f.label}
            </label>
            <div className={focused === f.id ? "input-focus rounded-xl overflow-hidden" : "rounded-xl overflow-hidden"}
              style={focused === f.id ? {} : { border: "1px solid var(--border)" }}>
              <input id={f.id} name={f.id} type={f.type} required={f.req}
                onFocus={() => setFocused(f.id)} onBlur={() => setFocused(null)}
                className="w-full rounded-xl outline-none"
                style={{ background: "var(--surface)", padding: "26px 14px 10px", fontSize: 14, color: "var(--text)" }} />
            </div>
          </div>
        ))}
      </div>
      {fields.slice(2).map(f => (
        <div key={f.id} style={{ position: "relative" }}>
          <label htmlFor={f.id}
            className={cn("absolute left-3.5 pointer-events-none transition-all duration-200 z-10",
              focused === f.id ? "top-[8px] text-[10px]" : "top-[14px] text-[13px]")}
            style={{ color: focused === f.id ? "var(--accent)" : "var(--muted)" }}>
            {f.label}
          </label>
          <div className={focused === f.id ? "input-focus rounded-xl overflow-hidden" : "rounded-xl overflow-hidden"}
            style={focused === f.id ? {} : { border: "1px solid var(--border)" }}>
            {f.type === "textarea" ? (
              <textarea id={f.id} name={f.id} rows={5} required={f.req}
                onFocus={() => setFocused(f.id)} onBlur={() => setFocused(null)}
                className="w-full rounded-xl outline-none resize-none"
                style={{ background: "var(--surface)", padding: "28px 14px 12px", fontSize: 14, color: "var(--text)" }} />
            ) : (
              <input id={f.id} name={f.id} type={f.type} required={f.req}
                onFocus={() => setFocused(f.id)} onBlur={() => setFocused(null)}
                className="w-full rounded-xl outline-none"
                style={{ background: "var(--surface)", padding: "26px 14px 10px", fontSize: 14, color: "var(--text)" }} />
            )}
          </div>
        </div>
      ))}
      <motion.button type="submit" whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}
        className="btn btn-accent w-full justify-center" style={{ borderRadius: 12, marginTop: 4, padding: "14px 24px" }}>
        Send Message →
      </motion.button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div style={{ background: "var(--bg)" }}>
      <section style={{ padding: "80px 24px 100px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 55% at 50% -5%, rgba(108,71,255,0.13) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1152, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <ScrollReveal className="mb-3"><p className="eyebrow">Get In Touch</p></ScrollReveal>
          <ScrollReveal delay={0.07} style={{ marginBottom: 56 }}>
            <h1 className="section-title" style={{ fontSize: "clamp(2.2rem,4.5vw,3.5rem)" }}>
              Start a <span className="g-text">conversation</span>
            </h1>
          </ScrollReveal>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px 64px" }} className="grid-cols-1 lg:grid-cols-2">
            {/* Left */}
            <div>
              <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.75, marginBottom: 40 }}>
                Tell us about your project and we will reach out within one business day to schedule a free
                discovery call — an honest conversation about whether we are a good fit.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {INFO.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.09, ease: E }}
                    style={{ display: "flex", alignItems: "center", gap: 16 }}
                  >
                    <div style={{ width: 42, height: 42, borderRadius: "50%", background: `${item.color}14`, border: `1px solid ${item.color}28`, color: item.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                      {item.label.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontSize: 11, color: "var(--faint)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3 }}>{item.label}</p>
                      <p style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: E }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
