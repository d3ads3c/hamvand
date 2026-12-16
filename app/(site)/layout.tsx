import Footer from "@/components/Footer";
import HeadBar from "@/components/HeadBar";
import FloatingLoginButton from "@/components/site/FloatingLoginButton";
import { isShopEnabled } from "@/lib/features";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const shopEnabled = isShopEnabled();

  return (
    <div className="mx-auto w-full max-w-[1920px]">
      <HeadBar shopEnabled={shopEnabled} />
      {children}
      <Footer shopEnabled={shopEnabled} />
      <FloatingLoginButton />
    </div>
  );
}
