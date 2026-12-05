"use client";

import { Button } from "@/components/brand/Button";
import { BottleStage } from "@/components/three/BottleStage";
import { site } from "@/content/site";
import { motion, useReducedMotion } from "motion/react";

const facts = [
  { label: "Origin", value: "Chatsworth, Georgia" },
  { label: "Water", value: "Natural spring" },
  { label: "Standard", value: "Only proven facts" },
  { label: "Contact", value: site.phone.display },
] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-ice text-ink">
      <div
        className="pointer-events-none absolute inset-0 product-stage"
        aria-hidden="true"
      />

      <div className="relative grid min-h-[calc(100svh-4.75rem)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="relative z-10 order-1 flex flex-col justify-center px-[var(--gutter)] pb-6 pt-10 sm:pt-12 lg:pb-12 lg:pt-14">
          <motion.p
            className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-mineral"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            Chatsworth, Georgia
          </motion.p>

          <motion.h1
            className="mt-5 font-display text-[clamp(3rem,7.5vw,5.8rem)] leading-[0.88] tracking-[-0.045em] text-ink"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="block">North Georgia</span>
            <span className="mt-1 block text-ink/70">Natural Springs</span>
          </motion.h1>

          <motion.p
            className="mt-5 max-w-[20rem] font-display text-[clamp(1.45rem,2.8vw,1.95rem)] leading-[1.15] tracking-[-0.03em] text-ink/55"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Source to certainty.
          </motion.p>

          <motion.p
            className="mt-5 max-w-sm text-base leading-relaxed text-ink/65 sm:text-[1.05rem]"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.26,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Natural spring water from Chatsworth — for partners who need a clear
            commercial conversation.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Button href="/business-enquiries">Start a conversation</Button>
            <Button href="/our-water" variant="secondary">
              See the facts
            </Button>
          </motion.div>
        </div>

        <div className="relative order-2 min-h-[56svh] lg:min-h-0">
          <div className="absolute inset-0 flex items-center justify-center px-6 pb-8 pt-2 sm:px-10 lg:px-8 lg:pb-10 lg:pt-6">
            <div className="h-full w-full max-w-[28rem] lg:max-w-none">
              <BottleStage layout="plate" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-ink/10 bg-paper/70 backdrop-blur-sm">
        <dl className="container-site grid grid-cols-2 gap-x-6 gap-y-5 py-6 sm:grid-cols-4 sm:gap-0 sm:py-7">
          {facts.map((item, i) => (
            <div
              key={item.label}
              className={i > 0 ? "sm:border-l sm:border-ink/10 sm:pl-6" : undefined}
            >
              <dt className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-mineral">
                {item.label}
              </dt>
              <dd className="mt-2 text-sm font-medium text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
