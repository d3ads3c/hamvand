"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar01Icon, GiftIcon, HeartAddIcon, TreeIcon } from "@hugeicons/core-free-icons";
import JalaliDatePicker from "@/components/jalaliDatePicker";
import { bannerTemplates, formatShopToman, treeOptions, type ShopProduct, type TreeOptionId } from "@/lib/shop";
import { shopCartStorageKey, type ShopCartItem } from "@/lib/shop-cart";

function getTodayIso() {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

function normalizePhoneDigits(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code - (code >= 0x06f0 ? 0x06f0 : 0x0660));
  }).replace(/\D/g, "");
}

export default function ProductDetails({ product, initialTreeType }: { product: ShopProduct; initialTreeType?: TreeOptionId }) {
  const [displayName, setDisplayName] = useState("");
  const [treeType, setTreeType] = useState<TreeOptionId>(initialTreeType ?? "mango");
  const [bannerTemplate, setBannerTemplate] = useState("birthday");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [notice, setNotice] = useState("");
  const [added, setAdded] = useState(false);
  const selectedTemplate = bannerTemplates.find((template) => template.id === bannerTemplate) ?? bannerTemplates[0];

  function addToCart(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (displayName.trim().length < 2) {
      setNotice(product.categoryKey === "tree" ? "نامی که قرار است به یادگار ثبت شود را وارد کنید." : "نامی که روی بنر نمایش داده می‌شود را وارد کنید.");
      return;
    }
    const normalizedPhone = normalizePhoneDigits(recipientPhone);
    if (product.categoryKey === "banner" && !/^09\d{9}$/.test(normalizedPhone)) {
      setNotice("شماره موبایل گیرنده را با فرمت ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.");
      return;
    }
    if (product.categoryKey === "banner") {
      if (!deliveryDate || !deliveryTime) {
        setNotice("تاریخ شمسی و ساعت نمایش بنر را انتخاب کنید.");
        return;
      }
      if (deliveryDate < getTodayIso()) {
        setNotice("تاریخ نمایش نمی‌تواند در گذشته باشد.");
        return;
      }
    }

    const item: ShopCartItem = {
      id: `item-${Date.now()}`,
      productSlug: product.slug,
      quantity: 1,
      displayName: displayName.trim(),
      ...(product.categoryKey === "tree" ? { treeType } : {}),
      ...(product.categoryKey === "banner" ? { bannerTemplate, recipientPhone: normalizedPhone, deliveryDate, deliveryTime } : {}),
    };

    try {
      const stored = window.localStorage.getItem(shopCartStorageKey);
      const cart = stored ? JSON.parse(stored) as ShopCartItem[] : [];
      window.localStorage.setItem(shopCartStorageKey, JSON.stringify([...cart, item]));
      setAdded(true);
      setNotice("محصول به سبد خرید اضافه شد.");
    } catch {
      setNotice("ذخیره سبد خرید در این مرورگر در دسترس نیست.");
    }
  }

  return (
    <main className="min-h-dvh px-5 pb-20 pt-8 sm:px-10 sm:pt-12 lg:px-20">
      <div className="w-full">
        <Link href="/shop" className="text-sm font-bold text-primary">← بازگشت به فروشگاه</Link>
        <div className="mt-6 grid rounded-3xl border border-black/5 bg-white lg:grid-cols-2">
          <div className="relative min-h-72 overflow-hidden rounded-t-3xl bg-background sm:min-h-96 lg:rounded-r-3xl lg:rounded-t-none">
            <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
          </div>
          <div className="p-6 sm:p-9">
            <p className="text-sm font-bold text-primary">{product.category}</p>
            <h1 className="mt-2 text-3xl font-black">{product.name}</h1>
            <p className="mt-4 text-sm leading-7 text-black/60">{product.description}</p>
            <p className="mt-5 text-2xl font-black text-primary">{formatShopToman(product.price)} <span className="text-sm">تومان</span></p>
            <ul className="mt-5 space-y-2 border-t border-black/10 pt-5 text-sm text-black/65">
              {product.features.map((feature) => <li key={feature} className="flex gap-2"><span className="font-bold text-primary" aria-hidden="true">✓</span>{feature}</li>)}
            </ul>

            <form onSubmit={addToCart} className="mt-6 border-t border-black/10 pt-5">
              {product.categoryKey === "tree" && (
                <fieldset>
                  <legend className="text-sm font-bold">نوع نهال را انتخاب کنید</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {treeOptions.map((tree) => (
                      <button key={tree.id} type="button" aria-pressed={treeType === tree.id} onClick={() => setTreeType(tree.id)} className={`min-h-11 rounded-xl border text-sm font-bold transition-colors ${treeType === tree.id ? "border-primary bg-primary/10 text-primary" : "border-black/10 bg-white text-black/65 hover:border-primary/40"}`}>
                        <HugeiconsIcon icon={TreeIcon} size={16} className="ml-2 inline-block align-middle" />{tree.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {product.categoryKey === "banner" && (
                <fieldset>
                  <legend className="text-sm font-bold">قالب بنر دیجیتال</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {bannerTemplates.map((template) => (
                      <button key={template.id} type="button" aria-pressed={bannerTemplate === template.id} onClick={() => setBannerTemplate(template.id)} className={`min-h-11 rounded-xl border px-3 text-sm font-bold transition-colors ${bannerTemplate === template.id ? "border-primary bg-primary/10 text-primary" : "border-black/10 bg-white text-black/65 hover:border-primary/40"}`}>
                        <HugeiconsIcon icon={template.id === "birthday" ? GiftIcon : template.id === "celebration" ? Calendar01Icon : HeartAddIcon} size={17} className="ml-2 inline-block align-middle" />{template.title}
                      </button>
                    ))}
                  </div>
                  <div className={`mt-3 rounded-2xl p-5 text-center ${selectedTemplate.tone}`}>
                    <p className="text-[11px] font-bold opacity-70">پیش‌نمایش بنر دیجیتال · هموند</p>
                    <p className="mt-3 text-lg font-black">{displayName.trim() || "نام گیرنده"}</p>
                    <p className="mt-2 text-sm leading-6">{selectedTemplate.message}</p>
                  </div>
                </fieldset>
              )}

              <label htmlFor="display-name" className="block text-sm font-bold">{product.categoryKey === "tree" ? "نام برای ثبت روی نهال / گواهی" : "نام یا پیام کوتاه روی بنر"}</label>
              <input id="display-name" value={displayName} onChange={(event) => { setDisplayName(event.target.value); setNotice(""); }} maxLength={product.categoryKey === "tree" ? 60 : 80} required minLength={2} placeholder={product.categoryKey === "tree" ? "مثلاً: به یاد زنده‌یاد نسترن" : "نام روی بنر"} className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />

              {product.categoryKey === "banner" && (
                <div className="mt-4 space-y-4">
                  <div>
                    <label htmlFor="recipient-phone" className="block text-sm font-bold">شماره موبایل گیرنده</label>
                    <input id="recipient-phone" type="tel" inputMode="numeric" autoComplete="tel" dir="ltr" value={recipientPhone} onChange={(event) => { setRecipientPhone(event.target.value); setNotice(""); }} maxLength={16} placeholder="09123456789" className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-background px-4 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
                    <p className="mt-1 text-xs text-black/45">برای ارسال آزمایشی پیام بنر به گیرنده</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-bold">تاریخ نمایش (شمسی)</label>
                    <JalaliDatePicker value={deliveryDate} onChange={(date) => { setDeliveryDate(date); setNotice(""); }} placeholder="انتخاب تاریخ شمسی" />
                  </div>
                  <div>
                    <label htmlFor="delivery-time-hour" className="mb-2 block text-sm font-bold">ساعت نمایش (۲۴ ساعته)</label>
                    <div className="flex items-center gap-2" dir="ltr">
                      <select id="delivery-time-hour" aria-label="ساعت" value={deliveryTime ? deliveryTime.split(":")[0] : ""} onChange={(event) => { const minute = deliveryTime.split(":")[1] || "00"; setDeliveryTime(event.target.value ? `${event.target.value}:${minute}` : ""); setNotice(""); }} className="min-h-12 flex-1 rounded-xl border border-black/15 bg-white px-3 text-center text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                        <option value="">ساعت</option>{Array.from({ length: 24 }, (_, hour) => <option key={hour} value={String(hour).padStart(2, "0")}>{String(hour).padStart(2, "0")}</option>)}
                      </select>
                      <span aria-hidden="true" className="font-black">:</span>
                      <select aria-label="دقیقه" value={deliveryTime ? deliveryTime.split(":")[1] : ""} onChange={(event) => { const hour = deliveryTime.split(":")[0] || "00"; setDeliveryTime(event.target.value ? `${hour}:${event.target.value}` : ""); setNotice(""); }} className="min-h-12 flex-1 rounded-xl border border-black/15 bg-white px-3 text-center text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                        <option value="">دقیقه</option>{Array.from({ length: 60 }, (_, minute) => <option key={minute} value={String(minute).padStart(2, "0")}>{String(minute).padStart(2, "0")}</option>)}
                      </select>
                    </div>
                  </div>
                  </div>
                </div>
              )}

              <p role="status" aria-live="polite" className="mt-3 min-h-5 text-xs leading-5 text-primary">{notice}</p>
              {added ? (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Link href="/cart" className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-white">رفتن به سبد خرید</Link>
                  <button type="button" onClick={() => setAdded(false)} className="min-h-12 rounded-full border border-black/10 px-5 py-3 text-sm font-bold">افزودن مورد دیگر</button>
                </div>
              ) : (
                <button type="submit" className="mt-3 min-h-12 w-full rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">افزودن به سبد خرید</button>
              )}
              <p className="mt-3 text-[11px] leading-5 text-black/40">ثبت سفارش آزمایشی است؛ هنوز پرداخت واقعی یا زمان‌بندی اجرایی انجام نمی‌شود.</p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
