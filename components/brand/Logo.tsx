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
  const text = tone === "light" ? "text-ice" : "text-ink";
  const sub = tone === "light" ? "text-ice/55" : "text-ink/50";

  return (
    <Link
      href="/"
      className={`group inline-flex max-w-full items-center gap-2.5 no-underline sm:gap-3 ${text} ${className}`}
      aria-label={`${site.name} home`}
    >
      {showMark ? (
        <Image
          src="/brand/logo-mark.jpg"
          alt=""
          width={40}
          height={55}
          priority={priority}
          className="h-8 w-auto shrink-0 object-contain ring-1 ring-white/10 sm:h-9"
        />
      ) : null}
      <span
        className={`flex min-w-0 flex-col leading-none ${
          compact ? "items-start" : "items-center text-center"
        }`}
      >
        <span className="font-display whitespace-nowrap text-[1.05rem] font-semibold tracking-[-0.035em] sm:text-[1.2rem]">
          North Georgia
        </span>
        <span
          className={`mt-1 whitespace-nowrap text-[0.52rem] font-semibold uppercase tracking-[0.22em] sm:text-[0.56rem] sm:tracking-[0.24em] ${sub}`}
        >
          Natural Springs
        </span>
      </span>
    </Link>
  );
}
