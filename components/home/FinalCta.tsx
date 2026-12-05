"use client";

import { Button } from "@/components/brand/Button";
import { site } from "@/content/site";
import { motion, useReducedMotion } from "motion/react";

const steps = [
  {
    title: "Share requirements",
    body: "Intention, region, and what you need to evaluate.",
  },
  {
    title: "Discuss fit",
    body: "Whether the enquiry aligns with what we can responsibly discuss.",
  },
  {
    title: "Confirm details",
    body: "Specs and terms are confirmed in conversation — not by the form alone.",
  },
] as const;

export function FinalCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ice text-ink">
      <div className="container-site section-y grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-mineral">
            Next
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.88] tracking-[-0.045em]">
            Certainty starts
            <span className="mt-1 block text-ink/50">with a conversation.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/65 sm:text-lg">
            An enquiry opens a discussion — not an order, supply guarantee, or
            quote.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/business-enquiries">Start a conversation</Button>
            <Button href={site.phone.href} variant="secondary">
              Call {site.phone.display}
            </Button>
          </div>
        </motion.div>

        <motion.ol
          className="space-y-8 border-t border-ink/10 pt-10 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-mineral">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl leading-none tracking-[-0.03em] sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
