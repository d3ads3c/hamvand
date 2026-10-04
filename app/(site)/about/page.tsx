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
      <section className="py-14">
        <h2 className="text-3xl font-black">ارزش‌هایی که راهنمای ما هستند</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => <article key={value.title} className="rounded-2xl bg-white p-7"><p className="text-sm font-bold text-primary">۰{index + 1}</p><h3 className="mt-3 text-xl font-bold">{value.title}</h3><p className="mt-3 leading-7 text-black/70">{value.description}</p></article>)}
        </div>
      </section>
      <div className="rounded-3xl bg-primary p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-10">
        <div><h2 className="text-2xl font-black">همراه این مسیر باشید</h2><p className="mt-2 text-white/80">برای آشنایی با برنامه‌ها و راه‌های مشارکت، قدم بعدی را انتخاب کنید.</p></div>
        <Link href="/donate" className="mt-6 inline-flex rounded-full bg-white px-7 py-3 font-bold text-primary sm:mt-0">شروع حمایت</Link>
      </div>
    </main>
  );
}