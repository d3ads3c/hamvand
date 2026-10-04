"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const subscriptionStorageKey = "hamvand-demo-subscription-active";

export default function SubscriptionAction() {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setIsActive(window.localStorage.getItem(subscriptionStorageKey) === "true");
  }, []);

  function activateDemoSubscription() {
    setIsActive(true);
    try {
      window.localStorage.setItem(subscriptionStorageKey, "true");
    } catch {
      // Keep the demo active for this session if browser storage is unavailable.
    }
  }

  return (
    <div className="mt-7">
      {isActive ? (
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div role="status">
            <p className="font-black text-primary">اشتراک شما فعال است</p>
            <p className="mt-1 text-xs text-black/55">وارد باشگاه همراهان شوید و در تصمیم‌های جمعی نقش داشته باشید.</p>
          </div>
          <Link href="/dashboard/community" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90 sm:w-auto">ورود به باشگاه همراهان</Link>
        </div>
      ) : (
        <button
          type="button"
          onClick={activateDemoSubscription}
          className="touch-manipulation min-h-14 w-full rounded-full bg-primary px-6 py-4 font-black text-white transition-colors hover:bg-primary/90"
        >
          فعال‌سازی آزمایشی اشتراک
        </button>
      )}
    </div>
  );
}