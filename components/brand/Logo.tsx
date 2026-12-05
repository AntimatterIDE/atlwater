import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

type LogoProps = {
  className?: string;
  showMark?: boolean;
  tone?: "light" | "dark";
  priority?: boolean;
  compact?: boolean;
};

export function Logo({
  className = "",
  showMark = false,
  tone = "dark",
  priority = false,
  compact = false,
}: LogoProps) {
  const text =
    tone === "light" ? "text-ice" : "text-ink";
  const sub =
    tone === "light" ? "text-ice/55" : "text-ink/50";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 no-underline ${text} ${className}`}
      aria-label={`${site.name} home`}
    >
      {showMark ? (
        <Image
          src="/brand/logo-mark.jpg"
          alt=""
          width={40}
          height={55}
          priority={priority}
          className="h-9 w-auto object-contain ring-1 ring-white/10 sm:h-10"
        />
      ) : null}
      <span
        className={`flex flex-col ${compact ? "items-start" : "items-center text-center"} leading-none`}
      >
        <span className="font-display text-[1.25rem] tracking-[-0.04em] sm:text-[1.45rem]">
          North Georgia
        </span>
        <span
          className={`mt-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.26em] ${sub}`}
        >
          Natural Springs
        </span>
      </span>
    </Link>
  );
}
