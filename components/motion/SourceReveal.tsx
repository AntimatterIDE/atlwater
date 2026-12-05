"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type SourceRevealProps = {
  children: ReactNode;
  className?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function SourceReveal({ children, className = "" }: SourceRevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.01, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.8, ease }}
    >
      {children}
    </motion.div>
  );
}
