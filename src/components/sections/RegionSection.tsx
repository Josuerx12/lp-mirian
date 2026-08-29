import Image from "next/image";

export function RegionSection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#102c77] px-5 py-20 font-body md:px-8 md:pb-24 md:pt-24 lg:min-h-screen lg:py-0"
      id="nossa-região"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="object-cover md:hidden"
        fill
        sizes="100vw"
        src="/assets/mobile/BG4.webp"
      />
      <Image
        alt=""
        aria-hidden="true"
        className="hidden object-cover md:block"
        fill
        sizes="100vw"
        src="/assets/web/BG4.webp"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div
          className="mx-auto grid max-w-[900px] gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start md:gap-8 lg:pt-[7.4%]"
          data-aos="fade-up"
        >
          <figure className="relative mx-auto w-full max-w-[430px] pb-16 md:mx-0 md:pb-0">
            <Image
              alt="Vista aérea da Igreja Matriz e do centro de Porciúncula"
              className="aspect-[428/621] w-full rounded-[14px] object-cover object-top"
              height={1681}
              sizes="(min-width: 768px) 430px, calc(100vw - 40px)"
              src="/assets/porciuncula-city.png"
              width={935}
            />
            <Image
              alt="Eu sou 55333"
              className="absolute -bottom-1 left-1/2 h-auto w-[63%] -translate-x-1/2 md:-bottom-[13%] md:left-[52%] md:w-[61%]"
              height={2267}
              sizes="270px"
              src="/assets/sticker3.png"
              width={4096}
            />
          </figure>

          <div className="text-left text-[1rem] leading-[1.28] text-white md:pt-5 md:text-[1.03rem]">
            <h2 className="font-heading text-[3.3rem] leading-[0.9] font-black tracking-[-0.035em] text-white md:origin-left md:scale-x-[0.84] md:whitespace-nowrap md:text-[3.6rem]">
              Porciúncula é sua raiz.
            </h2>
            <p className="mt-4 text-[1.2rem] leading-tight font-extrabold md:text-[1.35rem]">
              O interior é uma causa maior.
            </p>

            <div className="mt-8 space-y-6">
              <p>
                A experiência de administrar uma cidade ensinou a Mirian que
                muitos dos problemas enfrentados pelos municípios pequenos não
                terminam dentro das suas divisas. Uma família precisa viajar
                para conseguir atendimento médico. Um produtor depende de boas
                estradas para escoar sua produção. Um jovem muitas vezes precisa
                deixar sua cidade para estudar ou encontrar trabalho.
                Prefeituras pequenas precisam de recursos, investimentos e
                presença junto ao Governo do Estado.
              </p>

              <p>
                É por isso que Mirian Porto disputa uma vaga de Deputada
                Estadual. Para levar à Assembleia Legislativa a experiência de
                quem conhece o interior por dentro e sabe que nossas cidades
                precisam estar mais próximas de onde as grandes decisões são
                tomadas.
              </p>
            </div>

            <p className="mt-6 text-[1.2rem] leading-[1.25] font-extrabold text-[#f35eb3] md:text-[1.35rem]">
              Cidade pequena não pode significar voz pequena.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
