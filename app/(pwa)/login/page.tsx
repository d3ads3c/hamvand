"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

function normalizePhone(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/\D/g, "");
}

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedPhone = normalizePhone(phone);
    if (!/^09\d{9}$/.test(normalizedPhone)) {
      setError("شماره همراه را با ۱۱ رقم و با ۰۹ وارد کنید.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/v1/auth/otp/request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone }),
      });
      const result = await response.json() as { error?: { message?: string } };
      if (!response.ok) throw new Error(result.error?.message || "ارسال کد تایید انجام نشد.");

      const next = new URLSearchParams(window.location.search).get("next");
      const safeNext = next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/dashboard";
      router.push(`/login/otp?phone=${encodeURIComponent(normalizedPhone)}&next=${encodeURIComponent(safeNext)}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "ارسال کد تایید انجام نشد.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-dvh bg-background px-4 py-5 sm:px-8 sm:py-8">
      <div className="mx-auto flex min-h-[calc(100dvh-2.5rem)] w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/5 sm:min-h-[calc(100dvh-4rem)] lg:grid lg:grid-cols-2">
        <section className="relative hidden min-h-full overflow-hidden bg-primary lg:block">
          <Image src="/img/hero-bg.png" alt="همراهی برای حمایت از جوامع" fill priority sizes="50vw" className="object-cover opacity-75 mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-primary/35 to-primary/10" />
          <div className="relative z-10 flex h-full min-h-170 flex-col justify-between p-10 text-white xl:p-14">
            <Link href="/" className="w-fit text-lg font-black">کانون هموند</Link>
            <div className="max-w-md">
              <p className="text-sm font-bold text-white/75">کانون همیاری و نیکوکاری</p>
              <h1 className="mt-4 text-4xl font-black leading-tight xl:text-5xl">همراهی، از یک قدم کوچک آغاز می‌شود.</h1>
              <p className="mt-5 leading-8 text-white/80">برای پیگیری همراهی‌ها و دسترسی به خدمات هموند، وارد حساب خود شوید.</p>
            </div>
            <p className="text-xs text-white/65">همراه خیرین برای ساختن فرصت‌های پایدار</p>
          </div>
        </section>

        <section className="flex flex-1 flex-col p-6 sm:p-10 lg:justify-center lg:px-12 xl:px-20">
          <header className="flex items-center justify-between">
            <Link href="/" aria-label="بازگشت به صفحه اصلی" className="text-lg font-black text-primary">هموند</Link>
            <Link href="/" className="text-sm text-black/60 hover:text-primary">بازگشت به سایت</Link>
          </header>

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12 lg:flex-none lg:py-16">
            <div className="mb-8 flex items-center gap-2" aria-label="مرحله ۱ از ۲">
              <span className="h-1.5 flex-1 rounded-full bg-primary" />
              <span className="h-1.5 flex-1 rounded-full bg-black/10" />
            </div>
            <p className="text-sm font-bold text-primary">ورود یا ثبت‌نام</p>
            <h2 className="mt-3 text-3xl font-black">شماره همراهتان را وارد کنید</h2>
            <p className="mt-3 leading-7 text-black/60">برای ادامه، شماره همراهی را وارد کنید که به آن دسترسی دارید.</p>
            <form onSubmit={handleSubmit} className="mt-8">
              <label htmlFor="phone" className="text-sm font-bold">شماره همراه</label>
              <div className="mt-2 flex overflow-hidden rounded-xl border border-black/15 bg-background focus-within:border-primary">
                <input id="phone" type="tel" name="phone" autoComplete="tel-national" inputMode="tel" dir="ltr" value={phone} onChange={(event) => { setPhone(event.target.value); setError(""); }} placeholder="۰۹۱۲۳۴۵۶۷۸۹" className="min-w-0 flex-1 bg-transparent px-4 py-4 text-left outline-none" />
                <span className="flex items-center border-l border-black/10 px-4 text-sm text-black/55" dir="ltr">+۹۸</span>
              </div>
              {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
              <button disabled={isSubmitting} type="submit" className="mt-6 w-full rounded-full bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-60">{isSubmitting ? "در حال ارسال..." : "ادامه"}</button>
            </form>
            <p className="mt-6 text-center text-xs leading-6 text-black/45">با ادامه، <Link href="/" className="font-bold text-primary">قوانین و حریم خصوصی هموند</Link> را می‌پذیرید.</p>
          </div>
          <footer className="text-center text-xs text-black/45">کانون همیاری و نیکوکاری هموند</footer>
        </section>
      </div>
    </main>
  );
}
