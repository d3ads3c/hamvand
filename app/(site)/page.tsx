import type { Metadata } from "next";
import BannerSection from "@/components/site/BannerSection";
import CampainsSection from "@/components/site/CampainsSection";
import HeroSection from "@/components/site/HeroSection";
import MissionSection from "@/components/site/MissionSection";
import StatGrid from "@/components/site/StatGrid";
import TreeSection from "@/components/site/TreeSection";

export const metadata: Metadata = {
  title: "کانون همیاری و نیکوکاری هموند | حمایت از آموزش و جوامع",
  description: "کانون هموند همراه خیرین برای حمایت از آموزش، سلامت و توانمندسازی جوامع کم‌برخوردار؛ کمپین‌های نیکوکاری را ببینید و در مسیر همیاری همراه شوید.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "کانون همیاری و نیکوکاری هموند",
    description: "همراه خیرین برای حمایت از آموزش، سلامت و توانمندسازی جوامع کم‌برخوردار.",
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatGrid />
      <CampainsSection />
      <BannerSection />
      <MissionSection />
      <TreeSection />
    </main>
  );
}
