"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const pathways = [
  {
    intention: "sourcing",
    title: "Sourcing",
    body: "Volume, region, timing.",
  },
  {
    intention: "distribution",
    title: "Distribution",
    body: "Territory and channels.",
  },
  {
    intention: "retail-hospitality",
    title: "Retail / hospitality",
    body: "Formats for your program.",
  },
  {
    intention: "other",
    title: "Other",
    body: "Partnerships and adjacent questions.",
  },
] as const;

export function BusinessPathways() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-y border-white/10 bg-ink text-ice">
      <div className="container-site section-y">
        <motion.div
          className="max-w-xl"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-aqua">
            Business
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            How to begin.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ice/60">
            Choose a path. None imply every service line is live.
          </p>
        </motion.div>

        <ul className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {pathways.map((item, index) => (
            <li key={item.intention}>
              <Link
                href={`/business-enquiries?intention=${item.intention}`}
                className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 no-underline sm:grid-cols-[4rem_minmax(0,12rem)_1fr_auto] sm:gap-8 sm:py-7"
              >
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ice/30 transition-colors group-hover:text-ember">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl font-semibold tracking-[-0.03em] text-ice transition-transform duration-300 group-hover:translate-x-0.5 sm:text-2xl">
                  {item.title}
                </span>
                <span className="col-span-2 text-sm leading-relaxed text-ice/50 sm:col-span-1">
                  {item.body}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden font-mono text-[0.68rem] text-ice/25 transition-colors group-hover:text-aqua sm:inline"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
