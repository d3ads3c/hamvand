"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { bannerTemplates, formatShopToman, shopProducts, treeOptions } from "@/lib/shop";
import { shopCartStorageKey, shopOrderStorageKey, type ShopCartItem, type ShopOrder } from "@/lib/shop-cart";

export default function ShopCheckout() {
  const router = useRouter();
  const [items, setItems] = useState<ShopCartItem[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(shopCartStorageKey);
      const parsed = stored ? JSON.parse(stored) as ShopCartItem[] : [];
      setItems(Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.id === "string" && typeof item.productSlug === "string") : []);
    } catch {
      setItems([]);
    }
    setIsReady(true);
  }, []);

  const total = useMemo(() => items.reduce((sum, item) => {
    const product = shopProducts.find((entry) => entry.slug === item.productSlug);
    return sum + (product?.price ?? 0) * Math.max(1, item.quantity || 1);
  }, 0), [items]);

  function placeDemoOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!items.length) {
      setError("سبد خرید خالی است.");
      return;
    }
    setIsSubmitting(true);
    const order: ShopOrder = {
      orderNumber: `HMD-${new Date().getFullYear()}-${Date.now().toString().slice(-8)}`,
      customerName: name.trim(),
      email: email.trim(),
      createdAt: new Date().toISOString(),
      items,
    };
    try {
      window.localStorage.setItem(shopOrderStorageKey, JSON.stringify(order));
      window.localStorage.removeItem(shopCartStorageKey);
      router.push("/checkout/success");
    } catch {
      setIsSubmitting(false);
      setError("ثبت سفارش در این مرورگر در دسترس نیست. لطفاً دوباره تلاش کنید.");
    }
  }

  if (!isReady) return <main className="min-h-dvh px-5 py-12"><p className="text-sm text-black/45">در حال آماده‌سازی سفارش…</p></main>;

  if (!items.length) {
    return (
      <main className="min-h-dvh px-5 pb-20 pt-10 sm:px-10 lg:px-20">
        <section className="mx-auto max-w-xl rounded-3xl border border-black/5 bg-white p-8 text-center">
          <h1 className="text-2xl font-black">سبد خرید خالی است</h1>
          <p className="mt-3 text-sm text-black/55">برای ادامه، ابتدا محصولی به سبد خرید اضافه کنید.</p>
          <Link href="/shop" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">رفتن به فروشگاه</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-dvh px-5 pb-20 pt-8 sm:px-10 sm:pt-12 lg:px-20">
      <div className="w-full">
        <p className="text-sm font-bold text-primary">آخرین مرحله</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">تکمیل سفارش</h1>
        <p className="mt-3 text-sm leading-6 text-black/55">اطلاعات تماس را وارد کنید تا سفارش آزمایشی ثبت شود.</p>
        <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_340px]">
          <form onSubmit={placeDemoOrder} className="rounded-3xl border border-black/5 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-black">اطلاعات خریدار</h2>
            <label htmlFor="buyer-name" className="mt-5 block text-sm font-bold">نام و نام خانوادگی</label>
            <input id="buyer-name" autoComplete="name" required minLength={2} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder="نام شما" className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-transparent px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
            <label htmlFor="buyer-email" className="mt-4 block text-sm font-bold">ایمیل</label>
            <input id="buyer-email" type="email" autoComplete="email" required maxLength={160} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-transparent px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
            <p role="alert" className="mt-4 min-h-5 text-sm text-red-700">{error}</p>
            <button type="submit" disabled={isSubmitting} className="mt-2 min-h-13 w-full rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90 disabled:opacity-60">{isSubmitting ? "در حال ثبت…" : "ثبت سفارش آزمایشی"}</button>
            <p className="mt-3 text-center text-[11px] leading-5 text-black/40">این مرحله پرداخت واقعی ندارد. با ادامه‌دادن وجهی دریافت نمی‌شود.</p>
          </form>

          <aside className="h-fit rounded-3xl border border-black/5 bg-white p-5 sm:p-6">
            <h2 className="text-lg font-black">سفارش شما</h2>
            <div className="mt-4 space-y-4 border-t border-black/10 pt-4">
              {items.map((item) => {
                const product = shopProducts.find((entry) => entry.slug === item.productSlug);
                if (!product) return null;
                return <div key={item.id} className="flex items-center gap-3"><div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-background"><Image src={product.image} alt={product.imageAlt} fill sizes="56px" className="object-cover" /></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{product.name}</p><p className="mt-1 text-xs text-black/50">{item.displayName} · {product.categoryKey === "tree" ? treeOptions.find((tree) => tree.id === item.treeType)?.label : bannerTemplates.find((template) => template.id === item.bannerTemplate)?.title}</p></div><p className="shrink-0 text-xs font-bold">{formatShopToman(product.price)}</p></div>;
              })}
            </div>
            <div className="mt-5 flex justify-between border-t border-black/10 pt-4"><span className="text-sm text-black/55">مبلغ کل</span><strong>{formatShopToman(total)} تومان</strong></div>
            <Link href="/cart" className="mt-4 block text-center text-xs font-bold text-primary">ویرایش سبد خرید</Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
