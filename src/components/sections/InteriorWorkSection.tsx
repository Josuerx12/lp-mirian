import Image from "next/image";

export function InteriorWorkSection() {
  return (
    <section
      className="relative isolate flex items-center overflow-hidden bg-[#071a55] bg-[url('/assets/mobile/BG6.webp')] bg-cover bg-center px-5 py-20 font-body text-white md:bg-[url('/assets/web/BG6.webp')] md:px-8 md:py-24 lg:min-h-screen lg:py-0"
      id="interior"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div
          className="mx-auto grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:pt-[5%] xl:gap-16"
          data-aos="fade-up"
        >
          <div className="max-w-[640px]">
            <h2 className="font-tusker-4500 text-[clamp(2.65rem,13vw,3.2rem)] leading-[1.05] text-white md:text-6xl md:leading-[1.05]">
              <span className="block xl:whitespace-nowrap">
                O interior trabalha antes
              </span>
              <span className="block xl:whitespace-nowrap">
                mesmo <b className="font-tusker-5800">do sol nascer.</b>
              </span>
            </h2>

            <div className="mt-7 space-y-6 text-[1rem] leading-[1.28] md:text-[1.18rem]">
              <p>
                Nossa região tem produtor no campo, café sendo cultivado,
                comércio abrindo cedo, profissionais da saúde cuidando das
                pessoas, professores formando novas gerações, mulheres
                empreendendo e jovens procurando oportunidades para construir
                seu futuro.
              </p>

              <p>
                O Norte e Noroeste produzem, trabalham, empreendem e ajudam o
                Estado do Rio de Janeiro a crescer. Não somos pequenos em
                importância.
              </p>
            </div>

            <p className="mt-7 text-[1.2rem] leading-[1.28] font-extrabold text-[#7caed0] md:text-[1.55rem]">
              Nossa terra tem potencial.
              <span className="block">Nossa gente tem valor.</span>
              <span className="block">
                Nosso interior precisa estar presente
              </span>
              <span className="block">onde as decisões são tomadas.</span>
            </p>
          </div>

          <Image
            alt="Norte e Noroeste com Mirian 55333"
            className="mx-auto h-auto w-full max-w-[610px]"
            height={559}
            sizes="(min-width: 768px) 610px, calc(100vw - 40px)"
            src="/assets/sticker4.png"
            width={610}
          />
        </div>
      </div>
    </section>
  );
}
