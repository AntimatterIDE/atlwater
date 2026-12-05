import type { ReactNode } from "react";

type SectionIntroProps = {
  index?: string;
  label: string;
  title: string;
  accent?: string;
  children?: ReactNode;
  tone?: "ink" | "ice";
  as?: "h1" | "h2";
};

export function SectionIntro({
  index,
  label,
  title,
  accent,
  children,
  tone = "ink",
  as: Tag = "h2",
}: SectionIntroProps) {
  const titleColor = tone === "ice" ? "text-ice" : "text-ink";
  const bodyColor = tone === "ice" ? "text-ice/70" : "text-ink/72";
  const labelColor = tone === "ice" ? "text-aqua" : "text-mineral";

  return (
    <div className="max-w-3xl">
      <p
        className={`font-mono text-[0.68rem] font-medium uppercase tracking-[0.28em] ${labelColor}`}
      >
        {index ? `${index} — ${label}` : label}
      </p>
      <Tag
        className={`mt-5 font-display text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.88] tracking-[-0.045em] ${titleColor}`}
      >
        {title}
        {accent ? (
          <span
            className={`block ${tone === "ice" ? "text-ice/55" : "text-ink/45"}`}
          >
            {accent}
          </span>
        ) : null}
      </Tag>
      {children ? (
        <div
          className={`mt-6 max-w-xl space-y-4 text-base leading-relaxed sm:text-lg ${bodyColor}`}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
