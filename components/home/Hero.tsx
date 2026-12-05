"use client";

import { Button } from "@/components/brand/Button";
import { BottleStage } from "@/components/three/BottleStage";
import { site } from "@/content/site";
import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-[calc(100svh-4.75rem)] overflow-hidden bg-ink text-ice">
      {/* Full-bleed product plane — the composition */}
      <div className="absolute inset-0 bg-navy-950">
        <div
          className="pointer-events-none absolute inset-0 bottle-glow opacity-90"
          aria-hidden="true"
        />
        <div className="absolute inset-0 mx-auto max-w-[52rem] scale-[1.08] sm:scale-100 lg:right-[-4%] lg:left-auto lg:mx-0 lg:w-[58%] lg:max-w-none lg:scale-[1.12]">
          <BottleStage layout="plate" />
        </div>
      </div>

      {/* Soft veil — keep the bottle lit, only cradle the copy */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/55 via-transparent to-ink/70 lg:bg-[linear-gradient(90deg,rgba(7,11,18,0.92)_0%,rgba(7,11,18,0.72)_28%,rgba(7,11,18,0.18)_48%,transparent_62%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-[calc(100svh-4.75rem)] flex-col justify-end px-[var(--gutter)] pb-10 pt-8 sm:pb-14 sm:pt-12 lg:max-w-[42rem] lg:justify-center lg:pb-16">
        <motion.p
          className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-aqua"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Chatsworth, Georgia
        </motion.p>

        <motion.h1
          className="mt-5 font-display text-[clamp(3.2rem,9vw,6.4rem)] leading-[0.86] tracking-[-0.045em] text-ice"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="block">North Georgia</span>
          <span className="mt-1 block text-[0.78em] text-ice/88">
            Natural Springs
          </span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-[22rem] font-display text-[clamp(1.55rem,3.2vw,2.15rem)] leading-[1.15] tracking-[-0.03em] text-ice/78"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Source to certainty.
        </motion.p>

        <motion.p
          className="mt-5 max-w-sm text-base leading-relaxed text-ice/68 sm:text-[1.05rem]"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          Natural spring water from Chatsworth — for partners who need a clear
          commercial conversation.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button href="/business-enquiries" variant="inverse">
            Start a conversation
          </Button>
          <Button href="/our-water" variant="ghost">
            See the facts
          </Button>
        </motion.div>

        <p className="sr-only">{site.name}</p>
      </div>
    </section>
  );
}
