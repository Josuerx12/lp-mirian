import { SectionDivider } from "../ui/SectionDivider";

export function ResponsibilitySection() {
  return (
    <section className="relative min-h-screen overflow-visible bg-[#d00c76] bg-[url('/assets/mobile/BG8.webp')] bg-[length:100%_auto] bg-top bg-no-repeat px-6 pb-20 font-body text-white md:min-h-[clamp(850px,68.75vw,1080px)] md:bg-[url('/assets/web/BG8.webp')] md:bg-cover md:px-8 md:pt-[7.5%] md:pb-16">
      <div
        className="mx-auto flex max-w-7xl flex-col items-center pt-[120%] md:pt-0"
        data-aos="fade-up"
      >
        <div className="w-full max-w-245.25 text-center">
          <h2 className="font-tusker-5800 text-[clamp(2.65rem,13vw,3.25rem)] leading-[1.05] md:text-6xl md:leading-20">
            <span className="block">Ela conhece nossa gente.</span>
            <span className="block md:hidden">
              Ela conhece a
              <br />
              responsabilidade de fazer.
            </span>
            <span className="hidden whitespace-nowrap font-tusker-4500 md:block">
              Ela conhece a responsabilidade de fazer.
            </span>
          </h2>

          <div className="mx-auto mt-7 max-w-245.25 text-[1rem] leading-[1.28] md:mt-8 md:text-[1.12rem]">
            <p className="font-extrabold">
              Mirian Porto é uma mulher do interior, filha de uma família
              trabalhadora, mãe, psicóloga e empresária.
            </p>

            <div className="mt-6 space-y-6 md:mt-7 md:space-y-7">
              <p>
                Já foi prefeita. Voltou à vida pública. Viveu vitórias,
                enfrentou dificuldades, aprendeu, amadureceu e recomeçou.
                <br />
                Agora, quer colocar toda essa experiência a serviço de uma
                região que merece ser mais ouvida, mais respeitada e mais
                presente nas decisões do Estado.
              </p>

              <p>
                Sua caminhada reúne aquilo que sempre esteve presente em sua
                história: trabalho, cuidado com as pessoas, responsabilidade e
                compromisso com o interior.
              </p>
            </div>
          </div>
        </div>

        <blockquote className="mt-11 flex w-full max-w-245.25 items-start justify-center gap-2 text-left font-heading text-white/20 md:mt-18 md:gap-5">
          <span
            aria-hidden="true"
            className="shrink-0 text-[8rem] leading-[0.82] font-black md:text-[11rem]"
          >
            “
          </span>
          <p className="max-w-245.25 font-tusker-5500 text-[clamp(2.5rem,12vw,3rem)] leading-[1.05] md:text-6xl md:leading-20">
            Não quero me afastar da nossa gente. Quero estar mais perto de onde
            as decisões que mudam a <br className="hidden md:block" />
            nossa vida são tomadas.
          </p>
        </blockquote>
      </div>
      <SectionDivider
        color="pink"
        position="bottom"
        inverted
        className="rotate-180 -bottom-16"
      />
    </section>
  );
}
