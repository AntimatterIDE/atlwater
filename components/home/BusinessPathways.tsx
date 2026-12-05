"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const pathways = [
  {
    intention: "sourcing",
    title: "Sourcing water",
    body: "Volume hypotheses, destination region, and timing.",
  },
  {
    intention: "distribution",
    title: "Distribution",
    body: "Territory and channels — a conversation, not an appointment.",
  },
  {
    intention: "retail-hospitality",
    title: "Retail or hospitality",
    body: "Whether formats can support your program.",
  },
  {
    intention: "other",
    title: "Other enquiry",
    body: "Partnership ideas and adjacent commercial questions.",
  },
] as const;

export function BusinessPathways() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-y border-white/10 bg-ink text-ice">
      <div className="container-site section-y">
        <motion.div
          className="max-w-2xl"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-aqua">
            Business
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.92] tracking-[-0.045em]">
            How the conversation starts.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ice/65">
            Choose a path to route your enquiry. None of these imply that every
            service line is currently offered.
          </p>
        </motion.div>

        <ol className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {pathways.map((item, index) => (
            <motion.li
              key={item.intention}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={`/business-enquiries?intention=${item.intention}`}
                className="group grid gap-3 py-7 no-underline transition-colors sm:grid-cols-[4.5rem_minmax(0,14rem)_1fr_auto] sm:items-baseline sm:gap-8 sm:py-8"
              >
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ice/35 transition-colors group-hover:text-aqua">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-2xl leading-none tracking-[-0.03em] text-ice transition-transform duration-400 group-hover:translate-x-1 sm:text-[1.75rem]">
                  {item.title}
                </span>
                <span className="max-w-md text-sm leading-relaxed text-ice/55">
                  {item.body}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ice/30 transition-colors group-hover:text-aqua sm:inline"
                >
                  →
                </span>
              </Link>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
