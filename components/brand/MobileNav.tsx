"use client";

import Link from "next/link";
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
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] border border-navy-900/20 px-3 text-sm font-medium text-navy-900"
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
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-stone-50 p-0 text-navy-900 open:flex open:flex-col"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setOpen(false);
          }
        }}
      >
        <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
          <h2 id={titleId} className="font-display text-lg font-semibold">
            Menu
          </h2>
          <button
            type="button"
            className="inline-flex h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] border border-navy-900/20 text-sm font-medium"
            onClick={() => setOpen(false)}
          >
            Close
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-5 py-6" aria-label="Mobile">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[var(--radius-control)] px-3 py-3 text-base font-medium text-navy-900 hover:bg-white"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.phone.href}
            className="mt-2 rounded-[var(--radius-control)] px-3 py-3 text-base font-medium text-mineral-600"
          >
            Call {site.phone.display}
          </a>
          <div className="mt-6">
            <Button
              href="/business-enquiries"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Discuss Your Water Needs
            </Button>
          </div>
        </nav>
      </dialog>
    </div>
  );
}
