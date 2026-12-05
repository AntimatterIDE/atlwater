import type { ReactNode } from "react";

type SectionIntroProps = {
  index?: string;
  label?: string;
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
  const accentColor = tone === "ice" ? "text-ice/55" : "text-ink/50";
  const bodyColor = tone === "ice" ? "text-ice/70" : "text-ink/68";
  const labelColor = tone === "ice" ? "text-aqua" : "text-mineral";
  const indexColor = tone === "ice" ? "text-ice/35" : "text-ink/35";

  return (
    <div className="max-w-3xl">
      {(index || label) && (
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          {index ? (
            <p
              className={`font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] ${indexColor}`}
            >
              {index}
            </p>
          ) : null}
          {label ? (
            <p
              className={`font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] ${labelColor}`}
            >
              {label}
            </p>
          ) : null}
        </div>
      )}
      <Tag
        className={`font-display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.035em] ${index || label ? "mt-4" : ""} ${titleColor}`}
      >
        {title}
        {accent ? (
          <span className={`mt-2 block ${accentColor}`}>{accent}</span>
        ) : null}
      </Tag>
      {children ? (
        <div
          className={`mt-5 max-w-xl space-y-4 text-base leading-relaxed sm:text-lg ${bodyColor}`}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
