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
    <div className={`border-l-2 border-ember bg-ice/80 pl-6 ${className}`}>
      {title ? (
        <h3 className="mb-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mineral">
          {title}
        </h3>
      ) : null}
      <dl className="space-y-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-1 border-b border-ink/8 pb-4 last:border-b-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-6"
          >
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink/45">
              {row.label}
            </dt>
            <dd className="font-mono text-sm leading-relaxed text-ink">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      {footnote ? (
        <p className="mt-5 text-xs leading-relaxed text-ink/50">{footnote}</p>
      ) : null}
    </div>
  );
}
