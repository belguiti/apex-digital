"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import { usePathname } from "next/navigation";

type CubicBezier = [number, number, number, number];
const EASE_IN_OUT: CubicBezier  = [0.76, 0, 0.24, 1];
const EASE_SMOOTH: CubicBezier  = [0.25, 0.46, 0.45, 0.94];

interface PageTransitionProps {
  children: React.ReactNode;
}

const curtainVariants: Variants = {
  initial: { scaleY: 1 },
  animate: {
    scaleY: 0,
    transition: { duration: 0.65, ease: EASE_IN_OUT },
  },
  exit: {
    scaleY: 1,
    transition: { duration: 0.55, ease: EASE_IN_OUT },
  },
};

const pageVariants: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_SMOOTH, delay: 0.35 },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3, ease: EASE_IN_OUT },
  },
};

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={`curtain-${pathname}`}
          className="fixed inset-0 z-[200] bg-[var(--color-accent)] pointer-events-none"
          style={{ transformOrigin: "top" }}
          variants={curtainVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        />
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={`page-${pathname}`}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
