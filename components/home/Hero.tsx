"use client";

import { Button } from "@/components/brand/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggeredText } from "@/components/motion/StaggeredText";
import { BottleStage } from "@/components/three/BottleStage";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ice">
      <div
        className="pointer-events-none absolute inset-0 hero-atmosphere"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-ember"
        aria-hidden="true"
      />

      <div className="relative grid min-h-[calc(100svh-4.75rem)] lg:grid-cols-[minmax(18rem,0.88fr)_minmax(0,1.12fr)] lg:grid-rows-[auto_1fr]">
        <div className="relative z-10 order-1 px-[var(--gutter)] pb-4 pt-8 sm:pt-10 lg:col-start-1 lg:row-start-1 lg:border-r lg:border-white/10 lg:pb-0 lg:pt-14">
          <FadeIn immediate delay={0.05}>
            <p className="kicker">
              01 — {site.address.city}, {site.address.region}
            </p>
          </FadeIn>

          <FadeIn immediate delay={0.12} className="mt-5 sm:mt-6">
            <p className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[0.92] tracking-[-0.03em] text-ice">
              North Georgia
              <span className="mt-1.5 block text-[0.62rem] font-sans font-semibold uppercase tracking-[0.32em] text-ice/55 sm:text-[0.68rem]">
                Natural Springs
              </span>
            </p>
          </FadeIn>

          <StaggeredText
            as="h1"
            text="Source|to|certainty."
            separator="|"
            immediate
            delay={0.22}
            stagger={0.12}
            accentLine={2}
            className="mt-6 font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.8] tracking-[-0.05em] text-ice sm:mt-8"
          />
        </div>

        <div className="relative order-2 min-h-[48svh] overflow-hidden bg-navy-950 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-0">
          <div
            className="pointer-events-none absolute inset-0 bottle-glow"
            aria-hidden="true"
          />
          <div className="absolute inset-0 scale-[1.04] sm:scale-110 lg:scale-[1.08]">
            <BottleStage layout="plate" />
          </div>
        </div>

        <FadeIn
          immediate
          delay={0.5}
          className="relative z-10 order-3 max-w-md px-[var(--gutter)] py-8 lg:col-start-1 lg:row-start-2 lg:border-r lg:border-white/10 lg:py-10"
        >
          <p className="text-base leading-relaxed text-ice/72 sm:text-lg">
            Natural spring water from Chatsworth — for partners who need a clear
            commercial conversation.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/business-enquiries" variant="inverse">
              Start a conversation
            </Button>
            <Button href="/our-water" variant="ghost">
              See the facts
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
