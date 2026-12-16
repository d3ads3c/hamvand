import Image from "next/image";
import Link from "next/link";
import {
  formatShopToman,
  treeOptions,
  type TreeOptionId,
} from "@/lib/shop";
import { isShopEnabled } from "@/lib/features";
import { getPublishedProduct } from "@/lib/server/site-data";

const featuredTreeIds = ["jujube", "olive", "mango", "chakko"] as const;
const treeImages: Record<TreeOptionId, { src: string; alt: string }> = {
  jujube: {
    src: "/img/Jujube-tree.png",
    alt: "درخت عناب با میوه‌های رسیده",
  },
  olive: {
    src: "/img/olive-tree.png",
    alt: "درخت زیتون با میوه‌های رسیده",
  },
  mango: {
    src: "/img/mango-tree.png",
    alt: "درخت انبه با میوه‌های رسیده",
  },
  chakko: {
    src: "/img/chakko-tree.png",
    alt: "درخت چیکو با میوه‌های رسیده",
  },
};

const featuredTrees = featuredTreeIds.map((id) => {
  const tree = treeOptions.find((option) => option.id === id);
  return { ...tree!, ...treeImages[id] };
});
export default async function TreeSection() {
  if (!isShopEnabled()) return null;

  const treeProduct = await getPublishedProduct("plant-a-tree");
  if (!treeProduct) return null;

  return (
    <section
      aria-labelledby="tree-section-title"
      className="px-5 py-12 sm:px-10 sm:py-16 lg:px-20"
    >
      <header className="rounded-3xl bg-primary/5 p-6 sm:p-8 lg:flex lg:items-end lg:justify-between lg:gap-10 lg:p-10">
        <div className="max-w-2xl">
          <p className="w-fit rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
            کاشت نهال، یادگاری ماندگار
          </p>
          <h2
            id="tree-section-title"
            className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl"
          >
            یک نهال بکارید،
            <br className="hidden sm:block" /> امیدی به یادگار بگذارید
          </h2>
        </div>
        <div className="mt-5 max-w-xl lg:mt-0">
          <p className="text-sm leading-7 text-black/65 sm:text-base sm:leading-8">
            گونه‌ی دلخواهتان را انتخاب کنید و نامی را برای ثبت در گواهی دیجیتال
            کاشت وارد کنید.
          </p>
          <p className="mt-3 text-xs font-bold text-primary">
            {new Intl.NumberFormat("fa-IR").format(featuredTrees.length)} گونه برای
            انتخاب <span aria-hidden="true">·</span> یادگاری دیجیتال
          </p>
        </div>
      </header>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {featuredTrees.map((tree) => (
          <article
            key={tree.id}
            className="group overflow-hidden rounded-3xl border border-black/5 bg-white transition duration-300 hover:-translate-y-1"
          >
            <div className="relative aspect-square overflow-hidden bg-white">
              <Image
                src={tree.src}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1279px) 50vw, 25vw"
                className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                alt={tree.alt}
              />
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="mt-2 text-xl font-black">نهال {tree.label}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-black/55">
                همراه با ثبت نام دلخواه شما در گواهی دیجیتال کاشت.
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/10 pt-4">
                <div>
                  <p className="text-xs text-black/45">مبلغ هر نهال</p>
                  <p className="mt-1 text-lg font-black text-primary">
                    {formatShopToman(treeProduct.price)}
                    <span className="mr-1 text-xs font-bold">تومان</span>
                  </p>
                </div>
                <span className="rounded-full bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary">
                  کاشت به نام شما
                </span>
              </div>

              <Link
                href={`/shop/plant-a-tree?tree=${tree.id}`}
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                انتخاب و سفارش
                <span aria-hidden="true">←</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
