import type { Metadata } from "next";
import CertificateView from "./CertificateView";

export const metadata: Metadata = {
  title: "گواهی دیجیتال همراهی | هموند",
  robots: { index: false, follow: false },
};

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ activityId: string }>;
}) {
  const { activityId } = await params;
  return <CertificateView activityId={activityId} />;
}
