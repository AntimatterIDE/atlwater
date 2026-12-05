"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type StaggeredTextProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Split into lines with | */
  separator?: string;
  delay?: number;
  /** Delay between segments in seconds */
  stagger?: number;
  /** Animate on mount instead of scroll */
  immediate?: boolean;
  accentLine?: number;
  accentClassName?: string;
};

const motionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

function StaticLines({
  Tag,
  className,
  lines,
  accentLine,
  accentClassName,
}: {
  Tag: "h1" | "h2" | "h3" | "p" | "span";
  className: string;
  lines: string[];
  accentLine?: number;
  accentClassName: string;
}) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span
          key={`${line}-${i}`}
          className={`block ${i === accentLine ? accentClassName : ""}`}
        >
          {line}
        </span>
      ))}
    </Tag>
  );
}

export function StaggeredText({
  text,
  className = "",
  as: Tag = "p",
  separator = "|",
  delay = 0,
  stagger = 0.08,
  immediate = false,
  accentLine,
  accentClassName = "text-ember",
}: StaggeredTextProps) {
  const reduceMotion = useReducedMotion();
  const lines = text.split(separator);

  if (reduceMotion) {
    return (
      <StaticLines
        Tag={Tag}
        className={className}
        lines={lines}
        accentLine={accentLine}
        accentClassName={accentClassName}
      />
    );
  }

  const MotionTag = motionTags[Tag];

  const lineNodes: ReactNode = lines.map((line, i) => (
    <span
      key={`${line}-${i}`}
      className={`block overflow-hidden ${i === accentLine ? accentClassName : ""}`}
    >
      <motion.span
        className="block"
        variants={{
          hidden: { y: "110%", opacity: 0, filter: "blur(6px)" },
          visible: {
            y: "0%",
            opacity: 1,
            filter: "blur(0px)",
            transition: {
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
      >
        {line}
      </motion.span>
    </span>
  ));

  const shared = {
    className,
    initial: "hidden" as const,
    variants: {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: stagger,
          delayChildren: delay,
        },
      },
    },
  };

  if (immediate) {
    return (
      <MotionTag {...shared} animate="visible">
        {lineNodes}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      {...shared}
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
    >
      {lineNodes}
    </MotionTag>
  );
}
