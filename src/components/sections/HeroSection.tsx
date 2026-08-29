import Image from "next/image";
import { CampaignButton } from "@/components/ui/CampaignButton";

export function HeroSection() {
  return (
    <section
      className="relative pt-60 pb-10 md:pt-40 md:pb-60 bg-[url('/assets/mobile/BG1.webp')] bg-cover bg-center md:bg-[url('/assets/web/BG1.webp')] overflow-hidden"
      id="início"
    >
      <article className="max-w-7xl mt-60 mx-auto">
        <div className="relative px-6 md:px-0 text-center max-w-159.7 md:translate-x-0 md:text-left">
          <Image
            alt="Deputada Estadual Mirian Porto 55333"
            className="h-auto w-full max-w-160.75"
            height={240}
            priority
            src="/assets/logo2.png"
            width={639}
          />

          <h1 className="mt-4 w-full text-center font-heading text-[2.55rem] leading-[0.9] font-black tracking-[-0.035em] text-white md:mt-3 md:w-[142%] md:text-left md:text-[3.1rem]">
            <span className="block origin-center scale-x-[0.95] whitespace-nowrap md:origin-left md:scale-x-[0.74]">
              Nossa terra tem{" "}
              <em className="not-italic text-[#e56ac4]">força.</em>
            </span>
            <span className="block origin-center scale-x-[0.74] whitespace-nowrap md:origin-left">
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

      <div className="absolute hidden md:block inset-x-0 -bottom-6 z-10 h-[8%] bg-[#1C3183] [clip-path:polygon(0_0,50%_78%,100%_0,100%_100%,0_100%)] md:h-[9.5%]" />
    </section>
  );
}
