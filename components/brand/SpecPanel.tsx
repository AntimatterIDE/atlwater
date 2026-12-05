import type { ReactNode } from "react";

export type SpecRow = {
  label: string;
  value: ReactNode;
};

type SpecPanelProps = {
  title?: string;
  rows: SpecRow[];
  footnote?: string;
  className?: string;
  tone?: "ink" | "ice";
};

export function SpecPanel({
  title,
  rows,
  footnote,
  className = "",
  tone = "ink",
}: SpecPanelProps) {
  const line = tone === "ice" ? "border-white/15" : "border-ink/12";
  const label = tone === "ice" ? "text-ice/45" : "text-ink/45";
  const value = tone === "ice" ? "text-ice" : "text-ink";
  const note = tone === "ice" ? "text-ice/55" : "text-ink/55";

  return (
    <div className={className}>
      {title ? (
        <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.28em] text-mineral">
          {title}
        </p>
      ) : null}
      <dl className={title ? `mt-5 border-t ${line}` : `border-t ${line}`}>
        {rows.map((row) => (
          <div
            key={row.label}
            className={`grid gap-2 border-b py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-8 ${line}`}
          >
            <dt
              className={`font-mono text-[0.62rem] uppercase tracking-[0.2em] ${label}`}
            >
              {row.label}
            </dt>
            <dd className={`text-base font-medium leading-snug ${value}`}>
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      {footnote ? (
        <p className={`border-b py-5 text-sm leading-relaxed ${line} ${note}`}>
          {footnote}
        </p>
      ) : null}
    </div>
  );
}
