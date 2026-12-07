import PwaBottomNav from "@/components/pwa/PwaBottomNav";
import ServiceWorkerRegistration from "@/components/pwa/ServiceWorkerRegistration";

export default function PwaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceWorkerRegistration />
      {children}
      <PwaBottomNav />
    </>
  );
}
