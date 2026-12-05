"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/brand/Button";
import { site, type NavItem } from "@/content/site";

type MobileNavProps = {
  items: NavItem[];
};

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex h-11 min-w-11 items-center justify-center border border-ice/25 px-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ice"
        aria-expanded={open}
        aria-controls="mobile-nav-dialog"
        onClick={() => setOpen(true)}
      >
        Menu
      </button>

      <dialog
        id="mobile-nav-dialog"
        ref={dialogRef}
        aria-labelledby={titleId}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-ink p-0 text-ice open:flex open:flex-col"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setOpen(false);
          }
        }}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 id={titleId} className="font-display text-2xl text-ice">
            Menu
          </h2>
          <button
            type="button"
            className="inline-flex h-11 min-w-11 items-center justify-center border border-white/20 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ice"
            onClick={() => setOpen(false)}
          >
            Close
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-5 py-8" aria-label="Mobile">
          {items.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-baseline justify-between gap-4 border-b border-white/10 px-1 py-4 text-ice"
            >
              <span className="font-display text-3xl tracking-[-0.03em]">
                {item.label}
              </span>
              <span className="kicker">
                {String(index + 1).padStart(2, "0")}
              </span>
            </Link>
          ))}
          <a
            href={site.phone.href}
            className="mt-6 px-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ice/80"
          >
            Call {site.phone.display}
          </a>
          <div className="mt-8">
            <Button
              href="/business-enquiries"
              variant="inverse"
              className="w-full"
            >
              Discuss fit
            </Button>
          </div>
        </nav>
      </dialog>
    </div>
  );
}
