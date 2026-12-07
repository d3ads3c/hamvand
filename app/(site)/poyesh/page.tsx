import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import { getPublishedPoyeshes } from "@/lib/server/site-data";

export const metadata: Metadata = {
  title: "پویش‌های هموند",
  description: "پویش‌های همیشگی هموند برای مدرسه‌سازی، آموزش و پشتیبانی و همراهی با محیط زیست را ببینید.",
  alternates: { canonical: "/poyesh" },
  openGraph: {
    title: "پویش‌های همیشگی هموند",
    description: "همراهی پیوسته در مسیر مدرسه‌سازی، پشتیبانی آموزشی و حفاظت از محیط زیست.",
  },
};

export const dynamic = "force-dynamic";

export default async function PoyeshPage() {
  const poyeshes = await getPublishedPoyeshes();
  return (
    <main className="px-5 py-12 sm:px-10 lg:px-20">
      <PageIntro
        eyebrow="همراهی بدون زمان پایان"
        title="پویش‌های همیشگی هموند"
        description="پویش‌ها مسیرهای پیوسته همیاری هستند؛ برخلاف کمپین‌ها به زمان پایان یا هدف مالی مشخص محدود نمی‌شوند. هر زمان می‌توانید در یکی از آن‌ها همراه شوید."
      />

      <section aria-label="فهرست پویش‌ها" className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {poyeshes.map((poyesh) => (
          <article key={poyesh.slug} className="overflow-hidden rounded-3xl bg-white">
            <div className="relative aspect-[4/3]">
              <Image src={poyesh.image} alt={poyesh.alt} fill unoptimized sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover" />
              <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-primary">همیشه فعال</span>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-sm font-bold text-primary">{poyesh.category}</p>
              <h2 className="mt-2 text-xl font-black leading-8">{poyesh.title}</h2>
              <p className="mt-3 text-sm leading-7 text-black/65">{poyesh.description}</p>
              <Link href={`/poyesh/${poyesh.slug}`} className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                جزئیات پویش
              </Link>
            </div>
          </article>
        ))}
        {!poyeshes.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">در حال حاضر پویش منتشرشده‌ای در دسترس نیست.</p>}
      </section>
    </main>
  );
}