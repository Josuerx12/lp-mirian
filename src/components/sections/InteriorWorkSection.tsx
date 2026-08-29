import Image from "next/image";

export function InteriorWorkSection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#071a55] bg-[url('/assets/mobile/BG6.webp')] bg-cover bg-center px-5 py-20 font-body text-white md:bg-[url('/assets/web/BG6.webp')] md:px-8 md:py-24 flex items-center lg:min-h-screen lg:py-0"
      id="interior"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div
          className="mx-auto grid items-center gap-14 md:grid-cols-[1fr_1.05fr] md:gap-16 lg:pt-[5%]"
          data-aos="fade-up"
        >
          <div className="max-w-[640px]">
            <h2 className="font-heading text-[3.2rem] leading-[0.98] font-black tracking-[-0.035em] text-white md:text-[4rem] md:leading-[1.05]">
              <span className="block origin-left scale-x-[0.84] whitespace-nowrap md:scale-x-[0.92]">
                O interior trabalha antes
              </span>
              <span className="block origin-left scale-x-[0.84] whitespace-nowrap md:scale-x-[0.92]">
                mesmo do sol nascer.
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
