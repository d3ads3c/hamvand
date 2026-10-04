import Footer from "@/components/Footer";
import HeadBar from "@/components/HeadBar";
import FloatingLoginButton from "@/components/site/FloatingLoginButton";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="mx-auto w-full max-w-[1920px]">
      <HeadBar />
      {children}
      <Footer />
      <FloatingLoginButton />
    </div>
  );
}
