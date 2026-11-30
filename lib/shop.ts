export type ShopProduct = {
  slug: string;
  name: string;
  category: "درخت" | "بنر";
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

export const shopProducts: ShopProduct[] = [
  {
    slug: "plant-a-tree",
    name: "کاشت یک نهال به نام شما",
    category: "درخت",
    categoryKey: "tree",
    price: 250000,
    image: "/img/donate-tree.jpeg",
    imageAlt: "نهال جوان برای کاشت در طبیعت",
    summary: "یک نهال بومی بکارید و نامی را به یادگار روی آن ثبت کنید.",
    description: "با این هدیه سبز، در برنامه نهال‌کاری هموند همراه می‌شوید. نام انتخابی شما در گواهی دیجیتال کاشت ثبت می‌شود. محل و زمان کاشت با توجه به برنامه‌های اجرایی هموند تعیین خواهد شد.",
    features: ["ثبت نام دلخواه در گواهی دیجیتال", "انتخاب گونه متناسب با منطقه", "دریافت یادگاری دیجیتال از همراهی شما"],
  },
  {
    slug: "community-banner",
    name: "بنر پیام همراهی",
    category: "بنر",
    categoryKey: "banner",
    price: 500000,
    image: "/img/banner.jpeg",
    imageAlt: "دستان همراه برای ساختن یک پیام مشترک",
    summary: "پیام شما در زمان و تاریخی که انتخاب می‌کنید نمایش داده می‌شود.",
    description: "برای یک مناسبت یا قدردانی، پیام اختصاصی خودتان را روی بنر دیجیتال هموند ثبت کنید. نام درج‌شده روی بنر و زمان نمایش را هنگام سفارش مشخص کنید.",
    features: ["متن دلخواه برای درج روی بنر", "انتخاب تاریخ شمسی و ساعت نمایش", "نمایش آزمایشی در سامانه هموند"],
  },
];

export function formatShopToman(amount: number) {
  return new Intl.NumberFormat("fa-IR").format(amount);
}
