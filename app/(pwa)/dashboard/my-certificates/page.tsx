import type { Metadata } from "next";
import MyCertificates from "./MyCertificates";

export const metadata: Metadata = {
  title: "گواهی‌های من | پنل همراهان",
  description: "گواهی‌های دیجیتال فعالیت‌های تکمیل‌شده شما در هموند.",
  robots: { index: false, follow: false },
};

export default function MyCertificatesPage() {
  return <MyCertificates />;
}
