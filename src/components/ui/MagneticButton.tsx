"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
}

export default function MagneticButton({
  children,
  className,
  strength = 0.32,
  onClick,
  href,
  variant = "primary",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = ref.current!.getBoundingClientRect();
    setPosition({
      x: (e.clientX - (left + width  / 2)) * strength,
      y: (e.clientY - (top  + height / 2)) * strength,
    });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  // Base styles common to all variants
  const base = "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-250 select-none overflow-hidden";

  const variants = {
    primary: "bg-[var(--color-accent)] text-white hover:bg-violet-500 btn-glow",
    outline: "border border-white/20 text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
    ghost:   "text-[var(--color-muted)] hover:text-[var(--color-text)]",
  };

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.4 }}
      data-cursor-hover
      className={cn(base, variants[variant], className)}
    >
      {/* Shine sweep */}
      <span className="absolute inset-0 translate-x-[-110%] bg-gradient-to-r from-transparent via-white/10 to-transparent
        group-hover:translate-x-[110%] transition-transform duration-700 pointer-events-none" />
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="group inline-block" onClick={onClick}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" className="group inline-block" onClick={onClick}>
      {inner}
    </button>
  );
}
