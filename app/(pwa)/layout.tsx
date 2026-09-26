import PwaBottomNav from "@/components/pwa/PwaBottomNav";

export default function PwaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <PwaBottomNav />
    </>
  );
}
