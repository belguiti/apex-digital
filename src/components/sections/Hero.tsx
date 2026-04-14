"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin();

const STATS = [
  { n: "120+", l: "Projects delivered" },
  { n: "98%",  l: "Client retention"   },
  { n: "4.9★", l: "Average rating"     },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y  = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const op = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hb",  { opacity: 0, y: 16, duration: 0.6 },              0.1)
        .from(".hl",  { yPercent: 105, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.25)
        .from(".hs",  { opacity: 0, y: 16, duration: 0.7 },              0.65)
        .from(".hc",  { opacity: 0, y: 12, duration: 0.65 },             0.8)
        .from(".hst", { opacity: 0, y: 10, duration: 0.55, stagger: 0.09 }, 0.98)
        .from(".hsc", { opacity: 0,         duration: 0.5 },              1.42);
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Dot grid */}
      <div className="dot-grid absolute inset-0 pointer-events-none" />

      {/* Top radial glow */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{
          height: "70%",
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(108,71,255,0.22) 0%, transparent 65%)",
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 pointer-events-none"
        style={{ height: 160, background: "linear-gradient(to top, var(--bg), transparent)" }}
      />

      {/* Content */}
      <motion.div
        style={{ y, opacity: op, maxWidth: 900, margin: "0 auto", padding: "120px 24px 100px" }}
        className="relative z-10 w-full text-center"
      >
        {/* Badge */}
        <div className="hb flex justify-center mb-9">
          <span
            className="inline-flex items-center gap-2.5 font-semibold"
            style={{
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--muted)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: 999,
              padding: "7px 16px",
            }}
          >
            <span
              style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", flexShrink: 0 }}
              className="animate-pulse"
            />
            Full-Service Digital Agency
          </span>
        </div>

        {/* Headline */}
        <div style={{ marginBottom: 28, perspective: 1200 }}>
          {(["We Build.", "We Launch.", "We Scale."] as const).map((line, i) => (
            <div key={line} style={{ overflow: "hidden", lineHeight: 1.05 }}>
              <h1
                className={`hl inline-block font-black ${i === 2 ? "g-text" : ""}`}
                style={{
                  fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
                  letterSpacing: "-0.025em",
                  color: i < 2 ? "var(--text)" : undefined,
                }}
              >
                {line}
              </h1>
            </div>
          ))}
        </div>

        {/* Sub */}
        <p
          className="hs"
          style={{
            fontSize: 16,
            color: "var(--muted)",
            lineHeight: 1.7,
            maxWidth: 440,
            margin: "0 auto 36px",
          }}
        >
          Premium web &amp; mobile products — engineered for
          performance, designed to convert.
        </p>

        {/* CTAs */}
        <div className="hc flex flex-wrap items-center justify-center" style={{ gap: 12, marginBottom: 72 }}>
          <a href="/services" className="btn btn-accent">
            Explore Services
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="/contact" className="btn btn-ghost">Get in touch</a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center" style={{ gap: "12px 40px" }}>
          {STATS.map(({ n, l }, i) => (
            <div key={l} className="hst text-center" style={{ padding: "0 16px" }}>
              {i > 0 && (
                <div
                  className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:block"
                  style={{ width: 1, height: 28, background: "rgba(255,255,255,0.08)" }}
                />
              )}
              <div className="g-text font-black leading-none" style={{ fontSize: "clamp(1.9rem,3.5vw,2.6rem)" }}>
                {n}
              </div>
              <div
                style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 6 }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div
        className="hsc absolute z-10 flex flex-col items-center"
        style={{ bottom: 32, left: "50%", transform: "translateX(-50%)", gap: 8 }}
      >
        <span style={{ fontSize: 10, color: "var(--faint)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 1, height: 28, background: "linear-gradient(to bottom, var(--accent), transparent)" }}
        />
      </div>
    </section>
  );
}
