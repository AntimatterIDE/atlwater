import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-navy-900 text-white hover:bg-navy-700 border border-transparent",
  secondary:
    "bg-transparent text-navy-900 border border-navy-900/25 hover:border-navy-900 hover:bg-white/60",
  tertiary:
    "bg-transparent text-navy-900 border-b border-mineral-600 rounded-none px-0 py-1 hover:border-sun-500",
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
      ? "inline-flex items-center gap-2 text-sm font-medium tracking-wide transition-colors duration-150"
      : "inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] px-5 py-3 text-sm font-medium tracking-wide transition-colors duration-150 disabled:opacity-60 disabled:pointer-events-none";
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
