"use client";

import { Button } from "@/components/brand/Button";
import { site } from "@/content/site";
import { motion, useReducedMotion } from "motion/react";

const steps = [
  "Share what you need",
  "We discuss fit",
  "Confirm details together",
] as const;

export function FinalCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-ice text-ink">
      <div className="container-site section-y">
        <motion.div
          className="max-w-2xl"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-mineral">
            Next
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            Start with a conversation.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink/65">
            An enquiry opens a discussion — not an order, supply guarantee, or
            quote.
          </p>

          <ol className="mt-8 space-y-3 border-l border-ink/15 pl-5">
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex items-baseline gap-3 text-sm text-ink/70"
              >
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-mineral">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/business-enquiries">Start a conversation</Button>
            <Button href={site.phone.href} variant="secondary">
              Call {site.phone.display}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
