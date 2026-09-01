import type { Metadata } from "next";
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
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      url: siteUrl.toString(),
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteUrl}#mirian-porto` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}#mirian-porto`,
      name: "Mirian Porto",
      alternateName: "Mirian Magda de Paula Porto",
      url: siteUrl.toString(),
      image: new URL("/assets/profile/01.jpg", siteUrl).toString(),
      jobTitle: "Candidata a Deputada Estadual pelo Rio de Janeiro",
      affiliation: {
        "@type": "Organization",
        name: "Partido Social Democrático (PSD)",
      },
      homeLocation: {
        "@type": "Place",
        name: "Porciúncula, Rio de Janeiro, Brasil",
      },
      sameAs: [siteConfig.instagram],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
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
    </>
  );
}
