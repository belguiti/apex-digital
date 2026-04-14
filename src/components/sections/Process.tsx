"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];
const COLORS = ["#6c47ff","#8b5cf6","#00d4ff","#ff6b6b","#00e5a0"];

function MobileStep({ item, color, index, isLast }: {
  item: (typeof PROCESS_STEPS)[0]; color: string; index: number; isLast: boolean;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 44, flexShrink: 0 }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.05 }}
          style={{
            width: 44, height: 44, borderRadius: "50%",
            border: `2px solid ${color}`, color,
            background: "var(--surface)", fontSize: 11, fontWeight: 700,
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative", zIndex: 1, flexShrink: 0,
          }}
        >
          {item.step}
        </motion.div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            style={{
              width: 1, flex: 1, minHeight: 40, marginTop: 4,
              background: `linear-gradient(to bottom, ${color}, ${COLORS[index+1]})`,
              transformOrigin: "top",
            }}
          />
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, x: 14 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1, ease: E }}
        className="card"
        style={{ flex: 1, padding: "16px 20px", marginBottom: isLast ? 0 : 20 }}
      >
        <p style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>{item.title}</p>
        <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.65 }}>{item.description}</p>
      </motion.div>
    </div>
  );
}

function DesktopStep({ item, color, index, total, inView }: {
  item: (typeof PROCESS_STEPS)[0]; color: string; index: number; total: number; inView: boolean;
}) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", position: "relative" }}>
      {index < total - 1 && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 + index * 0.1, ease: "easeOut" }}
          style={{
            position: "absolute", top: 21, left: "50%", width: "100%", height: 1,
            background: `linear-gradient(to right, ${color}, ${COLORS[index+1]})`,
            transformOrigin: "left",
          }}
        />
      )}

      {/* Circle */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: "spring", stiffness: 260, damping: 22, delay: index * 0.1 }}
        style={{
          width: 44, height: 44, borderRadius: "50%",
          border: `2px solid ${color}`, color,
          background: "var(--bg)", fontSize: 11, fontWeight: 700,
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", zIndex: 1, flexShrink: 0, marginBottom: 20,
        }}
      >
        {item.step}
        <motion.div
          animate={{ scale: [1, 1.85, 1], opacity: [0.18, 0, 0.18] }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
          style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            border: `1px solid ${color}`,
          }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: E }}
        style={{ padding: "0 12px" }}
      >
        <p style={{ fontSize: 13.5, fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>{item.title}</p>
        <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.65 }}>{item.description}</p>
      </motion.div>
    </div>
  );
}

export default function Process() {
  const secRef  = useRef<HTMLElement>(null);
  const rowRef  = useRef<HTMLDivElement>(null);
  const inView  = useInView(rowRef, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: secRef, offset: ["start end","end start"] });
  const bgY = useTransform(scrollYProgress, [0,1], ["-5%","5%"]);

  return (
    <section
      ref={secRef}
      id="process"
      style={{ padding: "96px 0 112px", position: "relative", overflow: "hidden", borderTop: "1px solid var(--border)" }}
    >
      {/* Watermark */}
      <motion.div
        style={{ y: bgY, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", userSelect: "none", overflow: "hidden" }}
        aria-hidden
      >
        <span style={{ fontSize: "clamp(5rem,18vw,15rem)", fontWeight: 900, letterSpacing: "-0.04em", textTransform: "uppercase", color: "rgba(255,255,255,0.016)", whiteSpace: "nowrap" }}>
          PROCESS
        </span>
      </motion.div>

      <div className="relative z-10" style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div className="text-center" style={{ marginBottom: 56 }}>
          <ScrollReveal className="mb-3">
            <p className="eyebrow">How We Work</p>
          </ScrollReveal>
          <ScrollReveal delay={0.07}>
            <h2 className="section-title">
              From idea to <span className="g-text">launch</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.13}>
            <p style={{ fontSize: 15, color: "var(--muted)", maxWidth: 360, margin: "14px auto 0", lineHeight: 1.7 }}>
              Five proven stages — on time, every time.
            </p>
          </ScrollReveal>
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          {PROCESS_STEPS.map((item, i) => (
            <MobileStep key={item.step} item={item} color={COLORS[i]} index={i} isLast={i === PROCESS_STEPS.length - 1} />
          ))}
        </div>

        {/* Desktop horizontal */}
        <div
          ref={rowRef}
          className="hidden md:flex items-start"
          style={{ paddingTop: 8, paddingBottom: 16 }}
        >
          {PROCESS_STEPS.map((item, i) => (
            <DesktopStep key={item.step} item={item} color={COLORS[i]} index={i} total={PROCESS_STEPS.length} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
