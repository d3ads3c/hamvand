import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import { getPublishedPrograms } from "@/lib/server/site-data";

export const metadata: Metadata = {
  title: "برنامه‌های حمایتی",
  description: "با برنامه‌های کانون همیاری و نیکوکاری هموند در زمینه آموزش، سلامت و توانمندسازی خانواده‌ها آشنا شوید و در مسیر حمایت همراه شوید.",
  alternates: { canonical: "/programs" },
  openGraph: { title: "برنامه‌های حمایتی کانون هموند", description: "آموزش، سلامت و توانمندسازی؛ برنامه‌های حمایتی هموند برای ساختن آینده‌ای پایدارتر." },
};

export const dynamic = "force-dynamic";

export default async function ProgramsPage() {
  const programs = await getPublishedPrograms();

  return (
    <main className="px-5 py-12 sm:px-10 lg:px-20">
      <PageIntro eyebrow="برنامه‌های هموند" title="حمایت هدفمند، برای فرصت‌های پایدار" description="برنامه‌های هموند بر آموزش، سلامت و تقویت توان جوامع محلی تمرکز دارند. هر برنامه با توجه به نیازهای واقعی و امکان مشارکت خیرین شکل می‌گیرد." />
      {programs.length === 0 ? (
        <p className="mt-12 rounded-2xl bg-white p-6 text-sm text-black/60">
          در حال حاضر برنامه‌ای برای نمایش منتشر نشده است.
        </p>
      ) : <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {programs.map((program) => (
          <article key={program.slug} className="overflow-hidden rounded-3xl bg-white">
            <div className="relative h-64">
              <Image src={program.image} alt={program.imageAlt} fill unoptimized sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
            </div>
            <div className="p-7">
              <p className="text-sm font-bold text-primary">{program.category}</p>
              <h2 className="mt-3 text-2xl font-bold">{program.title}</h2>
              <p className="mt-4 leading-7 text-black/70">{program.summary}</p>
              <Link href="/donate" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-white shadow-lg shadow-primary/20">مشارکت در برنامه</Link>
            </div>
          </article>
        ))}
      </div>}
    </main>
  );
}