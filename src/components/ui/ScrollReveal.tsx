"use client";

import { motion, Variants, MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollRevealProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  /** fade-up | fade | scale | slide-left | slide-right */
  variant?: "fade-up" | "fade" | "scale" | "slide-left" | "slide-right";
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}

const presets: Record<string, Variants> = {
  "fade-up": {
    hidden:  { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fade: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1 },
  },
  scale: {
    hidden:  { opacity: 0, scale: 0.88 },
    visible: { opacity: 1, scale: 1 },
  },
  "slide-left": {
    hidden:  { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  "slide-right": {
    hidden:  { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
};

export default function ScrollReveal({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.15,
  ...rest
}: ScrollRevealProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={presets[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
