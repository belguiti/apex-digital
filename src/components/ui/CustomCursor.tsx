"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible]   = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  // Outer ring: smooth lag
  const rx = useSpring(mx, { stiffness: 100, damping: 22, mass: 0.6 });
  const ry = useSpring(my, { stiffness: 100, damping: 22, mass: 0.6 });

  // Inner dot: near-instant
  const dx = useSpring(mx, { stiffness: 700, damping: 35 });
  const dy = useSpring(my, { stiffness: 700, damping: 35 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setVisible(true);

    const onMove = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-cursor-hover], input, textarea, select"));
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover",  onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover",  onOver);
    };
  }, [mx, my]);

  if (!visible) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none"
        style={{
          x: rx,
          y: ry,
          translateX: "-50%",
          translateY: "-50%",
          borderRadius: "50%",
        }}
        animate={{
          width:           hovering ? 48 : 28,
          height:          hovering ? 48 : 28,
          backgroundColor: hovering ? "rgba(108,71,255,0.12)" : "transparent",
          borderColor:     hovering ? "#6c47ff" : "rgba(240,240,245,0.75)",
          borderWidth:     hovering ? 1.5 : 1,
          borderStyle:     "solid",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none"
        style={{
          x: dx,
          y: dy,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width:           hovering ? 5 : 4,
          height:          hovering ? 5 : 4,
          opacity:         hovering ? 0.5 : 1,
          backgroundColor: hovering ? "#6c47ff" : "#f0f0f5",
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
