import type { Metadata } from "next";
import CertificateView from "./CertificateView";

export const metadata: Metadata = {
  title: "گواهی دیجیتال همراهی | هموند",
  robots: { index: false, follow: false },
};

export default function CertificatePage() {
  return <CertificateView />;
}
