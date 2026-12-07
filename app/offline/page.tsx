import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-5 text-center">
      <section className="max-w-md rounded-3xl bg-white p-8">
        <h1 className="text-2xl font-black">اتصال اینترنت در دسترس نیست</h1>
        <p className="mt-3 leading-7 text-black/60">برای دریافت اطلاعات به‌روز دوباره به اینترنت وصل شوید و تلاش کنید.</p>
        <Link href="/dashboard" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-primary px-6 py-3 font-bold text-white">تلاش دوباره</Link>
      </section>
    </main>
  );
}
