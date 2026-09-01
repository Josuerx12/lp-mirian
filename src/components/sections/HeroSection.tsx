import Image from "next/image";
import { CampaignButton } from "@/components/ui/CampaignButton";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function HeroSection() {
  return (
    <section
      className="relative pt-60 pb-10 md:pt-40 md:pb-60 bg-[url('/assets/mobile/BG1.webp')] bg-cover bg-center md:bg-[url('/assets/web/BG1.webp')] overflow-hidden"
      id="início"
    >
      <article className="mx-auto mt-60 max-w-7xl" data-aos="fade-up">
        <div className="relative px-6 md:px-0 text-center max-w-159.7 md:translate-x-0 md:text-left">
          <Image
            alt="Deputada Estadual Mirian Porto 55333"
            className="h-auto w-full max-w-160.75"
            height={240}
            priority
            src="/assets/logo2.png"
            width={639}
          />

          <h1 className="mt-4 w-full text-center text-[2.55rem] font-black leading-11 text-white md:mt-3 md:w-[142%] md:text-left md:text-6xl md:leading-20">
            <span className="block origin-center scale-x-[0.95] font-tusker-6800 md:origin-left md:scale-x-[0.74] md:whitespace-nowrap">
              Nossa terra tem{" "}
              <em className="not-italic text-[#e56ac4]">força.</em>
            </span>
            <span className="block origin-center scale-x-[0.74] font-tusker-5500 md:origin-left md:whitespace-nowrap">
              Experiência de quem já fez.
            </span>
          </h1>

          <div className="mt-6 space-y-0.5 text-[1.05rem] leading-[1.2] text-white md:mt-8 md:text-[1.16rem]">
            <p>
              Mulher do <b>interior.</b>
            </p>
            <p>
              <b>Experiência</b> de quem já fez.
            </p>
            <p>
              Compromisso para fazer <b>ainda mais.</b>
            </p>
          </div>
          <p className="mt-6 text-[1rem] leading-tight text-white md:mt-7 md:text-[1.15rem]">
            <b>Porciúncula</b> <span aria-hidden="true">|</span> Norte e
            Noroeste Fluminense
          </p>
          <CampaignButton
            className="mt-6 max-w-135 w-full text-[1.06rem] md:mt-7"
            href="#mirian"
          >
            Conheça Mirian
          </CampaignButton>
        </div>
      </article>

      <SectionDivider color="blue" position="bottom" />
    </section>
  );
}
