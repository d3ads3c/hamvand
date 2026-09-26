import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles, getBlogArticle } from "@/lib/blogs";

type BlogPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) return { title: "مطلب پیدا نشد" };
  return {
    title: article.title,
    description: article.excerpt,
    robots: { index: false, follow: false },
    openGraph: { title: article.title, description: article.excerpt, images: [{ url: article.image, alt: article.alt }] },
  };
}

export default async function BlogArticlePage({ params }: BlogPageProps) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();

  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <article className="mx-auto max-w-3xl">
        <Link href="/dashboard/blogs" className="text-sm font-bold text-primary">بازگشت به مجله</Link>
        <header className="mt-6">
          <p className="text-sm font-bold text-primary">{article.category} <span className="mx-1 text-black/25">·</span> {article.date}</p>
          <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">{article.title}</h1>
          <p className="mt-4 text-base leading-8 text-black/65">{article.excerpt}</p>
        </header>
        <div className="relative mt-7 h-64 overflow-hidden rounded-2xl sm:h-96">
          <Image src={article.image} alt={article.alt} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>
        <div className="mt-7 rounded-2xl bg-white p-6 sm:p-9">
          <div className="space-y-5">
            {article.content.map((paragraph) => <p key={paragraph} className="text-base leading-9 text-black/75">{paragraph}</p>)}
          </div>
          <Link href="/dashboard/blogs" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">مطالب دیگر</Link>
        </div>
      </article>
    </main>
  );
}
