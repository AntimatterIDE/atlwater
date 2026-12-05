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
      label: "Location",
      value: address,
      visible: confirmed.some((c) => c.id === "location-chatsworth"),
    },
    {
      label: "Category",
      value: "Natural spring water",
      visible: confirmed.some((c) => c.id === "category-spring-water"),
    },
    {
      label: "Contact",
      value: site.phone.display,
      visible: confirmed.some((c) => c.id === "phone-primary"),
    },
  ]
    .filter((slot) => slot.visible)
    .map(({ label, value }) => ({ label, value }));

  return (
    <section id="water" className="bg-paper text-ink">
      <div className="container-site section-y">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-mineral">
              Our Water
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              Only what we can prove.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink/65">
              {product?.description ??
                "Natural spring water from Chatsworth, Georgia."}{" "}
              “pH 7+” on the mark is artwork, not a lab report.
            </p>
            <div className="mt-8">
              <Button href="/our-water" variant="secondary">
                Full fact register
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <SpecPanel
              title="Confirmed today"
              rows={[
                {
                  label: "Origin",
                  value: product?.originLocality ?? "Chatsworth, Georgia",
                },
                {
                  label: "Packaging",
                  value:
                    product?.packaging.fidelity === "provisional"
                      ? "Provisional"
                      : "Approved",
                },
                {
                  label: "Lab analysis",
                  value:
                    product?.analysisStatus === "published"
                      ? "Published"
                      : "Awaiting approved report",
                },
                ...confirmedRows,
              ]}
              footnote={
                product?.packaging.fidelity === "provisional"
                  ? "Bottle geometry is a development asset until approved packaging is supplied."
                  : product?.packaging.fidelityNote
              }
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
