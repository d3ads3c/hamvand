import Link from "next/link";

const footerLinks = [
  { href: "/", label: "خانه" },
  { href: "/programs", label: "برنامه‌ها" },
  { href: "/campaigns", label: "کمپین‌ها" },
  { href: "/poyesh", label: "پویش‌های همیشگی" },
  { href: "/archive", label: "آرشیو تصاویر" },
  { href: "/about", label: "درباره هموند" },
];

export default function Footer({ shopEnabled }: { shopEnabled: boolean }) {
  const currentYear = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
  }).format(new Date());
  const visibleFooterLinks = [
    ...footerLinks.slice(0, 4),
    ...(shopEnabled ? [
      { href: "/shop", label: "فروشگاه همراهی" },
      { href: "/cart", label: "سبد خرید" },
    ] : []),
    ...footerLinks.slice(4),
  ];

  return (
    <footer className="px-5 pb-6 pt-10 sm:px-10 sm:pb-8 lg:px-20">
      <div className="overflow-hidden rounded-3xl bg-foreground text-white shadow-xl">
        <section
          aria-labelledby="footer-support-title"
          className="flex flex-col gap-5 border-b border-white/10 px-6 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-primary">همراه هموند باشید</p>
            <h2
              id="footer-support-title"
              className="mt-2 text-xl font-black sm:text-2xl"
            >
              با هم، فرصت‌های پایدارتری می‌سازیم
            </h2>
            <p className="mt-2 text-sm leading-7 text-white/65">
              از آموزش و رفاه تا توانمندسازی جوامع محلی، هر همراهی می‌تواند
              آغازگر یک تغییر ماندگار باشد.
            </p>
          </div>
          <Link
            href="/donate"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-foreground transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            شروع حمایت
            <span aria-hidden="true">←</span>
          </Link>
        </section>

        <div className="grid gap-10 px-6 py-8 sm:px-8 sm:py-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-10">
          <div>
            <Link
              href="/"
              className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span className="text-xl font-black">کانون هموند</span>
              <span className="mt-1 block text-xs text-white/55">
                کانون همیاری و نیکوکاری
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
              از سال ۱۳۷۱، در کنار خیرین و جوامع محلی برای گسترش فرصت‌های
              آموزشی، سلامت و رفاه، و توانمندسازی پایدار تلاش می‌کنیم.
            </p>
          </div>

          <nav aria-label="پیوندهای سایت">
            <h2 className="text-sm font-bold">دسترسی سریع</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {visibleFooterLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    className="text-sm text-white/65 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className="text-sm font-bold">
              ارتباط با هموند
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/65">
              برای پرسش درباره برنامه‌ها، کمپین‌ها یا راه‌های همکاری، از صفحه
              تماس با ما پیام بفرستید.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              تماس با ما
              <span className="mr-2" aria-hidden="true">
                ←
              </span>
            </Link>
          </section>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 px-6 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© {currentYear} کانون همیاری و نیکوکاری هموند</p>
          <p>همراهی مسئولانه، برای آینده‌ای روشن‌تر</p>
        </div>
      </div>
    </footer>
  );
}
