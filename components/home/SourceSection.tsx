"use client";

import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { motion, useReducedMotion } from "motion/react";

export function SourceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="source" className="relative isolate min-h-[88svh] overflow-hidden bg-ink text-ice">
      <Image
        src="/brand/mountains-atmosphere.jpg"
        alt="Layered North Georgia mountain ridges under a clear sky"
        fill
        className="object-cover"
        sizes="100vw"
        priority={false}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/55 to-ink/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30"
        aria-hidden="true"
      />

      <div className="relative flex min-h-[88svh] items-end px-[var(--gutter)] pb-14 pt-28 sm:pb-20 lg:items-center lg:pb-24 lg:pt-24">
        <div className="max-w-xl">
          <motion.p
            className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-aqua"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            Our Source
          </motion.p>
          <motion.h2
            className="mt-5 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] tracking-[-0.045em]"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            Chatsworth.
            <span className="mt-2 block text-ice/60">Appalachian foothills.</span>
          </motion.h2>
          <motion.p
            className="mt-6 max-w-md text-base leading-relaxed text-ice/72 sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            We bottle natural spring water here for organizations evaluating
            product fit. The landscape sets regional atmosphere — not verified
            source photography.
          </motion.p>
          <motion.div
            className="mt-9"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button href="/our-source" variant="inverse">
              Explore the source
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
