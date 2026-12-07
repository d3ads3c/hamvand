"use client";

import Link from "next/link";

export default function ShopOrderSuccess() {
  return (
    <main className="min-h-dvh px-5 pb-20 pt-8 sm:px-10 sm:pt-12 lg:px-20">
      <section className="mx-auto max-w-xl rounded-3xl border border-black/5 bg-white p-8 text-center">
        <h1 className="text-2xl font-black">رسید پرداخت تأییدشده‌ای پیدا نشد</h1>
        <p className="mt-3 text-sm leading-7 text-black/55">برای مشاهده رسید، فقط از پیوند بازگشتی پس از تأیید پرداخت استفاده کنید.</p>
        <Link href="/shop" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">بازگشت به فروشگاه</Link>
      </section>
    </main>
  );
}
