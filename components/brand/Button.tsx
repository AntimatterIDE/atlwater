import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary" | "inverse" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-ink text-ice hover:bg-ink border border-transparent shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]",
  secondary:
    "bg-transparent text-ink border border-ink/25 hover:border-ink hover:bg-paper/70",
  tertiary:
    "bg-transparent text-ink border-b border-ember rounded-none px-0 py-1 hover:text-ember-deep",
  inverse:
    "bg-ice text-ink hover:bg-paper border border-transparent",
  ghost:
    "bg-transparent text-ice border border-ice/30 hover:border-ice hover:bg-ice/10",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<ComponentProps<typeof Link>, "className" | "children" | "href">;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function classes(variant: Variant, className?: string) {
  const base =
    variant === "tertiary"
      ? "inline-flex items-center gap-2 text-[0.8rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-150"
      : "inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-150 disabled:opacity-60 disabled:pointer-events-none";
  return [base, variantClasses[variant], className].filter(Boolean).join(" ");
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = props.className;

  if ("href" in props && props.href) {
    const { href, children, ...rest } = props;
    return (
      <Link href={href} className={classes(variant, className)} {...rest}>
        {children}
      </Link>
    );
  }

  const { children, type, ...rest } = props as ButtonAsButton;
  return (
    <button
      type={type ?? "button"}
      className={classes(variant, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
