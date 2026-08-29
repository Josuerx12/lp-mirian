import Image from "next/image";
import { leadershipCards } from "@/data/leadership";

export function LeadershipSection() {
  return (
    <section
      className="relative z-50 overflow-visible bg-[#CD147C] px-5 py-24 md:px-8 md:py-28"
      id="experiência"
    >
      <Image
        alt="Mirian é força do interior"
        className="pointer-events-none absolute -right-7 -top-20 z-20 hidden w-[270px] rotate-[-7deg] md:block"
        height={4022}
        src="/assets/sticker.png"
        width={4096}
      />
      <Image
        alt="Nossa região tem voz"
        className="pointer-events-none absolute bottom-125 left-0 hidden w-[245px] rotate-[7deg] md:block"
        height={4045}
        src="/assets/sticker2.png"
        width={4096}
      />

      <div
        className="relative z-10 mx-auto max-w-7xl text-center"
        data-aos="fade-up"
      >
        <h2 className="mx-auto w-full font-heading text-[3.15rem] leading-[0.9] font-black tracking-[-0.035em] md:w-[720px]">
          <span className="block md:origin-center md:scale-x-[0.76] md:whitespace-nowrap md:text-[4.25rem]">
            Quem já governou conhece o
          </span>
          <span className="block md:text-[4.25rem]">peso de cada decisão.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[520px] text-[1.08rem] leading-[1.25] font-extrabold md:text-[1.25rem]">
          Entre 2013 e 2016, Mirian foi prefeita de Porciúncula.
        </p>
        <p className="mx-auto mt-7 max-w-[510px] text-[0.95rem] leading-[1.22] md:text-[1rem]">
          Foi nesse período que conheceu, na prática, a responsabilidade de
          administrar uma cidade, definir prioridades e tomar decisões que
          chegam diretamente à vida das pessoas.
        </p>
        <p className="mt-5 text-[0.95rem]">Durante sua gestão:</p>

        <div className="mx-auto mt-6 grid max-w-[858px] gap-1.5 md:grid-cols-6">
          {leadershipCards.map((card, index) => {
            const Icon = card.icon;
            const desktopPlacement =
              index === 3
                ? "md:col-start-2"
                : index === 4
                  ? "md:col-start-4"
                  : "";

            return (
              <article
                className={`min-h-[215px] rounded-xl p-7 text-left md:col-span-2 md:min-h-0 md:aspect-[282/305] ${desktopPlacement} ${
                  card.tone === "navy"
                    ? "bg-[#233b91] text-white"
                    : "bg-[#83b1d4] text-[#20398a]"
                }`}
                key={card.title}
              >
                <Icon className="mb-7 size-12" strokeWidth={1.55} />
                <h3 className="text-[1.15rem] font-extrabold">{card.title}</h3>
                <p className="mt-3 text-[0.91rem] leading-[1.2]">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-15 flex max-w-[815px] items-start text-left">
          <span
            aria-hidden="true"
            className="hidden w-[165px] shrink-0 font-heading text-[13rem] leading-[0.5] font-black tracking-[-0.08em] text-white/25 md:block"
          >
            “
          </span>
          <div className="min-w-0 flex-1">
            <blockquote className="font-heading text-[3.5rem] leading-[0.92] font-black tracking-[-0.035em] text-white/35 md:text-[4.3rem]">
              Governar me ensinou que por trás de cada decisão existe uma pessoa
              esperando uma resposta.
            </blockquote>
            <p className="mt-5 font-body text-[1.12rem] font-extrabold text-white">
              Mirian conhece a responsabilidade de fazer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
