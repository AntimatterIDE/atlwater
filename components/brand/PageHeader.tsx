import type { ReactNode } from "react";
import { SectionIntro } from "@/components/brand/SectionIntro";

type PageHeaderProps = {
  index: string;
  label: string;
  title: string;
  accent?: string;
  children?: ReactNode;
};

export function PageHeader({
  index,
  label,
  title,
  accent,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-ink text-ice">
      <div
        className="pointer-events-none absolute inset-0 hero-atmosphere opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ember"
        aria-hidden="true"
      />
      <div className="container-site relative section-y">
        <SectionIntro
          as="h1"
          tone="ice"
          index={index}
          label={label}
          title={title}
          accent={accent}
        >
          {children}
        </SectionIntro>
      </div>
    </section>
  );
}
