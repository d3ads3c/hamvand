import { UserIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

export default function FloatingLoginButton() {
  return (
    <Link
      href="/login"
      aria-label="ورود به حساب کاربری"
      className="fixed bottom-4 right-4 z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:bottom-6 sm:right-6"
    >
      <HugeiconsIcon icon={UserIcon} size={19} strokeWidth={1.8} />
      <span>ورود به حساب</span>
    </Link>
  );
}
