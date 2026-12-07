"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { bannerTemplates, formatShopToman, getTreeOption, type ShopProduct } from "@/lib/shop";
import { getStoredShopCart, shopCartStorageKey, type ShopCartItem } from "@/lib/shop-cart";

function displayDate(isoDate?: string) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "long", timeZone: "UTC" }).format(utcDate);
}

export default function ShopCart() {
  const [items, setItems] = useState<ShopCartItem[]>([]);
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/v1/public/products", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json() as { data?: ShopProduct[]; error?: { message?: string } };
        if (!response.ok || !result.data) throw new Error(result.error?.message || "دریافت محصولات انجام نشد.");
        if (active) {
          setProducts(result.data);
          setItems(getStoredShopCart());
        }
      })
      .catch((fetchError: unknown) => {
        if (active) {
          setError(fetchError instanceof Error ? fetchError.message : "دریافت محصولات انجام نشد.");
          setItems(getStoredShopCart());
        }
      })
      .finally(() => {
        if (active) setIsReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const total = useMemo(() => items.reduce((sum, item) => {
    const product = products.find((entry) => entry.slug === item.productSlug);
    return sum + (product?.price ?? 0) * Math.max(1, item.quantity || 1);
  }, 0), [items, products]);

  function removeItem(itemId: string) {
    const nextItems = items.filter((item) => item.id !== itemId);
    setItems(nextItems);
    try {
      window.localStorage.setItem(shopCartStorageKey, JSON.stringify(nextItems));
    } catch {
      // Cart remains updated for the current view if browser storage is unavailable.
    }

  }

  return (
    <main className="min-h-dvh px-5 pb-20 pt-8 sm:px-10 sm:pt-12 lg:px-20">
      <div className="w-full">
        <p className="text-sm font-bold text-primary">فروشگاه هموند</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">سبد خرید</h1>
        {!isReady ? <p className="mt-8 text-sm text-black/45">در حال بارگذاری سبد خرید…</p> : items.length === 0 ? (
          <section className="mt-7 rounded-3xl border border-black/5 bg-white px-6 py-12 text-center">
            <h2 className="text-xl font-black">سبد خرید شما خالی است</h2>
            <p className="mt-2 text-sm text-black/55">یک نهال بکارید یا پیام همراهی خود را ثبت کنید.</p>
            <Link href="/shop" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">رفتن به فروشگاه</Link>
          </section>
        ) : (
          <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_320px]">
            <section aria-label="اقلام سبد خرید" className="space-y-3">
              {items.map((item) => {
                const product = products.find((entry) => entry.slug === item.productSlug);
                if (!product) return null;
                return (
                  <article key={item.id} className="grid gap-4 rounded-2xl border border-black/5 bg-white p-4 sm:grid-cols-[140px_1fr] sm:p-5">
                    <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-background sm:aspect-square"><Image src={product.image} alt={product.imageAlt} fill unoptimized sizes="140px" className="object-cover" /></div>
                    <div className="flex min-w-0 flex-col justify-center">
                      <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold text-primary">{product.category}</p><h2 className="mt-1 font-black">{product.name}</h2></div><button type="button" onClick={() => removeItem(item.id)} className="shrink-0 text-xs font-bold text-black/45 underline underline-offset-4 hover:text-red-700">حذف</button></div>
                      <p className="mt-3 text-sm text-black/60">{product.categoryKey === "tree" ? "نام روی گواهی:" : "نام روی بنر:"} <strong className="text-black">{item.displayName}</strong></p>
                      {product.categoryKey === "tree" && <p className="mt-1 text-sm text-black/60">نوع نهال: <strong className="text-black">{getTreeOption(item.treeType)?.label ?? "—"}</strong></p>}
                      {product.categoryKey === "banner" && <>
                        <p className="mt-1 text-sm text-black/60">قالب بنر: <strong className="text-black">{bannerTemplates.find((template) => template.id === item.bannerTemplate)?.title ?? "—"}</strong></p>
                        <p className="mt-1 text-sm text-black/60">گیرنده: <strong dir="ltr" className="text-black">{item.recipientPhone ?? "—"}</strong></p>
                        <p className="mt-1 text-sm text-black/60">زمان نمایش: <strong className="text-black">{displayDate(item.deliveryDate)} · {item.deliveryTime}</strong></p>
                      </>}
                      <p className="mt-3 font-black text-primary">{formatShopToman(product.price)} تومان</p>
                    </div>
                  </article>
                );
              })}
            </section>

            <aside className="h-fit rounded-2xl border border-black/5 bg-white p-5">
              <h2 className="text-lg font-black">خلاصه سفارش</h2>
              <div className="mt-4 flex justify-between gap-3 border-t border-black/10 pt-4 text-sm"><span className="text-black/55">تعداد</span><span>{new Intl.NumberFormat("fa-IR").format(items.length)} مورد</span></div>
              <div className="mt-3 flex justify-between gap-3 text-sm"><span className="text-black/55">جمع کل</span><strong>{formatShopToman(total)} تومان</strong></div>
              <Link href="/checkout" className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">ادامه به تسویه‌حساب</Link>
              <Link href="/shop" className="mt-4 block text-center text-xs font-bold text-primary">افزودن محصول دیگر</Link>
            </aside>
          </div>
        )}
        {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
      </div>
    </main>
  );
}
