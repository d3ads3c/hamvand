import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight01Icon,
  Call02Icon,
  Globe02Icon,
  InstagramIcon,
  TelegramIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export const metadata: Metadata = {
  title: "اطلاعات و راه‌های ارتباطی هموند",
  description:
    "با کانون همیاری و نیکوکاری هموند آشنا شوید و راه‌های ارتباط با ما را ببینید.",
  alternates: { canonical: "/qr" },
};

const contactItems = [
  {
    label: "اینستاگرام",
    value: "@k_hamvand",
    href: "https://instagram.com/k_hamvand",
    icon: InstagramIcon,
    tone: "border-rose-100 bg-linear-to-br from-white to-rose-50/80 hover:border-rose-200",
    iconTone: "bg-linear-to-tr from-fuchsia-600 via-pink-500 to-amber-400 text-white",
    external: true,
  },
  {
    label: "تلگرام",
    value: "@k_hamvand",
    href: "https://t.me/k_hamvand",
    icon: TelegramIcon,
    tone: "border-sky-100 bg-linear-to-br from-white to-sky-50/80 hover:border-sky-200",
    iconTone: "bg-sky-500 text-white",
    external: true,
  },
  {
    label: "تماس تلفنی",
    value: "۰۹۱۲۵۰۹۱۲۰۱",
    href: "tel:+989125091201",
    icon: Call02Icon,
    tone: "border-emerald-100 bg-linear-to-br from-white to-emerald-50/80 hover:border-emerald-200",
    iconTone: "bg-emerald-600 text-white",
    external: false,
  },
  {
    label: "وب‌سایت هموند",
    value: "مشاهده وب‌سایت رسمی",
    href: "/",
    icon: Globe02Icon,
    tone: "border-primary/15 bg-linear-to-br from-white to-primary/10 hover:border-primary/35",
    iconTone: "bg-primary text-white",
    external: false,
  },
];

export default function QrPage() {
  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-foreground px-4 py-8 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-20 size-96 rounded-full bg-primary/15 blur-3xl"
      />

      <article className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-black/25">
        <div className="relative h-52 overflow-hidden bg-primary/20">
          <Image
            src="/img/handshake.webp"
            alt="همراهی و همدلی"
            fill
            priority
            sizes="(max-width: 448px) 100vw, 448px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-foreground/60 via-transparent to-black/10" />
          <span className="absolute bottom-4 right-5 rounded-full border border-white/30 bg-foreground/35 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
            همراهی از سال ۱۳۹۸
          </span>
          <div className="absolute -bottom-10 left-6 size-24 rounded-2xl border-4 border-white bg-white p-2 shadow-lg">
            <Image
              src="/img/hamvand-logo.png"
              alt="نشان کانون هموند"
              fill
              sizes="96px"
              className="rounded-xl object-contain p-1"
            />
          </div>
        </div>

        <div className="px-6 pb-7 pt-5 sm:px-7">
          <div className="pl-24">
            <h1 className="text-2xl font-black text-foreground">کانون هموند</h1>
            <p className="mt-1 text-sm leading-6 text-black/55">
              کانون همیاری و نیکوکاری
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link
              href="tel:+989125091201"
              className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <HugeiconsIcon icon={Call02Icon} size={19} className="ml-2" />
              تماس تلفنی
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-black/15 bg-white px-4 text-sm font-bold text-foreground transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <HugeiconsIcon icon={Globe02Icon} size={19} className="ml-2" />
              وب‌سایت هموند
            </Link>
          </div>

          <section aria-labelledby="qr-about-title" className="mt-7">
            <h2 id="qr-about-title" className="text-lg font-black text-foreground">
              درباره هموند
            </h2>
            <p className="mt-2 text-sm leading-7 text-black/65">
              در کنار خیرین و جوامع محلی برای گسترش فرصت‌های آموزشی، سلامت و
              رفاه، و توانمندسازی پایدار تلاش می‌کنیم. همیاری مسئولانه و شنیدن
              نیازهای محلی، آغازگر تغییرهای ماندگار است.
            </p>
          </section>

          <section aria-labelledby="qr-contact-title" className="mt-6">
            <h2 id="qr-contact-title" className="text-lg font-black text-foreground">
              راه‌های ارتباطی
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {contactItems.map((item) => {
                const content = (
                  <>
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={17}
                      className="absolute left-3 top-3 text-black/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span
                      className={`flex size-11 items-center justify-center rounded-2xl shadow-sm ${item.iconTone}`}
                    >
                      <HugeiconsIcon icon={item.icon} size={22} strokeWidth={1.8} />
                    </span>
                    <span className="mt-4 block text-sm font-black text-foreground">
                      {item.label}
                    </span>
                    <span
                      dir={item.label === "تماس تلفنی" || item.external ? "ltr" : undefined}
                      className={`mt-1 block truncate text-xs ${item.external || item.label === "تماس تلفنی" ? "text-left text-black/55" : "text-black/55"}`}
                    >
                      {item.value}
                    </span>
                  </>
                );
                const className = `group relative flex min-h-36 flex-col items-start rounded-2xl border p-4 text-right transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${item.tone}`;

                return (
                  <li key={item.label}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={className}
                        aria-label={`${item.label} ${item.value}`}
                      >
                        {content}
                      </a>
                    ) : item.href.startsWith("tel:") ? (
                      <a
                        href={item.href}
                        className={className}
                        aria-label={`تماس با شماره ${item.value}`}
                      >
                        {content}
                      </a>
                    ) : (
                      <Link href={item.href} className={className}>
                        {content}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
