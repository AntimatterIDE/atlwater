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
    <section className="border-b border-white/10 bg-ink text-ice">
      <div className="container-site section-y">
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
