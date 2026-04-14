"use client";

import { motion } from "framer-motion";
import { SITE_META } from "@/lib/constants";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];

// ── Link data ─────────────────────────────────────────────────────────────────
const COLS = [
  { title: "Company",   links: [{ l:"About Us",href:"/about"},{l:"Services",href:"/services"},{l:"Careers",href:"/carriers"},{l:"Contact",href:"/contact"}] },
  { title: "Resources", links: [{ l:"Billing",href:"/billing"},{l:"FAQ",href:"/faq"},{l:"Privacy",href:"/privacy"}] },
];
const SOCIALS = ["Twitter","LinkedIn","GitHub","Dribbble"];

// ── Footer ────────────────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer id="contact" style={{ borderTop: "1px solid var(--border)" }}>

      {/* CTA zone */}
      <div
        style={{
          padding: "80px 24px 88px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 55% 65% at 50% 100%, rgba(108,71,255,0.1) 0%, transparent 70%)",
        }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <motion.p
            initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true, margin:"-50px" }} transition={{ duration:0.55, ease:E }}
            className="eyebrow" style={{ marginBottom: 18 }}
          >
            Ready to start?
          </motion.p>
          <motion.h2
            initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true, margin:"-50px" }} transition={{ duration:0.65, delay:0.07, ease:E }}
            className="section-title" style={{ marginBottom: 18, fontSize:"clamp(2rem,4.5vw,3.75rem)" }}
          >
            Let&apos;s build something{" "}
            <span className="g-text">great.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true, margin:"-50px" }} transition={{ duration:0.55, delay:0.13, ease:E }}
            style={{ fontSize:15, color:"var(--muted)", maxWidth:380, margin:"0 auto 32px" }}
          >
            From first call to live product — tell us about your project.
          </motion.p>
          <motion.div
            initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true, margin:"-50px" }} transition={{ duration:0.5, delay:0.2, ease:E }}
            style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}
          >
            <a href="/contact" className="btn btn-accent">Start a project →</a>
            <a href="/services" className="btn btn-ghost">Explore services</a>
          </motion.div>
        </div>
      </div>

      {/* Grid zone */}
      <div style={{ maxWidth:1152, margin:"0 auto", padding:"56px 24px 40px" }}>
        <div
          style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",
            gap:"40px 32px",
            marginBottom:48,
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn:"span 2" }} className="min-[640px]:col-span-2">
            <a href="/" className="g-text font-bold" style={{ fontSize:17, display:"inline-block", marginBottom:14 }}>
              {SITE_META.name}
            </a>
            <p style={{ fontSize:13.5, color:"var(--muted)", lineHeight:1.7, maxWidth:260, marginBottom:20 }}>
              A small, obsessive team building digital products that outlast trends and outperform expectations.
            </p>
            <div style={{ display:"flex", gap:20, flexWrap:"wrap" }}>
              {SOCIALS.map(s => (
                <motion.a key={s} href="#" whileHover={{ y:-2 }}
                  style={{ fontSize:12.5, color:"var(--muted)", textDecoration:"none" }}
                  onMouseEnter={e => (e.currentTarget.style.color="var(--accent)")}
                  onMouseLeave={e => (e.currentTarget.style.color="var(--muted)")}
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map(col => (
            <div key={col.title}>
              <p style={{ fontSize:10, fontWeight:600, letterSpacing:"0.18em", textTransform:"uppercase", color:"var(--faint)", marginBottom:18 }}>
                {col.title}
              </p>
              <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:11 }}>
                {col.links.map(lk => (
                  <li key={lk.l}>
                    <a href={lk.href}
                      style={{ fontSize:13.5, color:"var(--muted)", textDecoration:"none" }}
                      onMouseEnter={e => (e.currentTarget.style.color="var(--text)")}
                      onMouseLeave={e => (e.currentTarget.style.color="var(--muted)")}
                    >
                      {lk.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom bar */}
        <div className="divider" style={{ paddingTop:20, display:"flex", flexWrap:"wrap", gap:12, justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:12, color:"var(--faint)" }}>
            © {new Date().getFullYear()} {SITE_META.name}. All rights reserved.
          </span>
          <div style={{ display:"flex", gap:24 }}>
            {["Privacy Policy","Terms of Service"].map(t => (
              <a key={t} href="/privacy"
                style={{ fontSize:12, color:"var(--faint)", textDecoration:"none" }}
                onMouseEnter={e => (e.currentTarget.style.color="var(--muted)")}
                onMouseLeave={e => (e.currentTarget.style.color="var(--faint)")}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
