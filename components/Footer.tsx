import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-5 py-8 sm:px-10 sm:py-10 lg:px-20">
      <div className="grid gap-8 rounded-3xl bg-primary p-5 text-white sm:gap-10 sm:p-8 md:grid-cols-2 lg:p-10 xl:grid-cols-3">
        <div>
          <div className="mb-5">
            <p className="font-bold">کانون هموند</p>
            <p className="text-xs font-light text-white">
              کانون همیاری و نیکوکاری
            </p>
          </div>
          <p className="text-sm leading-7 text-white/80">
            در سال 1۳۹۸ خورشیدی با الهام از احادیث نبوی و ارزش‌های دینی و
            انسانی، توسط تعدادی از دوستان و همکاران متعهد در شهر هموند تاسیس شد.
            هدف ما از همان روز اول، آغاز یک جنبش همیاری و نیکوکاری در میان مردم
            بود؛ جایی که هر فرد با درخشش کوچک خود، بزرگ‌ترین تأثیر را بر زندگی
            دیگران بگذارد.
          </p>
        </div>
        <nav aria-label="پیوندهای سایت">
          <h2 className="font-bold">دسترسی سریع</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li><Link className="hover:text-white" href="/programs">برنامه‌های حمایتی</Link></li>
            <li><Link className="hover:text-white" href="/campaigns">کمپین‌های نیکوکاری</Link></li>
            <li><Link className="hover:text-white" href="/poyesh">پویش‌های همیشگی</Link></li>
            <li><Link className="hover:text-white" href="/shop">فروشگاه همراهی</Link></li>
            <li><Link className="hover:text-white" href="/archive">آرشیو تصاویر</Link></li>
            <li><Link className="hover:text-white" href="/about">درباره هموند</Link></li>
            <li><Link className="hover:text-white" href="/contact">تماس با ما</Link></li>
          </ul>
        </nav>
        <div className="flex flex-col items-start">
          <h2 className="font-bold">همراه هموند باشید</h2>
          <p className="mt-3 text-sm leading-7 text-white/80">با حمایت از یک برنامه، در ساختن فرصت‌های پایدار برای جوامع همراه شوید.</p>
          <Link href="/donate" className="mt-5 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary">شروع حمایت</Link>
        </div>
        <p className="border-t border-white/20 pt-5 text-xs text-white/70 md:col-span-2 xl:col-span-3">© کانون همیاری و نیکوکاری هموند</p>
      </div>
    </footer>
  );
}
