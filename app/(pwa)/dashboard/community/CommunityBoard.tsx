import Link from "next/link";

export default function CommunityBoard() {
  return (
    <main className="min-h-dvh bg-background px-5 pb-32 pt-10 sm:px-8">
      <section className="mx-auto max-w-xl rounded-3xl border border-black/5 bg-white p-8 text-center">
        <p className="text-sm font-bold text-primary">باشگاه همراهان</p>
        <h1 className="mt-3 text-2xl font-black">فعالیت‌های جامعه</h1>
        <p className="mt-3 text-sm leading-7 text-black/60">مأموریت‌ها و پیشنهادهای تأییدشده پس از ثبت در سامانه در این صفحه نمایش داده می‌شوند.</p>
        <Link href="/dashboard/subscription" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">اطلاعات عضویت</Link>
      </section>
    </main>
  );
}
