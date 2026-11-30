"use client";

import { useState } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!process.env.NEXT_PUBLIC_CONTACT_EMAIL) {
      setMessage("ارسال فرم هنوز فعال نیست؛ ایمیل رسمی کانون باید در تنظیمات وب‌سایت ثبت شود.");
      return;
    }
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`پیام از وب‌سایت هموند: ${formData.get("name")}`);
    const body = encodeURIComponent(`نام: ${formData.get("name")}\nایمیل: ${formData.get("email")}\n\n${formData.get("message")}`);
    window.location.href = `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setMessage("برنامه ایمیل شما برای ارسال پیام باز می‌شود.");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-black">پیام برای هموند</h2>
      <p className="mt-2 text-sm leading-6 text-black/60">برای پرسش درباره برنامه‌ها، کمپین‌ها یا همکاری با ما در ارتباط باشید.</p>
      <label htmlFor="name" className="mt-6 block text-sm font-bold">نام</label>
      <input id="name" name="name" required autoComplete="name" className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus:border-primary" />
      <label htmlFor="email" className="mt-4 block text-sm font-bold">ایمیل</label>
      <input id="email" name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus:border-primary" />
      <label htmlFor="message" className="mt-4 block text-sm font-bold">متن پیام</label>
      <textarea id="message" name="message" required rows={5} className="mt-2 w-full resize-y rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus:border-primary" />
      <button type="submit" className="mt-5 rounded-full bg-primary px-7 py-3 font-bold text-white">آماده‌سازی پیام</button>
      <p aria-live="polite" className="mt-4 min-h-6 text-sm leading-6 text-primary">{message}</p>
    </form>
  );
}