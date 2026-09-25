import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

export const metadata: Metadata = {
  title: "خیریه هموند",
  description: "خیریه هموند",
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
