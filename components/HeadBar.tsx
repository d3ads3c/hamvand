"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HeadBar() {
  const pathname = usePathname();
  const navigation = [
    { href: "/", label: "خانه" },
    { href: "/programs", label: "برنامه‌ها" },
    { href: "/campaigns", label: "کمپین‌ها" },
    { href: "/about", label: "درباره ما" },
    { href: "/contact", label: "تماس با ما" },
  ];

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10 lg:px-20">
      <Link href="/" className="shrink-0">
        <p className="font-bold">کانون هموند</p>
        <p className="text-xs font-light text-gray-500">کانون همیاری و نیکوکاری</p>
      </Link>
      <nav aria-label="ناوبری اصلی" className="order-3 w-full max-w-full overflow-x-auto md:order-0 md:w-auto">
        <ul className="flex w-max items-center justify-center gap-1 rounded-full bg-white p-1 text-sm">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-full px-4 py-3 duration-200 sm:px-5 ${isActive ? "bg-primary text-white shadow-xl shadow-primary/30" : "hover:bg-primary/10"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="shrink-0">
        <Link
          href={"/donate"}
          className="bg-primary text-white rounded-full text-sm py-3 px-5 shadow-xl shadow-primary/50"
        >
          شروع حمایت
        </Link>
      </div>
    </header>
  );
}
