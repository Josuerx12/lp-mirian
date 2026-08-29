import { opportunities } from "@/data/opportunities";
import { OpportunityCard } from "@/components/ui/OpportunityCard";
import { CampaignButton } from "@/components/ui/CampaignButton";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function OpportunitiesSection() {
  return (
    <section
      className="bg-[#cd147c] relative px-5 py-20 text-white md:px-8 md:py-24"
      id="propostas"
    >
      <SectionDivider color="pink" position="top" inverted />
      <SectionDivider
        color="pink"
        position="bottom"
        inverted
        className="rotate-180 -bottom-16"
      />
      <div className="mx-auto max-w-7xl" data-aos="fade-up">
        <h2 className="mx-auto max-w-204.75 text-center font-heading text-3xl font-extrabold tracking-[-0.035em] md:text-6xl">
          Experiência para defender
          <span className="block font-medium">
            aquilo que realmente importa.
          </span>
        </h2>

        <div className="mx-auto mt-12 flex max-w-[860px] flex-col gap-5">
          {opportunities.map((opportunity, index) => (
            <OpportunityCard
              index={index}
              key={opportunity.title}
              opportunity={opportunity}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <CampaignButton
            className="mx-auto mt-12 flex w-full max-w-[460px] text-[1rem]"
            href="#contato"
          >
            Conheça nossas propostas
          </CampaignButton>
        </div>
      </div>
    </section>
  );
}
