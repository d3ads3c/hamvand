import type { Metadata, Viewport } from "next";
import "./globals.css";
import localFont from "next/font/local";

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: {
    default: "کانون همیاری و نیکوکاری هموند",
    template: "%s | کانون هموند",
  },
  description: "کانون همیاری و نیکوکاری هموند؛ همراه خیرین برای حمایت مسئولانه از آموزش، سلامت و توانمندسازی جوامع کم‌برخوردار.",
  applicationName: "کانون هموند",
  manifest: "/manifest.webmanifest",
  keywords: ["کانون هموند", "خیریه هموند", "نیکوکاری", "کمک به آموزش", "حمایت از بلوچستان", "کمپین نیکوکاری"],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "کانون همیاری و نیکوکاری هموند",
    title: "کانون همیاری و نیکوکاری هموند",
    description: "همراه خیرین برای حمایت مسئولانه از آموزش، سلامت و توانمندسازی جوامع کم‌برخوردار.",
  },
  twitter: {
    card: "summary_large_image",
    title: "کانون همیاری و نیکوکاری هموند",
    description: "همراه خیرین برای حمایت مسئولانه از جوامع کم‌برخوردار.",
  },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = {
  themeColor: "#17633b",
  width: "device-width",
  initialScale: 1,
};
const bakh = localFont({
  src: [
    {
      path: "./fonts/YekanBakhFaNum-VF.woff",
    },
  ],
});
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" className={`h-full antialiased`} dir="rtl">
      <body className={bakh.className}>
        {children}
      </body>
    </html>
  );
}
