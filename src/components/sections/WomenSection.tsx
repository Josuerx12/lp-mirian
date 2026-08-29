import Image from "next/image";
import { SectionDivider } from "@/components/ui/SectionDivider";

const womenHighlights = [
  "Mais oportunidade.",
  "Mais autonomia.",
  "Mais proteção.",
  "Mais voz para as mulheres.",
];

export function WomenSection() {
  return (
    <section
      className="relative z-10 min-h-screen overflow-visible bg-[#CD147C] px-5 py-17 font-body text-white md:px-8 md:py-17"
      id="mulheres"
    >
      <SectionDivider color="pink" position="top" inverted />
      <div className="mx-auto flex justify-center max-w-7xl">
        <div
          className="mx-auto grid items-start gap-10 md:grid-cols-[469px_minmax(0,1fr)] md:gap-10"
          data-aos="fade-up"
        >
          <figure className="relative mb-22 w-full md:mb-0">
            <div className="relative aspect-[469/684] overflow-hidden rounded-[18px]">
              <Image
                alt="Mirian Porto"
                className="scale-[1.32] object-cover object-center"
                fill
                priority={false}
                sizes="(min-width: 768px) 469px, calc(100vw - 40px)"
                src="/assets/profile/01.jpg"
              />
            </div>

            <Image
              alt="Mulheres com Mirian 55333"
              className="absolute -bottom-[102px] -left-[120px] z-10 h-auto w-[330px] max-w-none max-md:-bottom-20 max-md:-left-5 max-md:w-[72%]"
              height={2407}
              sizes="330px"
              src="/assets/sticker5.png"
              width={4096}
            />
          </figure>

          <div className="pt-5 md:pt-7">
            <h2 className="font-heading text-[3.25rem] leading-[1.02] font-black tracking-[-0.035em] text-white md:text-[4rem]">
              <span className="block origin-left scale-x-[0.84] whitespace-nowrap md:scale-x-[0.86]">
                Uma mulher do interior
              </span>
              <span className="block origin-left scale-x-[0.84] whitespace-nowrap md:scale-x-[0.86]">
                sabe <b className="font-bold">quantas batalhas</b>
              </span>
              <span className="block origin-left scale-x-[0.84] whitespace-nowrap md:scale-x-[0.86]">
                existem por trás de cada
              </span>
              <span className="block origin-left scale-x-[0.84] whitespace-nowrap md:scale-x-[0.86]">
                conquista.
              </span>
            </h2>

            <p className="mt-6 max-w-[455px] text-[1rem] leading-[1.28] md:text-[1.12rem]">
              Mirian é mãe, psicóloga, empresária, ex-prefeita e uma mulher que
              conhece de perto os desafios de construir seu espaço e assumir
              responsabilidades. Sua trajetória reforçou uma convicção: mulheres
              precisam encontrar mais oportunidades para crescer, empreender,
              trabalhar, cuidar da própria saúde, conquistar autonomia e
              participar dos espaços onde decisões são tomadas.
            </p>

            <ul className="mt-6 space-y-1 text-[1.2rem] leading-[1.12] font-extrabold text-[#e56ab5] md:text-[1.55rem]">
              {womenHighlights.map((highlight) => (
                <li className="w-fit" key={highlight}>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
