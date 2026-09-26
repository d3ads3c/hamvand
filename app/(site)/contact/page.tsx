import type { Metadata } from "next";
import ContactForm from "@/components/site/ContactForm";
import PageIntro from "@/components/site/PageIntro";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "برای پرسش درباره برنامه‌های حمایتی، کمپین‌های نیکوکاری یا راه‌های همکاری با کانون همیاری و نیکوکاری هموند پیام بفرستید.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "ارتباط با کانون هموند", description: "برای پرسش و همکاری با کانون همیاری و نیکوکاری هموند پیام بفرستید." },
};

export default function ContactPage() {
  return (
    <main className="px-5 py-12 sm:px-10 lg:px-20">
      <PageIntro eyebrow="در کنار شما هستیم" title="با کانون هموند در ارتباط باشید" description="برای دریافت اطلاعات بیشتر درباره برنامه‌های هموند، پرسش درباره یک کمپین یا پیشنهاد همکاری، پیام خود را برای ما آماده کنید." />
      <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
        <ContactForm />
        <aside className="rounded-3xl bg-primary p-8 text-white sm:p-10">
          <p className="text-sm font-bold text-white/70">کانون همیاری و نیکوکاری</p>
          <h2 className="mt-3 text-3xl font-black">هموند</h2>
          <p className="mt-5 leading-8 text-white/85">پرسش شما می‌تواند درباره حمایت از آموزش، کمپین کاشت نهال، نیازهای جوامع محلی یا شیوه‌های مشارکت باشد. موضوع پیام را در فرم بنویسید تا مسیر پیگیری روشن باشد.</p>
          <div className="mt-8 border-t border-white/20 pt-6"><p className="font-bold">ارتباط ایمیلی</p><p className="mt-2 text-sm leading-7 text-white/75">برای فعال شدن ارسال از این فرم، ایمیل رسمی کانون را در متغیر محیطی <span dir="ltr">NEXT_PUBLIC_CONTACT_EMAIL</span> تنظیم کنید.</p></div>
        </aside>
      </div>
    </main>
  );
}