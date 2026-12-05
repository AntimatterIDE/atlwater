"use client";

import { motion, useReducedMotion } from "motion/react";

type WaterlineProps = {
  className?: string;
  animated?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function Waterline({ className = "", animated = true }: WaterlineProps) {
  const reduce = useReducedMotion();

  if (!animated || reduce) {
    return <span className={`waterline ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.span
      className={`waterline ${className}`}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.6, ease }}
    />
  );
}
