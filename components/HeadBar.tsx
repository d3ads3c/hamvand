"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function HeadBar({ shopEnabled }: { shopEnabled: boolean }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = [
    { href: "/", label: "خانه" },
    { href: "/programs", label: "برنامه‌ها" },
    { href: "/campaigns", label: "کمپین‌ها" },
    { href: "/poyesh", label: "پویش" },
    ...(shopEnabled ? [{ href: "/shop", label: "فروشگاه" }] : []),
    { href: "/archive", label: "آرشیو تصاویر" },
    { href: "/about", label: "درباره ما" },
    { href: "/contact", label: "تماس با ما" },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="relative z-40 px-5 py-4 sm:px-10 sm:py-5 lg:px-20">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/img/hamvand-logo.png"
            alt="نشان کانون هموند"
            width={48}
            height={48}
            className="size-11 object-contain sm:size-12"
          />
          <span>
            <span className="block font-bold">کانون هموند</span>
            <span className="mt-1 block text-xs font-light text-gray-500">
              کانون همیاری و نیکوکاری
            </span>
          </span>
        </Link>
        <nav aria-label="ناوبری اصلی" className="hidden xl:block">
          <ul className="flex items-center justify-center gap-1 rounded-full bg-white p-1 text-sm">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-full px-3 py-3 duration-200 lg:px-4 ${isActive ? "bg-primary text-white shadow-xl shadow-primary/30" : "hover:bg-primary/10"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          </ul>
        </nav>
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          {shopEnabled && <Link href="/cart" className="rounded-full border border-black/10 px-4 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary/5">سبد خرید</Link>}
          <Link href="/donate" className="rounded-full bg-primary px-5 py-3 text-sm text-white shadow-xl shadow-primary/50">شروع حمایت</Link>
        </div>
        <button type="button" aria-label={menuOpen ? "بستن منو" : "باز کردن منو"} aria-expanded={menuOpen} aria-controls="mobile-site-navigation" onClick={() => setMenuOpen((open) => !open)} className="flex size-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-primary transition-colors hover:bg-primary/5 xl:hidden">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? <><path d="m6 6 12 12M18 6 6 18" /></> : <><path d="M4 7h16M4 12h16M4 17h16" /></>}
          </svg>
        </button>
      </div>

      {menuOpen && <nav id="mobile-site-navigation" aria-label="ناوبری موبایل" className="absolute inset-x-4 top-full mt-2 rounded-2xl border border-black/5 bg-white p-3 xl:hidden">
        <ul className="grid gap-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return <li key={item.href}><Link href={item.href} onClick={() => setMenuOpen(false)} aria-current={isActive ? "page" : undefined} className={`block rounded-xl px-4 py-3 text-sm font-bold transition-colors ${isActive ? "bg-primary text-white" : "hover:bg-primary/5"}`}>{item.label}</Link></li>;
          })}
        </ul>
        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-black/10 pt-3">
          {shopEnabled && <Link href="/cart" className="rounded-xl border border-black/10 px-4 py-3 text-center text-sm font-bold text-primary">سبد خرید</Link>}
          <Link href="/donate" className="rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-white">شروع حمایت</Link>
        </div>
      </nav>}
    </header>
  );
}
