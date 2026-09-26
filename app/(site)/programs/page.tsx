import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";

export const metadata: Metadata = {
  title: "برنامه‌های حمایتی",
  description: "با برنامه‌های کانون همیاری و نیکوکاری هموند در زمینه آموزش، سلامت و توانمندسازی خانواده‌ها آشنا شوید و در مسیر حمایت همراه شوید.",
  alternates: { canonical: "/programs" },
  openGraph: { title: "برنامه‌های حمایتی کانون هموند", description: "آموزش، سلامت و توانمندسازی؛ برنامه‌های حمایتی هموند برای ساختن آینده‌ای پایدارتر." },
};

const programs = [
  { title: "پشتیبانی از آموزش", description: "دسترسی به آموزش باکیفیت، ابزار یادگیری و فرصت ادامه تحصیل می‌تواند مسیر آینده کودکان و نوجوانان را تغییر دهد. هموند از برنامه‌های آموزشی متناسب با نیاز جوامع محلی پشتیبانی می‌کند.", image: "/img/donate-school.jpg", alt: "فضای آموزشی برای پشتیبانی از تحصیل دانش‌آموزان", label: "آموزش" },
  { title: "سلامت و نیازهای ضروری", description: "حمایت از دسترسی خانواده‌ها به نیازهای اساسی و مراقبت‌های ضروری، با حفظ کرامت و توجه به شرایط هر جامعه محلی دنبال می‌شود.", image: "/img/helping-hand.webp", alt: "همیاری برای پشتیبانی از خانواده‌ها", label: "سلامت و رفاه" },
  { title: "معیشت پایدار و محیط زیست", description: "راهکارهای پایدار، از جمله کاشت نهال‌های میوه، می‌توانند به تقویت معیشت و تاب‌آوری جوامع کمک کنند. این برنامه با همراهی خیرین و مشارکت محلی پیش می‌رود.", image: "/img/donate-tree.jpeg", alt: "نهال میوه برای پشتیبانی پایدار از خانواده‌ها", label: "توانمندسازی" },
];

export default function ProgramsPage() {
  return (
    <main className="px-5 py-12 sm:px-10 lg:px-20">
      <PageIntro eyebrow="برنامه‌های هموند" title="حمایت هدفمند، برای فرصت‌های پایدار" description="برنامه‌های هموند بر آموزش، سلامت و تقویت توان جوامع محلی تمرکز دارند. هر برنامه با توجه به نیازهای واقعی و امکان مشارکت خیرین شکل می‌گیرد." />
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {programs.map((program) => (
          <article key={program.title} className="overflow-hidden rounded-3xl bg-white">
            <div className="relative h-64">
              <Image src={program.image} alt={program.alt} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
            </div>
            <div className="p-7">
              <p className="text-sm font-bold text-primary">{program.label}</p>
              <h2 className="mt-3 text-2xl font-bold">{program.title}</h2>
              <p className="mt-4 leading-7 text-black/70">{program.description}</p>
              <Link href="/donate" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-white shadow-lg shadow-primary/20">مشارکت در برنامه</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}