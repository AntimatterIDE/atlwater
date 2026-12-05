"use client";

import Image from "next/image";
import { Button } from "@/components/brand/Button";
import { motion, useReducedMotion } from "motion/react";

export function SourceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="source"
      className="relative isolate min-h-[78svh] overflow-hidden bg-ink text-ice"
    >
      <Image
        src="/brand/mountains-atmosphere.jpg"
        alt="Layered North Georgia mountain ridges under a clear sky"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/35"
        aria-hidden="true"
      />

      <div className="relative flex min-h-[78svh] items-end px-[var(--gutter)] pb-14 pt-24 sm:pb-16 lg:items-center lg:pb-20">
        <motion.div
          className="max-w-lg"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-aqua">
            Our Source
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            Chatsworth.
            <span className="mt-1.5 block text-ice/55">
              Appalachian foothills.
            </span>
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-ice/68">
            Natural spring water from North Georgia. Landscape sets regional
            atmosphere — not verified source photography.
          </p>
          <div className="mt-8">
            <Button href="/our-source" variant="inverse">
              Explore the source
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
