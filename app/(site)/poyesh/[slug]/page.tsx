import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DonorsSection from "@/components/site/DonorsSection";
import { formatPoyeshAmount } from "@/lib/poyesh";
import { getPublishedPoyesh } from "@/lib/server/site-data";

type PoyeshPageProps = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PoyeshPageProps): Promise<Metadata> {
  const { slug } = await params;
  const poyesh = await getPublishedPoyesh(slug);
  if (!poyesh) return { title: "پویش پیدا نشد" };

  return {
    title: poyesh.title,
    description: poyesh.description,
    alternates: { canonical: `/poyesh/${poyesh.slug}` },
    openGraph: {
      title: `${poyesh.title} | پویش‌های هموند`,
      description: poyesh.description,
      images: [{ url: poyesh.image, alt: poyesh.alt }],
    },
  };
}

export default async function PoyeshDetailPage({ params }: PoyeshPageProps) {
  const { slug } = await params;
  const poyesh = await getPublishedPoyesh(slug);
  if (!poyesh) notFound();

  return (
    <main className="px-5 py-10 sm:px-10 lg:px-20">
      <nav aria-label="مسیر صفحه" className="mb-6 text-sm text-black/55">
        <Link href="/poyesh" className="hover:text-primary">پویش‌ها</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-black">{poyesh.title}</span>
      </nav>

      <section className="relative flex min-h-105 items-end overflow-hidden rounded-3xl p-7 sm:p-10">
        <Image src={poyesh.image} alt={poyesh.alt} fill unoptimized priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/10" />
        <div className="relative z-10 max-w-3xl text-white">
          <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-primary">{poyesh.category} · همیشه فعال</p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">{poyesh.title}</h1>
          <p className="mt-4 max-w-2xl leading-8 text-white/90">{poyesh.description}</p>
          <Link href="/donate" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 font-bold text-white shadow-lg shadow-black/20">همراهی با پویش</Link>
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-3xl bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-black">درباره این پویش</h2>
          <p className="mt-4 leading-8 text-black/70">{poyesh.detail}</p>
          <h2 className="mt-9 text-2xl font-black">تازه‌های پویش</h2>
          <ol className="mt-5 space-y-5 border-r-2 border-primary/20 pr-5">
            {poyesh.updates.map((update) => (
              <li key={update.title} className="relative">
                <span className="absolute -right-6.5 top-1 size-3 rounded-full bg-primary" />
                <time className="text-xs font-bold text-primary">{update.date}</time>
                <h3 className="mt-1 font-bold">{update.title}</h3>
                <p className="mt-2 text-sm leading-7 text-black/70">{update.description}</p>
              </li>
            ))}
          </ol>
        </article>

        <DonorsSection donors={poyesh.donors} donateHref="/donate" />
      </section>

      <section aria-labelledby="poyesh-reviews-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-primary">صدای همراهان</p>
            <h2 id="poyesh-reviews-heading" className="mt-1 text-2xl font-black">دیدگاه‌های همراهان</h2>
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {poyesh.reviews.map((review, index) => (
            <article key={`${review.name}-${index}`} className="rounded-2xl border border-black/5 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold">{review.name}</h3>
                </div>
                <span className="text-sm text-amber-600" aria-label={`امتیاز ${formatPoyeshAmount(review.rating)} از ۵`}>
                  <span aria-hidden="true">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-black/70">{review.comment}</p>
            </article>
          ))}
          {!poyesh.reviews.length && <p className="rounded-2xl border border-dashed border-black/15 bg-white px-5 py-8 text-center text-sm leading-7 text-black/50 md:col-span-2">دیدگاه تأییدشده‌ای برای این پویش ثبت نشده است.</p>}
        </div>
      </section>
    </main>
  );
}