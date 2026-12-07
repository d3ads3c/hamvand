"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/\D/g, "");
}

function OtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryPhone = searchParams.get("phone") ?? "";
  const phone = /^09\d{9}$/.test(normalizeDigits(queryPhone)) ? normalizeDigits(queryPhone) : "";
  const queryNext = searchParams.get("next");
  const nextPath = queryNext?.startsWith("/") && !queryNext.startsWith("//") && !queryNext.includes("\\")
    ? queryNext
    : "/dashboard";
  const [code, setCode] = useState("");
  const [notice, setNotice] = useState("");
  const [seconds, setSeconds] = useState(60);
  const [submitting, setSubmitting] = useState(false);
  const codeInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    codeInput.current?.focus();
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((remaining) => remaining - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  async function resendCode() {
    if (seconds > 0 || !phone) return;
    setNotice("");
    try {
      const response = await fetch("/api/v1/auth/otp/request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const result = await response.json() as { error?: { message?: string } };
      if (!response.ok) throw new Error(result.error?.message || "ارسال دوباره کد انجام نشد.");
      setNotice("کد تایید دوباره ارسال شد.");
      setSeconds(60);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "ارسال دوباره کد انجام نشد.");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!phone) {
      setNotice("شماره همراه معتبر نیست. دوباره وارد شوید.");
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      setNotice("کد تایید باید ۶ رقم باشد.");
      return;
    }

    setSubmitting(true);
    setNotice("");
    try {
      const response = await fetch("/api/v1/auth/otp/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone, code }),
      });
      const result = await response.json() as { error?: { message?: string } };
      if (!response.ok) throw new Error(result.error?.message || "تایید شماره انجام نشد.");
      router.replace(nextPath);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "تایید شماره انجام نشد.");
    } finally {
      setSubmitting(false);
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
              <h1 className="mt-4 text-4xl font-black leading-tight xl:text-5xl">یک گام دیگر تا همراهی.</h1>
              <p className="mt-5 leading-8 text-white/80">شماره همراهتان را تایید کنید تا به حساب هموند وارد شوید.</p>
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
            <div className="mb-8 flex items-center gap-2" aria-label="مرحله ۲ از ۲">
              <span className="h-1.5 flex-1 rounded-full bg-primary" />
              <span className="h-1.5 flex-1 rounded-full bg-primary" />
            </div>
            <p className="text-sm font-bold text-primary">مرحله دوم ورود</p>
            <h2 className="mt-3 text-3xl font-black">کد تایید را وارد کنید</h2>
            <p className="mt-3 leading-7 text-black/60">
              {phone ? <>کد ۶ رقمی برای شماره <span dir="ltr" className="font-bold text-black">{phone}</span></> : "برای ادامه، دوباره شماره همراه خود را وارد کنید."}
            </p>
            <Link href={`/login?next=${encodeURIComponent(nextPath)}`} className="mt-3 w-fit text-sm font-bold text-primary underline underline-offset-4">{phone ? "ویرایش شماره همراه" : "بازگشت به ورود با شماره"}</Link>

            <form onSubmit={handleSubmit} className="mt-8">
              <label htmlFor="otp" className="text-sm font-bold">کد یک‌بارمصرف</label>
              <input ref={codeInput} id="otp" name="otp" type="text" inputMode="numeric" autoComplete="one-time-code" dir="ltr" maxLength={6} value={code} onChange={(event) => { setCode(normalizeDigits(event.target.value).slice(0, 6)); setNotice(""); }} placeholder="••••••" className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-4 text-center text-2xl tracking-[0.5em] outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
              <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                <span className="text-black/55">کدی دریافت نکردید؟</span>
                <button type="button" disabled={seconds > 0 || !phone} onClick={resendCode} className={`font-bold ${seconds > 0 || !phone ? "text-black/35" : "text-primary"}`}>ارسال دوباره {seconds > 0 ? `(${seconds} ثانیه)` : ""}</button>
              </div>
              <button disabled={submitting || !phone} type="submit" className="mt-6 w-full rounded-full bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-60">{submitting ? "در حال بررسی..." : "تایید و ورود"}</button>
            </form>

            {notice && <p aria-live="polite" role="status" className="mt-5 min-h-12 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">{notice}</p>}
          </div>
          <footer className="text-center text-xs text-black/45">کانون همیاری و نیکوکاری هموند</footer>
        </section>
      </div>
    </main>
  );
}

export default function OtpPage() {
  return (
    <Suspense fallback={<main className="grid min-h-dvh place-items-center bg-background text-sm text-black/60">در حال آماده‌سازی تایید شماره...</main>}>
      <OtpContent />
    </Suspense>
  );
}
