import BannerSection from "@/components/site/BannerSection";
import CampainsSection from "@/components/site/CampainsSection";
import HeroSection from "@/components/site/HeroSection";
import MissionSection from "@/components/site/MissionSection";
import StatGrid from "@/components/site/StatGrid";
import TreeSection from "@/components/site/TreeSection";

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
