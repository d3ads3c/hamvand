import Link from "next/link";

export default function CertificateView() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-5 pb-20">
      <section className="max-w-lg rounded-3xl bg-white p-8 text-center">
        <h1 className="text-2xl font-black">گواهی پیدا نشد</h1>
        <p className="mt-3 text-sm leading-7 text-black/60">گواهی معتبر و صادرشده‌ای با این شناسه برای حساب شما وجود ندارد.</p>
        <Link href="/dashboard/my-certificates" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">گواهی‌های من</Link>
      </section>
    </main>
  );
}
