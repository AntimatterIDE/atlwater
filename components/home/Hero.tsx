"use client";

import { Button } from "@/components/brand/Button";
import { BottleStage } from "@/components/three/BottleStage";
import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate -mt-[var(--header-h)] min-h-[100svh] overflow-hidden bg-ink text-ice">
      <div
        className="pointer-events-none absolute inset-0 cinema-stage"
        aria-hidden="true"
      />

      <div className="absolute inset-0 flex items-center justify-center px-4 pb-10 pt-[calc(var(--header-h)+1rem)] sm:px-8 lg:px-12">
        <div className="h-[min(78svh,44rem)] w-full max-w-[28rem] sm:max-w-[32rem] lg:h-[min(84svh,50rem)] lg:max-w-[38rem]">
          <BottleStage layout="plate" tone="dark" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-ink via-ink/70 to-transparent lg:h-[36%]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-ink/80 via-ink/35 to-transparent max-lg:hidden" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-[var(--gutter)] pb-14 pt-[calc(var(--header-h)+2rem)] sm:pb-16 lg:justify-center lg:pb-20">
        <div className="pointer-events-auto max-w-md">
          <motion.p
            className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-aqua"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            Chatsworth, Georgia
          </motion.p>

          <motion.h1
            className="mt-5 font-display text-[clamp(2.4rem,4.5vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ice"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            North Georgia
            <span className="mt-1.5 block text-ice/55">Natural Springs</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[18rem] text-base leading-relaxed text-ice/65"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Natural spring water. Clear facts. A real conversation.
          </motion.p>

          <motion.div
            className="mt-8"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Button href="/business-enquiries" variant="inverse">
              Start a conversation
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
