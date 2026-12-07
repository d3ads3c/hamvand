import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublishedArticles } from "@/lib/server/site-data";

export const metadata: Metadata = {
  title: "مجله هموند | همراهان",
  description: "مطالب کانون هموند درباره آموزش، همیاری محلی و راهکارهای پایدار برای توانمندسازی جوامع را بخوانید.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PwaBlogsPage() {
  const blogArticles = await getPublishedArticles();
  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        <header>
          <p className="text-sm font-bold text-primary">خواندنی‌های هموند</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">مجله</h1>
          <p className="mt-3 max-w-2xl leading-7 text-black/60">یادداشت‌ها و روایت‌هایی درباره آموزش، همیاری و توانمندسازی پایدار.</p>
        </header>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {blogArticles.map((article) => (
            <article key={article.slug} className="overflow-hidden rounded-2xl bg-white">
              <div className="relative h-52">
                <Image src={article.image} alt={article.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-primary">{article.category} <span className="mx-1 text-black/25">·</span> {article.date}</p>
                <h2 className="mt-3 text-lg font-black leading-7">{article.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-7 text-black/65">{article.excerpt}</p>
                <Link href={`/dashboard/blogs/${article.slug}`} className="mt-5 inline-flex rounded-full bg-primary/10 px-5 py-2.5 text-sm font-bold text-primary">ادامه مطلب</Link>
              </div>
            </article>
          ))}
          {!blogArticles.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">مطلب منتشرشده‌ای در مجله ثبت نشده است.</p>}
        </div>
      </div>
    </main>
  );
}
