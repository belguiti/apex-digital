"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  by?: "words" | "chars";
  stagger?: number;
  delay?: number;
  once?: boolean;
}

type CubicBezier = [number, number, number, number];
const EASE: CubicBezier = [0.25, 0.46, 0.45, 0.94];

const containerVariants: Variants = {
  hidden: {},
  visible: (stagger: number) => ({
    transition: { staggerChildren: stagger },
  }),
};

const itemVariants: Variants = {
  hidden:  { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.65, ease: EASE },
  },
};

export default function AnimatedText({
  text,
  className,
  as: Tag = "p",
  by = "words",
  stagger = 0.07,
  delay = 0,
  once = true,
}: AnimatedTextProps) {
  const units = by === "words" ? text.split(" ") : text.split("");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const TagAny = Tag as any;

  const inner = units.map((unit, i) => (
    <span key={i} className="inline-block overflow-hidden" aria-hidden="true">
      <motion.span className="inline-block" variants={itemVariants}>
        {unit}
      </motion.span>
    </span>
  ));

  return (
    <motion.div
      variants={containerVariants}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-60px" }}
      style={{ transitionDelay: `${delay}s` }}
    >
      <TagAny
        className={cn("inline-flex flex-wrap gap-x-[0.25em]", className)}
        aria-label={text}
      >
        {inner}
      </TagAny>
    </motion.div>
  );
}
