import Image from "next/image";
import Link from "next/link";
import { formatShopToman, shopProducts, treeOptions } from "@/lib/shop";

const featuredTreeIds = ["apple", "olive", "mango", "banana"] as const;
const treeEmojis: Record<(typeof featuredTreeIds)[number], string> = {
  apple: "🍎",
  olive: "🫒",
  mango: "🥭",
  banana: "🍌",
};

const featuredTrees = featuredTreeIds.map((id) => {
  const tree = treeOptions.find((option) => option.id === id);
  return { ...tree!, emoji: treeEmojis[id] };
});
const treeProductPrice = shopProducts.find((product) => product.slug === "plant-a-tree")?.price ?? 0;

export default function TreeSection() {
  return (
    <section className="px-5 pt-10 sm:px-10 sm:pt-14 lg:px-20 lg:pt-18">
      <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="max-w-2xl">
          <p className="w-fit rounded-full bg-white px-5 py-2 text-sm font-bold text-primary">نهال‌های هموند</p>
          <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">یک نهال بکارید،<br className="hidden sm:block" /> امیدی به یادگار بگذارید</h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-black/65 sm:text-base sm:leading-8">
          نوع نهال را انتخاب کنید و نامی را برای ثبت در یادگاری همراهی‌تان وارد کنید. هر خرید از این بخش به صفحه سفارش نهال می‌رود.
        </p>
      </header>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {featuredTrees.map((tree) => (
          <article key={tree.id} className="overflow-hidden rounded-2xl border border-black/5 bg-white">
            <div className="relative aspect-4/3 overflow-hidden bg-background">
              <Image src="/img/donate-tree.jpeg" fill sizes="(max-width: 640px) 100vw, (max-width: 1279px) 50vw, 25vw" className="object-cover" alt={`نهال درخت ${tree.label}`} />
              <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary">نهال میوه</span>
              <span aria-hidden="true" className="absolute bottom-3 left-3 flex size-12 items-center justify-center rounded-full bg-white/95 text-2xl">{tree.emoji}</span>
            </div>
            <div className="p-4 sm:p-5">
              <h3 className="text-xl font-black">نهال {tree.label}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-black/55">با نام دلخواه شما و یادگاری دیجیتال همراهی.</p>
              <p className="mt-4 border-t border-black/10 pt-3 text-base font-black text-primary">{formatShopToman(treeProductPrice)} <span className="text-xs font-bold">تومان</span></p>
              <Link href={`/shop/plant-a-tree?tree=${tree.id}`} className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                خرید نهال {tree.label}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
