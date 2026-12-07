"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatShopToman, type ShopProduct } from "@/lib/shop";

const filters = [
  { id: "all", label: "همه محصولات" },
  { id: "tree", label: "درخت و طبیعت" },
  { id: "banner", label: "بنر و پیام" },
] as const;

type FilterId = (typeof filters)[number]["id"];

export default function ShopCatalog() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [allProducts, setAllProducts] = useState<ShopProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/v1/public/products", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json() as { data?: ShopProduct[]; error?: { message?: string } };
        if (!response.ok || !result.data) {
          throw new Error(result.error?.message || "دریافت محصولات انجام نشد.");
        }
        if (active) setAllProducts(result.data);
      })
      .catch((fetchError: unknown) => {
        if (active) setError(fetchError instanceof Error ? fetchError.message : "دریافت محصولات انجام نشد.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const products = useMemo(() => filter === "all" ? allProducts : allProducts.filter((product) => product.categoryKey === filter), [filter, allProducts]);

  return (
    <main className="min-h-dvh px-5 pb-20 pt-10 sm:px-10 sm:pt-16 lg:px-20">
      <div className="w-full">
        <header className="max-w-3xl">
          <p className="text-sm font-bold text-primary">فروشگاه هموند</p>
          <h1 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">یک هدیه کوچک،<br className="hidden sm:block" /> یک اثر ماندگار.</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60 sm:text-base sm:leading-8">یادگاری‌هایی برای همراهی با طبیعت و جامعه؛ هر سفارش، یک راه ساده برای سهیم‌شدن در کار خیر.</p>
        </header>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر محصولات">
            {filters.map((option) => (
              <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => setFilter(option.id)} className={`min-h-10 rounded-full px-4 text-sm font-bold transition-colors ${filter === option.id ? "bg-primary text-white" : "bg-white text-black/60 hover:bg-primary/5"}`}>
                {option.label}
              </button>
            ))}
          </div>
          <Link href="/cart" className="text-sm font-bold text-primary">سبد خرید ←</Link>
        </div>

        <section aria-label="محصولات" className="mt-6 grid gap-5 sm:grid-cols-2">
          {products.map((product) => (
            <article key={product.slug} className="overflow-hidden rounded-3xl border border-black/5 bg-white transition-transform hover:-translate-y-1">
              <Link href={`/shop/${product.slug}`} className="group block">
                <div className="relative overflow-hidden bg-background" style={{ aspectRatio: "16 / 10" }}>
                  <Image src={product.image} alt={product.imageAlt} fill unoptimized sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary">{product.category}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div><h2 className="text-xl font-black">{product.name}</h2><p className="mt-2 text-sm leading-6 text-black/55">{product.summary}</p></div>
                    <span className="shrink-0 text-xs font-bold text-black/40">مشاهده ←</span>
                  </div>
                  <p className="mt-5 border-t border-black/10 pt-4 text-lg font-black text-primary">{formatShopToman(product.price)} <span className="text-xs font-bold">تومان</span></p>
                </div>
              </Link>
            </article>
          ))}
          {loading && <p role="status" className="rounded-2xl bg-white p-6 text-sm text-black/60">در حال بارگذاری محصولات...</p>}
          {!loading && !error && !products.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">محصول منتشرشده‌ای در فروشگاه موجود نیست.</p>}
        </section>
        {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
      </div>
    </main>
  );
}
