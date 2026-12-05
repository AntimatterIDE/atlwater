import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  priority?: boolean;
};

export function Logo({
  className = "",
  showWordmark = true,
  priority = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 text-navy-900 no-underline ${className}`}
      aria-label={`${site.name} home`}
    >
      <Image
        src="/brand/logo-mark.jpg"
        alt=""
        width={48}
        height={66}
        priority={priority}
        className="h-11 w-auto object-contain sm:h-12"
      />
      {showWordmark ? (
        <span className="flex max-w-[11rem] flex-col leading-tight sm:max-w-[14rem]">
          <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em] sm:text-base">
            North Georgia
          </span>
          <span className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-mineral-600 sm:text-xs">
            Natural Springs
          </span>
        </span>
      ) : null}
    </Link>
  );
}
