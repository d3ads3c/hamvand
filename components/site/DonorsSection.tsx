"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type DonorEntry = {
  id: string;
  name: string | null;
  amount: number;
  date: string;
};

const numberFa = new Intl.NumberFormat("fa-IR");
const dateFa = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" });

function formatDate(value: string) {
  return dateFa.format(new Date(`${value}T12:00:00`));
}

export default function DonorsSection({ donors, donateHref }: { donors: DonorEntry[]; donateHref: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const sortedDonors = [...donors].sort((first, second) => second.date.localeCompare(first.date));

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen]);

  return (
    <aside aria-labelledby="all-donors-heading" className="rounded-3xl bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-primary">همراهی جمعی</p>
          <h2 id="all-donors-heading" className="mt-1 text-2xl font-black">همه حامیان</h2>
        </div>
        <span className="text-sm font-bold text-black/55">{numberFa.format(donors.length)} نمونه</span>
      </div>

      <ol className="mt-4 divide-y divide-black/10">
        {sortedDonors.slice(0, 3).map((donor) => (
          <li key={donor.id} className="flex items-center justify-between gap-3 py-4">
            <div className="min-w-0">
              <p className="truncate font-bold">{donor.name || "یک حامی"}</p>
              <time dateTime={donor.date} className="mt-1 block text-xs text-black/50">{formatDate(donor.date)}</time>
            </div>
            <span className="shrink-0 text-sm">{numberFa.format(donor.amount)} تومان</span>
          </li>
        ))}
      </ol>

      <p className="mt-1 text-xs leading-6 text-black/45">نام، مبالغ و تاریخ‌ها نمونه نمایشی هستند؛ این فهرست به سامانه پرداخت متصل نیست.</p>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-primary px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        نمایش همه {numberFa.format(donors.length)} حامی نمونه
      </button>
      <Link href={donateHref} className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">
        پیوستن به حامیان
      </Link>

      {isOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="donors-dialog-title"
            className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white"
          >
            <header className="flex items-start justify-between gap-4 border-b border-black/10 p-5 sm:p-6">
              <div>
                <p className="text-xs font-bold text-primary">فهرست کامل نمونه‌ها · مرتب‌شده بر اساس تاریخ</p>
                <h2 id="donors-dialog-title" className="mt-1 text-xl font-black">همه حامیان</h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="بستن فهرست حامیان"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-xl transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-primary"
              >
                ×
              </button>
            </header>
            <ol className="overflow-y-auto px-5 sm:px-6">
              {sortedDonors.map((donor, index) => (
                <li key={donor.id} className="flex items-center justify-between gap-4 border-b border-black/10 py-4 last:border-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{numberFa.format(index + 1)}</span>
                    <div className="min-w-0">
                      <p className="truncate font-bold">{donor.name || "یک حامی"}</p>
                      <time dateTime={donor.date} className="mt-1 block text-xs text-black/50">{formatDate(donor.date)}</time>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-bold">{numberFa.format(donor.amount)} تومان</span>
                </li>
              ))}
            </ol>
            <p className="border-t border-black/10 px-5 py-4 text-xs leading-6 text-black/50 sm:px-6">اطلاعات این فهرست نمونه است و به‌عنوان سابقه واقعی حمایت تلقی نمی‌شود.</p>
          </div>
        </div>
      )}
    </aside>
  );
}