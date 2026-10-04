import type { Metadata } from "next";
import ArchiveGallery from "@/components/site/ArchiveGallery";

export const metadata: Metadata = {
  title: "آرشیو تصاویر | کانون هموند",
  description: "تصاویری از فعالیت‌های آموزشی، محیط‌زیستی و همراهی‌های هموند.",
  alternates: { canonical: "/archive" },
};

export default function ArchivePage() {
  return <ArchiveGallery />;
}
