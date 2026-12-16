import type { Metadata } from "next";
import AboutSummary from "@/components/site/AboutSummary";
import BannerSection from "@/components/site/BannerSection";
import CampainsSection from "@/components/site/CampainsSection";
import HeroSlider from "@/components/site/HeroSlider";
import MissionSection from "@/components/site/MissionSection";
import StatGrid from "@/components/site/StatGrid";
import TreeSection from "@/components/site/TreeSection";
import { getHomeSlides, getImpactStats } from "@/lib/server/site-data";

export const metadata: Metadata = {
  title: "کانون همیاری و نیکوکاری هموند | حمایت از آموزش و جوامع",
  description: "کانون هموند همراه خیرین برای حمایت از آموزش، سلامت و توانمندسازی جوامع کم‌برخوردار؛ کمپین‌های نیکوکاری را ببینید و در مسیر همیاری همراه شوید.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "کانون همیاری و نیکوکاری هموند",
    description: "همراه خیرین برای حمایت از آموزش، سلامت و توانمندسازی جوامع کم‌برخوردار.",
  },
};

export const dynamic = "force-dynamic";

export default async function Home() {
  const [slides, impactStats] = await Promise.all([
    getHomeSlides(),
    getImpactStats(),
  ]);

  return (
    <main>
      <HeroSlider slides={slides} />
      <StatGrid stats={impactStats} />
      <CampainsSection />
      <AboutSummary />
      <BannerSection />
      <MissionSection />
      <TreeSection />
    </main>
  );
}
