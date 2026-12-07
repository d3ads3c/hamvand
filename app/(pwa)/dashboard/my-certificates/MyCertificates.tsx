import Link from "next/link";

export default function MyCertificates() {
  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-5xl">
        <header className="rounded-3xl border border-black/5 bg-white p-5 sm:p-7">
          <p className="text-sm font-bold text-primary">دستاوردهای همراهی</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">گواهی‌های من</h1>
          <p className="mt-2 text-sm leading-6 text-black/55">گواهی‌های صادرشده برای حساب شما در این صفحه قرار می‌گیرند.</p>
        </header>
        <section className="mt-6 rounded-3xl border border-black/5 bg-white px-6 py-12 text-center">
          <h2 className="text-xl font-black">گواهی‌ای برای نمایش وجود ندارد</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-black/55">پس از صدور گواهی برای حساب شما، جزئیات آن در این بخش در دسترس خواهد بود.</p>
          <Link href="/dashboard" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">بازگشت به پنل</Link>
        </section>
      </div>
    </main>
  );
}
