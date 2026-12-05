"use client";

import { Button } from "@/components/brand/Button";
import { SpecPanel } from "@/components/brand/SpecPanel";
import { getConfirmedClaims } from "@/content/claims";
import { getPrimaryProduct } from "@/content/products";
import { formatAddressLines, site } from "@/content/site";
import { motion, useReducedMotion } from "motion/react";

export function WaterSection() {
  const reduceMotion = useReducedMotion();
  const product = getPrimaryProduct();
  const confirmed = getConfirmedClaims();
  const address = formatAddressLines().join(", ");

  const confirmedRows = [
    {
      label: "Operating location",
      value: address,
      visible: confirmed.some((c) => c.id === "location-chatsworth"),
    },
    {
      label: "Product category",
      value: "Natural spring water / bottled water",
      visible: confirmed.some((c) => c.id === "category-spring-water"),
    },
    {
      label: "Direct contact",
      value: site.phone.display,
      visible: confirmed.some((c) => c.id === "phone-primary"),
    },
  ]
    .filter((slot) => slot.visible)
    .map(({ label, value }) => ({ label, value }));

  return (
    <section id="water" className="bg-paper text-ink">
      <div className="container-site section-y">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-mineral">
              Our Water
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.9] tracking-[-0.045em]">
              Only what we can prove.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/65 sm:text-lg">
              {product?.description ??
                "Natural spring water from Chatsworth, Georgia."}{" "}
              The “pH 7+” mark on brand artwork is graphics, not a dated
              laboratory analysis.
            </p>
            <div className="mt-9">
              <Button href="/our-water" variant="secondary">
                Full fact register
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpecPanel
              title="Confirmed today"
              rows={[
                {
                  label: "Category",
                  value: product?.category ?? "Natural spring water",
                },
                {
                  label: "Origin locality",
                  value: product?.originLocality ?? "Chatsworth, Georgia",
                },
                {
                  label: "Packaging",
                  value:
                    product?.packaging.fidelity === "provisional"
                      ? "Provisional development stage"
                      : "Approved",
                },
                {
                  label: "Laboratory analysis",
                  value:
                    product?.analysisStatus === "published"
                      ? "Published"
                      : "Awaiting approved report",
                },
                ...confirmedRows,
              ]}
              footnote={product?.packaging.fidelityNote}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
