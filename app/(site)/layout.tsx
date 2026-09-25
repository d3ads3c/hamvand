import Footer from "@/components/Footer";
import HeadBar from "@/components/HeadBar";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <HeadBar />
      {children}
      <Footer />
    </>
  );
}
