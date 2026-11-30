export type CampaignUpdate = {
  date: string;
  title: string;
  description: string;
};

export type CampaignSupporter = {
  name: string;
  amount: number;
};

export type CampaignDonor = {
  id: string;
  name: string | null;
  amount: number;
  date: string;
};

export type Campaign = {
  slug: string;
  title: string;
  status: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  averageMonthlySupport: number;
  updates: CampaignUpdate[];
  topSupporters: CampaignSupporter[];
  donors: CampaignDonor[];
};

export const campaigns: Campaign[] = [
  {
    slug: "tree",
    title: "هر خانه بلوچ، یک نهال میوه",
    status: "در حال اجرا",
    description: "با تهیه نهال میوه، در برنامه کاشت محلی مشارکت کنید؛ نهالی که با همراهی جامعه میزبان می‌تواند بخشی از مسیر تقویت معیشت پایدار باشد.",
    detail: "این کمپین برای همراهی با خانواده‌های بلوچ در کاشت نهال‌های میوه شکل گرفته است. مشارکت در هزینه تهیه نهال و پشتیبانی از کاشت محلی کمک می‌کند خانواده‌ها در مسیر ایجاد منابع پایدارتر قدم بردارند. جزئیات اجرایی هر مرحله باید با گزارش میدانی کانون به‌روزرسانی شود.",
    image: "/img/donate-tree.jpeg",
    alt: "نهال میوه برای کمپین هر خانه بلوچ یک نهال میوه",
    targetAmount: 100000000,
    raisedAmount: 64000000,
    donorCount: 5,
    averageMonthlySupport: 12000000,
    updates: [
      { date: "۱۴۰۵/۰۶/۱۵", title: "ثبت هدف کمپین", description: "هدف اولیه کمپین برای تهیه و پشتیبانی از نهال‌های میوه تعریف شده است. گزارش تعداد نهال‌های تهیه‌شده پس از تایید اطلاعات میدانی منتشر می‌شود." },
      { date: "۱۴۰۵/۰۵/۲۸", title: "آماده‌سازی مسیر مشارکت", description: "اطلاعات کمپین برای همراهی خیرین آماده شده است. آمار این صفحه نمونه نمایشی است و تا اتصال سامانه مالی، آمار زنده محسوب نمی‌شود." },
    ],
    topSupporters: [
      { name: "همراه نیکوکار ۱", amount: 5000000 },
      { name: "همراه نیکوکار ۲", amount: 3000000 },
      { name: "همراه نیکوکار ۳", amount: 2000000 },
    ],
    donors: [
      { id: "tree-donor-1", name: "مریم نمونه", amount: 2500000, date: "2026-10-21" },
      { id: "tree-donor-2", name: null, amount: 1200000, date: "2026-10-19" },
      { id: "tree-donor-3", name: null, amount: 800000, date: "2026-10-16" },
      { id: "tree-donor-4", name: "رضا نمونه", amount: 500000, date: "2026-10-12" },
      { id: "tree-donor-5", name: null, amount: 300000, date: "2026-10-08" },
    ],
  },
  {
    slug: "school",
    title: "خوابگاه شبانه‌روزی ایراندخت",
    status: "حمایت آموزشی",
    description: "پشتیبانی از ایجاد فضای امن و مناسب برای ادامه تحصیل دختران در خوابگاه شبانه‌روزی ایراندخت.",
    detail: "این کمپین با هدف کمک به تأسیس خوابگاه شبانه‌روزی ایراندخت و گسترش دسترسی دختران به آموزش شکل گرفته است. گزارش‌های اجرایی و مالی پس از تأیید کانون منتشر می‌شوند.",
    image: "/img/donate-school.jpg",
    alt: "فضای آموزشی برای کمپین خوابگاه شبانه‌روزی ایراندخت",
    targetAmount: 250000000,
    raisedAmount: 92500000,
    donorCount: 5,
    averageMonthlySupport: 18000000,
    updates: [
      { date: "۱۴۰۵/۰۶/۲۰", title: "هدف آموزشی کمپین", description: "کمپین برای کمک به ایجاد خوابگاه شبانه‌روزی ایراندخت و فراهم‌کردن فضای مناسب ادامه تحصیل دختران شکل گرفته است." },
      { date: "۱۴۰۵/۰۶/۰۱", title: "آغاز دوره حمایت", description: "گزارش‌های اجرایی و مالی کمپین پس از تأیید کانون در این بخش منتشر می‌شوند." },
    ],
    topSupporters: [
      { name: "همراه نیکوکار ۱", amount: 10000000 },
      { name: "همراه نیکوکار ۲", amount: 7500000 },
      { name: "همراه نیکوکار ۳", amount: 5000000 },
    ],
    donors: [
      { id: "school-donor-1", name: "سارا نمونه", amount: 4000000, date: "2026-10-22" },
      { id: "school-donor-2", name: null, amount: 2200000, date: "2026-10-20" },
      { id: "school-donor-3", name: null, amount: 1000000, date: "2026-10-17" },
      { id: "school-donor-4", name: "علی نمونه", amount: 700000, date: "2026-10-13" },
      { id: "school-donor-5", name: null, amount: 400000, date: "2026-10-09" },
    ],
  },
  {
    slug: "stationery",
    title: "تهیه ۳۰۰۰ بسته نوشت‌افزار",
    status: "در حال آماده‌سازی اطلاعات مالی",
    description: "تهیه ۳۰۰۰ بسته نوشت‌افزار برای پشتیبانی از مسیر تحصیل دانش‌آموزان در مناطق هدف.",
    detail: "این کمپین با هدف تهیه ۳۰۰۰ بسته نوشت‌افزار برای دانش‌آموزان مناطق هدف شکل گرفته است. جزئیات بودجه و گزارش اجرایی پس از تأیید کانون منتشر می‌شود.",
    image: "/img/writeware.jpg",
    alt: "دفترها و نوشت‌افزار برای بسته‌های آموزشی دانش‌آموزان",
    targetAmount: 0,
    raisedAmount: 0,
    donorCount: 0,
    averageMonthlySupport: 0,
    updates: [],
    topSupporters: [],
    donors: [],
  },
];

export function getCampaign(slug: string) {
  return campaigns.find((campaign) => campaign.slug === slug);
}

export function getCampaignProgress(campaign: Campaign) {
  if (campaign.targetAmount <= 0) return 0;
  return Math.min(100, Math.round((campaign.raisedAmount / campaign.targetAmount) * 100));
}

export function getCampaignEta(campaign: Campaign) {
  const remaining = Math.max(0, campaign.targetAmount - campaign.raisedAmount);
  return remaining === 0 || campaign.averageMonthlySupport <= 0
    ? 0
    : Math.ceil(remaining / campaign.averageMonthlySupport);
}

export function formatToman(amount: number) {
  return new Intl.NumberFormat("fa-IR").format(amount);
}