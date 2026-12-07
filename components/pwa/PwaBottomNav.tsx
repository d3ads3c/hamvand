"use client";

import { Home01Icon, NewsIcon, TreeIcon, UserGroupIcon, UserIcon, Wallet01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const destinations = [
  { href: "/dashboard", label: "خانه", icon: Home01Icon },
  { href: "/dashboard/campaigns", label: "کمپین‌ها", icon: TreeIcon },
  { href: "/dashboard/community", label: "باشگاه", icon: UserGroupIcon },
  { href: "/dashboard/donate", label: "حمایت", icon: Wallet01Icon },
  { href: "/dashboard/blogs", label: "مجله", icon: NewsIcon },
  { href: "/dashboard/profile", label: "پروفایل", icon: UserIcon },
];

export default function PwaBottomNav() {
  const pathname = usePathname();

  if (!pathname.startsWith("/dashboard") || pathname.startsWith("/dashboard/community/certificates/")) return null;

  return (
    <nav aria-label="ناوبری اپلیکیشن" className="fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex w-full max-w-md items-center gap-1 rounded-full border border-white/70 bg-white/95 p-2 shadow-[0_12px_44px_rgba(21,53,34,0.18)] backdrop-blur-xl">
        {destinations.map((destination) => {
          const active = destination.href === "/dashboard"
            ? pathname === destination.href
            : pathname === destination.href || pathname.startsWith(`${destination.href}/`);
          return (
            <Link
              key={destination.href}
              href={destination.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full px-2 py-2 text-[11px] transition sm:px-4 sm:text-xs ${active ? "bg-primary text-white shadow-md shadow-primary/25" : "text-black/55 hover:bg-primary/10 hover:text-primary"}`}
            >
              <HugeiconsIcon icon={destination.icon} size={21} strokeWidth={1.8} />
              <span className="whitespace-nowrap font-bold">{destination.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}