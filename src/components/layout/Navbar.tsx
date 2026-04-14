"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { NAV_LINKS, SITE_META } from "@/lib/constants";

const E: [number,number,number,number] = [0.25, 0.46, 0.45, 0.94];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [glass, setGlass]     = useState(false);
  const [hidden, setHidden]   = useState(false);
  const { scrollY } = useScroll();
  const prev = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setGlass(y > 30);
    setHidden(y > 90 && y > prev.current + 3);
    if (y < 90) setHidden(false);
    prev.current = y;
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ── Bar ── */}
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.28, ease: E }}
        className={glass ? "nav-glass fixed top-0 inset-x-0 z-50" : "fixed top-0 inset-x-0 z-50"}
      >
        <div
          className="max-w-6xl mx-auto flex items-center justify-between"
          style={{ height: 64, paddingLeft: 24, paddingRight: 24 }}
        >
          {/* Logo */}
          <a href="/" className="g-text font-bold tracking-tight shrink-0" style={{ fontSize: 17 }}>
            {SITE_META.name}
          </a>

          {/* Links — desktop ≥ 1024px */}
          <nav className="hidden lg:flex items-center" style={{ gap: 2 }}>
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                style={{ fontSize: 14, color: "var(--muted)", padding: "8px 14px", borderRadius: 8 }}
                className="font-medium transition-colors duration-200 hover:text-[var(--text)] hover:bg-white/[0.04]"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center shrink-0" style={{ gap: 12 }}>
            <a href="/contact" className="btn btn-accent hidden md:inline-flex">
              Get in touch
            </a>

            {/* Hamburger ≤ lg */}
            <button
              onClick={() => setOpen(v => !v)}
              aria-label="Menu"
              className="lg:hidden flex flex-col items-center justify-center"
              style={{ width: 36, height: 36, gap: 5 }}
            >
              {[
                open ? { rotate: 45, y: 7 }   : { rotate: 0, y: 0 },
                open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 },
                open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 },
              ].map((anim, i) => (
                <motion.span
                  key={i}
                  animate={anim}
                  transition={{ duration: 0.24 }}
                  className="block origin-center"
                  style={{ width: 20, height: 1.5, background: "var(--text)" }}
                />
              ))}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mob"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col"
            style={{ background: "var(--bg)" }}
          >
            <div
              className="absolute top-0 right-0 pointer-events-none"
              style={{ width: 380, height: 380, borderRadius: "50%", background: "rgba(108,71,255,0.07)", filter: "blur(100px)" }}
            />
            <div className="flex-1 flex flex-col justify-center px-8 pt-20" style={{ gap: 4 }}>
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.055, duration: 0.32, ease: E }}
                  className="flex items-center font-black tracking-tight"
                  style={{ fontSize: "clamp(1.7rem,5.5vw,2.4rem)", color: "var(--text)", padding: "10px 0", gap: 16 }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text)")}
                >
                  <span style={{ fontSize: 11, color: "var(--muted)", width: 22, flexShrink: 0 }}>0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="/contact"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.3, ease: E }}
                className="btn btn-accent w-fit mt-8"
              >
                Start a project →
              </motion.a>
            </div>
            <p className="px-8 pb-8" style={{ fontSize: 12, color: "var(--faint)" }}>
              © {new Date().getFullYear()} {SITE_META.name}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
