import type { Metadata } from "next";
import ShopCatalog from "@/components/site/ShopCatalog";

export const metadata: Metadata = {
  title: "فروشگاه همراهی",
  description: "نهال بکارید یا پیام همراهی خود را در قالب یک بنر ثبت کنید.",
  robots: { index: false, follow: false },
};

export default function ShopPage() {
  return <ShopCatalog />;
}
