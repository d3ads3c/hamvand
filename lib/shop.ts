export type ShopProduct = {
  slug: string;
  name: string;
  category: string;
  categoryKey: "tree" | "banner";
  price: number;
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  features: string[];
};

export const treeOptions = [
  { id: "jujube", label: "کنار" },
  { id: "olive", label: "زیتون" },
  { id: "mango", label: "انبه" },
  { id: "chakko", label: "چیکو" },
] as const;

export type TreeOptionId = (typeof treeOptions)[number]["id"];

const legacyTreeOptionIds: Record<string, TreeOptionId> = {
  apple: "jujube",
  banana: "chakko",
};

export function getTreeOption(id?: string) {
  if (!id) return undefined;
  const resolvedId = legacyTreeOptionIds[id] ?? id;
  return treeOptions.find((tree) => tree.id === resolvedId);
}

export const bannerTemplates = [
  { id: "birthday", title: "تولد", message: "زادروزت مبارک! حضورت، جهان را زیباتر می‌کند.", tone: "bg-rose-50 text-rose-700" },
  { id: "memorial", title: "یادبود و آرامستان", message: "یادت همیشه در دل‌های ما سبز و ماندگار است.", tone: "bg-stone-100 text-stone-700" },
  { id: "celebration", title: "تبریک و موفقیت", message: "برای قدم‌های روشن و موفقیت‌های پیش‌رویت؛ با مهر.", tone: "bg-amber-50 text-amber-800" },
  { id: "thanks", title: "سپاسگزاری", message: "برای تمام مهربانی‌هایت، از صمیم قلب سپاسگزاریم.", tone: "bg-teal-50 text-teal-800" },
] as const;

export function formatShopToman(amount: number) {
  return new Intl.NumberFormat("fa-IR").format(amount);
}
