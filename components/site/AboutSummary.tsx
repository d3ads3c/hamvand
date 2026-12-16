import Link from "next/link";

export default function AboutSummary() {
  return (
    <section
      aria-labelledby="about-summary-heading"
      className="px-5 py-8 sm:px-10 lg:px-20"
    >
      <div className="flex flex-col gap-6 rounded-3xl bg-foreground p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-primary">داستان هموند</p>
          <h2
            id="about-summary-heading"
            className="mt-2 text-2xl font-black sm:text-3xl"
          >
            از یک همراهی دانشجویی تا ساختن فرصت‌های پایدار
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/80 sm:text-base">
            ریشه‌های هموند به دههٔ ۵۰ و همراهی دانشجویان دانشگاه علم و صنعت
            می‌رسد. امروز با مدرسه‌سازی، پشتیبانی از آموزش و توانمندسازی
            کسب‌وکارهای محلی، در کنار جوامع هدف می‌ایستیم؛ تا سال ۱۴۰۱ نیز
            ۱۷ مدرسهٔ دو تا شش‌کلاسه ساخته‌ایم.
          </p>
        </div>
        <Link
          href="/about#history"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-foreground transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          داستان و کارگروه‌های هموند
          <span aria-hidden="true">←</span>
        </Link>
      </div>
    </section>
  );
}
