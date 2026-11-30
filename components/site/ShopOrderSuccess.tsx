"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { bannerTemplates, formatShopToman, shopProducts, treeOptions } from "@/lib/shop";
import { shopOrderStorageKey, type ShopOrder } from "@/lib/shop-cart";

function displayDate(isoDate?: string) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "long", timeZone: "UTC" }).format(new Date(Date.UTC(year, month - 1, day)));
}

export default function ShopOrderSuccess() {
  const [order, setOrder] = useState<ShopOrder | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(shopOrderStorageKey);
      if (stored) setOrder(JSON.parse(stored) as ShopOrder);
    } catch {
      setOrder(null);
    }
    setIsReady(true);
  }, []);

  if (!isReady) return <main className="min-h-dvh px-5 py-12"><p className="text-sm text-black/45">در حال بارگذاری رسید…</p></main>;

  if (!order) {
    return (
      <main className="min-h-dvh px-5 pb-20 pt-10 sm:px-10 lg:px-20">
        <section className="mx-auto max-w-xl rounded-3xl border border-black/5 bg-white p-8 text-center">
          <h1 className="text-2xl font-black">سفارشی برای نمایش پیدا نشد</h1>
          <p className="mt-3 text-sm leading-6 text-black/55">رسید سفارش در این مرورگر در دسترس نیست. می‌توانید محصولات فروشگاه را دوباره ببینید.</p>
          <Link href="/shop" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">بازگشت به فروشگاه</Link>
        </section>
      </main>
    );
  }

  const orderTotal = order.items.reduce((sum, item) => sum + (shopProducts.find((product) => product.slug === item.productSlug)?.price ?? 0) * Math.max(1, item.quantity || 1), 0);
  const orderDate = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "long", timeZone: "UTC" }).format(new Date(order.createdAt));

  return (
    <main className="min-h-dvh px-5 pb-20 pt-8 sm:px-10 sm:pt-12 lg:px-20">
      <section className="mx-auto max-w-3xl rounded-3xl border border-black/5 bg-white p-6 sm:p-10">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-700" aria-hidden="true">✓</div>
        <p className="mt-5 text-center text-sm font-bold text-emerald-800">سفارش آزمایشی ثبت شد</p>
        <h1 className="mt-2 text-center text-3xl font-black">ممنون از همراهی شما، {order.customerName}</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-7 text-black/55">سفارش شما در این نسخه نمایشی ثبت شده است. این رسید تأیید پرداخت واقعی نیست و وجهی دریافت نشده است.</p>

        <div className="mt-7 grid gap-3 rounded-2xl bg-background p-4 text-sm sm:grid-cols-3">
          <div><p className="text-xs text-black/45">شماره سفارش</p><p dir="ltr" className="mt-1 font-black">{order.orderNumber}</p></div>
          <div><p className="text-xs text-black/45">تاریخ ثبت</p><p className="mt-1 font-black">{orderDate}</p></div>
          <div><p className="text-xs text-black/45">مبلغ کل نمونه</p><p className="mt-1 font-black">{formatShopToman(orderTotal)} تومان</p></div>
        </div>

        <div className="mt-6 space-y-3">
          {order.items.map((item) => {
            const product = shopProducts.find((entry) => entry.slug === item.productSlug);
            if (!product) return null;
            return (
              <article key={item.id} className="flex items-center gap-3 rounded-xl border border-black/5 p-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-background"><Image src={product.image} alt={product.imageAlt} fill sizes="56px" className="object-cover" /></div>
                <div className="min-w-0 flex-1"><h2 className="text-sm font-bold">{product.name}</h2><p className="mt-1 text-xs text-black/50">{product.categoryKey === "tree" ? "نام روی گواهی:" : "نام روی بنر:"} {item.displayName}</p>
                  {product.categoryKey === "tree" && <p className="mt-1 text-xs text-black/50">نوع نهال: {treeOptions.find((tree) => tree.id === item.treeType)?.label}</p>}
                  {product.categoryKey === "banner" && <>
                    <p className="mt-1 text-xs text-black/50">قالب: {bannerTemplates.find((template) => template.id === item.bannerTemplate)?.title}</p>
                    <p className="mt-1 text-xs text-black/50">گیرنده: <span dir="ltr">{item.recipientPhone}</span></p>
                    <p className="mt-1 text-xs text-black/50">زمان نمایش: {displayDate(item.deliveryDate)} · {item.deliveryTime}</p>
                  </>}
                </div>
                <p className="shrink-0 text-xs font-bold">{formatShopToman(product.price)} تومان</p>
              </article>
            );
          })}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link href="/shop" className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">بازگشت به فروشگاه</Link>
          <Link href="/" className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 px-6 py-3 text-sm font-bold">صفحه اصلی</Link>
        </div>
      </section>
    </main>
  );
}
