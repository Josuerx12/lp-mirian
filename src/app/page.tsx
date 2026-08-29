import { ContactSection } from "@/components/sections/ContactSection";
import { HeroNavigation } from "@/components/sections/HeroNavigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { HistorySection } from "@/components/sections/HistorySection";
import { InteriorWorkSection } from "@/components/sections/InteriorWorkSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { OpportunitiesSection } from "@/components/sections/OpportunitiesSection";
import { RegionSection } from "@/components/sections/RegionSection";
import { ResponsibilitySection } from "@/components/sections/ResponsibilitySection";
import { WomenSection } from "@/components/sections/WomenSection";
import { CampaignLegalNotice } from "@/components/ui/CampaignLegalNotice";

export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#c62b78] text-white">
      <CampaignLegalNotice />
      <div className="relative">
        <HeroNavigation />
        <HeroSection />
      </div>
      <HistorySection />
      <LeadershipSection />
      <RegionSection />
      <OpportunitiesSection />
      <InteriorWorkSection />
      <WomenSection />
      <ResponsibilitySection />
      <ContactSection />
      <CampaignLegalNotice as="footer" />
    </main>
  );
}
