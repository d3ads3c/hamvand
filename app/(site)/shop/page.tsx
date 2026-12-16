import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopCatalog from "@/components/site/ShopCatalog";
import { isShopEnabled } from "@/lib/features";

export const metadata: Metadata = {
  title: "فروشگاه همراهی",
  description: "نهال بکارید یا پیام همراهی خود را در قالب یک بنر ثبت کنید.",
  robots: { index: false, follow: false },
};

export default function ShopPage() {
  if (!isShopEnabled()) notFound();

  return <ShopCatalog />;
}
