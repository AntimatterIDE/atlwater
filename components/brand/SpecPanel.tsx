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
};

export function SpecPanel({
  title,
  rows,
  footnote,
  className = "",
}: SpecPanelProps) {
  return (
    <div
      className={`border-l border-mineral-600 bg-white/40 pl-5 ${className}`}
    >
      {title ? (
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-mineral-600">
          {title}
        </h3>
      ) : null}
      <dl className="space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4"
          >
            <dt className="text-sm text-navy-900/65">{row.label}</dt>
            <dd className="font-mono text-sm text-navy-900">{row.value}</dd>
          </div>
        ))}
      </dl>
      {footnote ? (
        <p className="mt-4 text-xs leading-relaxed text-navy-900/55">
          {footnote}
        </p>
      ) : null}
    </div>
  );
}
