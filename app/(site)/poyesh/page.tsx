import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import { formatPoyeshAmount, poyeshes } from "@/lib/poyesh";

export const metadata: Metadata = {
  title: "پویش‌های هموند",
  description: "پویش‌های همیشگی هموند برای مدرسه‌سازی، آموزش و پشتیبانی و همراهی با محیط زیست را ببینید.",
  alternates: { canonical: "/poyesh" },
  openGraph: {
    title: "پویش‌های همیشگی هموند",
    description: "همراهی پیوسته در مسیر مدرسه‌سازی، پشتیبانی آموزشی و حفاظت از محیط زیست.",
  },
};

export default function PoyeshPage() {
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
              <Image src={poyesh.image} alt={poyesh.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover" />
              <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-primary">همیشه فعال</span>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-sm font-bold text-primary">{poyesh.category}</p>
              <h2 className="mt-2 text-xl font-black leading-8">{poyesh.title}</h2>
              <p className="mt-3 text-sm leading-7 text-black/65">{poyesh.description}</p>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/10 pt-4 text-xs text-black/55">
                <span>{formatPoyeshAmount(poyesh.donorCount)} همراه نمونه</span>
                <span>{formatPoyeshAmount(poyesh.reviews.length)} دیدگاه نمونه</span>
              </div>
              <Link href={`/poyesh/${poyesh.slug}`} className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                جزئیات پویش
              </Link>
            </div>
          </article>
        ))}
      </section>
      <p className="mt-6 text-xs leading-6 text-black/45">نام حامیان، تعداد همراهان و دیدگاه‌ها در این نسخه نمونه نمایشی هستند.</p>
    </main>
  );
}