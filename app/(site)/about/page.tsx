import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";

export const metadata: Metadata = {
  title: "درباره کانون هموند",
  description: "با داستان شکل‌گیری، ماموریت و ارزش‌های کانون همیاری و نیکوکاری هموند و رویکرد این مجموعه برای حمایت مسئولانه از جوامع آشنا شوید.",
  alternates: { canonical: "/about" },
  openGraph: { title: "درباره کانون همیاری و نیکوکاری هموند", description: "هموند؛ همراه خیرین برای حمایت مسئولانه و پایدار از جوامع کم‌برخوردار." },
};

const values = [
  { title: "کرامت انسانی", description: "هر اقدام حمایتی باید با احترام به انتخاب‌ها، نیازها و شأن افراد و خانواده‌ها انجام شود." },
  { title: "همراهی محلی", description: "شنیدن صدای جامعه و مشارکت افراد محلی، بخشی از شکل‌گیری راه‌حل‌های ماندگار است." },
  { title: "پاسخ‌گویی", description: "اعتماد با توضیح روشن درباره هدف حمایت و مسئولیت‌پذیری در برابر همراهان ساخته می‌شود." },
  { title: "شفافیت", description: "اطلاعات برنامه‌ها و نحوه همراهی باید روشن و قابل فهم باشد." },
  { title: "پایداری", description: "در کنار پاسخ به نیازهای ضروری، به راه‌حل‌هایی توجه می‌کنیم که فرصت و توان محلی را تقویت کنند." },
];

const focusAreas = [
  { title: "آموزش", description: "پشتیبانی از فرصت یادگیری، ابزارهای آموزشی و ادامه تحصیل کودکان و نوجوانان." },
  { title: "سلامت و رفاه", description: "همراهی با خانواده‌ها برای دسترسی بهتر به نیازهای ضروری و مراقبت‌های پایه." },
  { title: "توانمندسازی و محیط زیست", description: "تقویت مشارکت محلی و راهکارهایی مانند کاشت و مراقبت از نهال‌های سازگار با اقلیم." },
];

const approach = [
  { title: "شنیدن نیاز", description: "شناخت مسئله و گفت‌وگو با افراد و همراهان محلی پیش از طراحی حمایت." },
  { title: "برنامه‌ریزی", description: "تعریف اقدام متناسب با نیاز، منابع در دسترس و شرایط جامعه." },
  { title: "همراهی و اجرا", description: "پیش‌بردن برنامه با مشارکت خیرین و توجه به کرامت افراد." },
  { title: "گزارش و یادگیری", description: "ثبت تجربه‌ها و انتشار اطلاعات تأییدشده برای بهبود مسیرهای بعدی." },
];

const history = [
  { year: "۱۳۹۸", title: "آغاز فعالیت هموند", description: "کانون همیاری و نیکوکاری هموند با همراهی گروهی از دوستان و همکاران متعهد شکل گرفت." },
  { year: "امروز", title: "همراهی در مسیرهای حمایتی", description: "فعالیت‌های هموند بر آموزش، سلامت و رفاه، توانمندسازی و همراهی با جوامع محلی تمرکز دارد." },
];

export default function AboutPage() {
  const organizationSchema = { "@context": "https://schema.org", "@type": "NGO", name: "کانون همیاری و نیکوکاری هموند", description: "کانون همیاری و نیکوکاری هموند برای حمایت مسئولانه و پایدار از جوامع کم‌برخوردار فعالیت می‌کند." };

  return (
    <main className="px-5 py-12 sm:px-10 lg:px-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <PageIntro eyebrow="داستان هموند" title="همراهی برای ساختن فردایی روشن‌تر" description="کانون همیاری و نیکوکاری هموند در سال 1۳۹۸ با همراهی گروهی از دوستان و همکاران متعهد شکل گرفت؛ با این باور که همیاری جمعی می‌تواند فرصت و امید را به جوامع بیشتری برساند." />
      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="relative min-h-80 overflow-hidden rounded-3xl">
          <Image src="/img/charity-hand.png" alt="دست‌هایی برای همیاری و حمایت اجتماعی" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center rounded-3xl bg-white p-8 sm:p-10">
          <h2 className="text-2xl font-black">ماموریت ما</h2>
          <p className="mt-4 leading-8 text-black/70">ما در کنار خیرین و جوامع محلی برای پشتیبانی از نیازهای ضروری، گسترش فرصت‌های آموزشی و تقویت راهکارهای پایدار تلاش می‌کنیم. هدف، همراهی مسئولانه و متناسب با نیاز واقعی هر منطقه است.</p>
          <h2 className="mt-8 text-2xl font-black">چشم‌انداز ما</h2>
          <p className="mt-4 leading-8 text-black/70">آینده‌ای که در آن کودکان فرصت یادگیری داشته باشند، خانواده‌ها به نیازهای اساسی دسترسی پیدا کنند و جوامع بتوانند با امید و توان بیشتر مسیر خود را بسازند.</p>
        </div>
      </section>
      <section aria-labelledby="organization-profile-heading" className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-primary">اطلاعات کانون</p>
            <h2 id="organization-profile-heading" className="mt-2 text-2xl font-black sm:text-3xl">هموند در یک نگاه</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-black/55">کانون هموند در کنار خیرین و جوامع محلی برای گسترش فرصت‌ها و پشتیبانی مسئولانه فعالیت می‌کند.</p>
        </div>
        <dl className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white p-5"><dt className="text-xs font-bold text-black/45">نام مجموعه</dt><dd className="mt-2 font-bold leading-7">کانون همیاری و نیکوکاری هموند</dd></div>
          <div className="bg-white p-5"><dt className="text-xs font-bold text-black/45">آغاز فعالیت</dt><dd className="mt-2 font-bold">۱۳۹۸ خورشیدی</dd></div>
          <div className="bg-white p-5"><dt className="text-xs font-bold text-black/45">حوزه‌های تمرکز</dt><dd className="mt-2 font-bold leading-7">آموزش، سلامت، رفاه و توانمندسازی</dd></div>
          <div className="bg-white p-5"><dt className="text-xs font-bold text-black/45">رویکرد</dt><dd className="mt-2 font-bold leading-7">همراهی مسئولانه با خیرین و جوامع محلی</dd></div>
        </dl>
      </section>

      <section aria-labelledby="focus-areas-heading" className="mt-14">
        <p className="text-sm font-bold text-primary">زمینه‌های فعالیت</p>
        <h2 id="focus-areas-heading" className="mt-2 text-2xl font-black sm:text-3xl">همراهی در چند مسیر</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {focusAreas.map((area) => (
            <article key={area.title} className="rounded-2xl bg-white p-6 sm:p-7">
              <h3 className="text-xl font-bold">{area.title}</h3>
              <p className="mt-3 text-sm leading-7 text-black/65">{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="mt-14">
        <p className="text-sm font-bold text-primary">از نیاز تا همراهی</p>
        <h2 id="approach-heading" className="mt-2 text-2xl font-black sm:text-3xl">چطور پیش می‌رویم</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((step, index) => (
            <li key={step.title} className="border-r-2 border-primary/25 bg-white p-5 sm:p-6">
              <span className="text-sm font-black text-primary">گام {new Intl.NumberFormat("fa-IR").format(index + 1)}</span>
              <h3 className="mt-3 font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-black/65">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="values-heading" className="mt-14">
        <h2 id="values-heading" className="text-2xl font-black sm:text-3xl">ارزش‌هایی که راهنمای ما هستند</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => <article key={value.title} className="rounded-2xl bg-white p-6"><p className="text-sm font-bold text-primary">{new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(index + 1)}</p><h3 className="mt-3 text-xl font-bold">{value.title}</h3><p className="mt-3 text-sm leading-7 text-black/70">{value.description}</p></article>)}
        </div>
      </section>

      <section aria-labelledby="history-heading" className="mt-14">
        <p className="text-sm font-bold text-primary">مسیر هموند</p>
        <h2 id="history-heading" className="mt-2 text-2xl font-black sm:text-3xl">خط زمانی تاریخچه</h2>
        <ol className="mt-7 space-y-6 border-r-2 border-primary/20 pr-6">
          {history.map((item) => (
            <li key={item.year} className="relative">
              <span className="absolute -right-7.75 top-1 flex size-4 items-center justify-center rounded-full border-4 border-background bg-primary" />
              <div className="rounded-2xl bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <time className="font-black text-primary">{item.year}</time>
                </div>
                <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-black/65">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 rounded-3xl bg-primary p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-10">
        <div><h2 className="text-2xl font-black">همراه این مسیر باشید</h2><p className="mt-2 text-white/80">با برنامه‌های حمایتی آشنا شوید یا درباره راه‌های همکاری با ما گفت‌وگو کنید.</p></div>
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-0">
          <Link href="/programs" className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-primary">دیدن برنامه‌ها</Link>
          <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-bold text-white">تماس با هموند</Link>
        </div>
      </section>
    </main>
  );
}