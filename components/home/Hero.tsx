"use client";

import { Button } from "@/components/brand/Button";
import { BottleStage } from "@/components/three/BottleStage";
import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-ice text-ink">
      <div
        className="pointer-events-none absolute inset-0 product-stage"
        aria-hidden="true"
      />

      <div className="relative grid min-h-[calc(100svh-4.75rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="relative z-10 order-1 flex flex-col justify-center px-[var(--gutter)] pb-8 pt-12 sm:pt-14 lg:pb-16 lg:pt-16">
          <motion.p
            className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-mineral"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            Chatsworth, Georgia
          </motion.p>

          <motion.h1
            className="mt-6 font-display text-[clamp(3.2rem,8vw,6.4rem)] leading-[0.86] tracking-[-0.05em] text-ink"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="block">North Georgia</span>
            <span className="mt-1 block text-ink/55">Natural Springs</span>
          </motion.h1>

          <motion.p
            className="mt-7 max-w-[22rem] text-base leading-relaxed text-ink/65 sm:text-[1.1rem]"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Natural spring water for partners who need a clear commercial
            conversation.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Button href="/business-enquiries">Start a conversation</Button>
            <Button href="/our-water" variant="secondary">
              See the facts
            </Button>
          </motion.div>
        </div>

        <div className="relative order-2 min-h-[52svh] lg:min-h-0">
          <div className="absolute inset-0 flex items-center justify-center px-6 pb-10 pt-2 sm:px-10 lg:px-8 lg:pb-12 lg:pt-4">
            <div className="h-full w-full max-w-[28rem] lg:max-w-none">
              <BottleStage layout="plate" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
