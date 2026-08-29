import Image from "next/image";
import type { Opportunity } from "@/data/opportunities";

type OpportunityCardProps = {
  index: number;
  opportunity: Opportunity;
};

export function OpportunityCard({
  index,
  opportunity,
}: OpportunityCardProps) {
  const imageFirst = index % 2 !== 0;

  const content = (
    <div className="flex min-w-0 flex-col justify-center px-5 py-6 md:px-8 md:py-5">
      <h3 className="font-body text-[1.08rem] leading-[1.15] font-extrabold text-[#17347e] md:text-[1.25rem]">
        {opportunity.title}
      </h3>
      <p className="mt-4 font-body text-[0.88rem] leading-[1.22] text-[#11183c] md:text-[0.98rem]">
        {opportunity.description}
      </p>
    </div>
  );

  const picture = (
    <div className="p-3 md:p-5">
      <Image
        alt={opportunity.title}
        className="aspect-[3/2] h-full w-full rounded-xl object-cover"
        height={900}
        sizes="(min-width: 768px) 390px, calc(100vw - 64px)"
        src={opportunity.image}
        width={1200}
      />
    </div>
  );

  return (
    <article className="grid overflow-hidden rounded-2xl border-l-[3px] border-[#17347e] bg-white shadow-sm md:min-h-[245px] md:grid-cols-2">
      {imageFirst ? (
        <>
          {picture}
          {content}
        </>
      ) : (
        <>
          {content}
          {picture}
        </>
      )}
    </article>
  );
}
