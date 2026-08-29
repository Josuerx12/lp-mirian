import Image from "next/image";
import { BriefcaseBusiness } from "lucide-react";
import { CampaignButton } from "@/components/ui/CampaignButton";

export function HistorySection() {
  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(180deg,#1C3183_0%,#39328b_43%,#CD147C_100%)] px-5 pb-20 pt-20 md:px-8 md:pb-24 md:pt-20"
      id="mirian"
    >
      <div className="mx-auto max-w-7xl font-body" data-aos="fade-up">
        <h2 className="mx-auto max-w-[704px] w-full text-center font-heading text-[3rem] leading-[0.9] font-black tracking-[-0.035em] text-white md:text-[5.25rem]">
          <span className="block md:origin-center md:scale-x-[0.92] md:whitespace-nowrap">
            Uma história construída
          </span>
          <span className="block font-bold">no interior.</span>
        </h2>

        <div className="mx-auto mt-10 grid w-full gap-8 md:mt-10 md:grid-cols-[650px_minmax(0,1fr)] md:gap-5">
          <Image
            alt="Igreja Matriz de Porciúncula"
            className="aspect-square max-w-178 max-h-153.25 h-full w-full rounded-2xl object-cover"
            height={613}
            src="/assets/igreja.png"
            width={712}
          />

          <div className="max-w-[579px] text-[0.96rem] leading-[1.2] text-white md:pt-6 md:text-[1.5rem] md:leading-[1.15]">
            <h3 className="mb-5 font-body text-[1.2rem] leading-[1.15] font-extrabold md:mb-7 md:text-[2rem]">
              Mirian Porto chegou a Porciúncula ainda criança.
            </h3>
            <div className="space-y-5 md:space-y-7">
              <p>
                Foi aqui que cresceu, construiu suas raízes e aprendeu dentro de
                casa valores que carrega até hoje: trabalho, respeito, fé,
                responsabilidade e amor pela família.
              </p>
              <p>
                No Bazar Porciúncula, construído com muito esforço pelos seus
                pais, teve desde cedo contato com o trabalho e aprendeu que
                nenhuma conquista acontece sem dedicação.
              </p>
              <p>
                Aos 14 anos, foi para o Rio de Janeiro estudar. Seus pais
                batalharam para poder proporcionar aos filhos educação e
                oportunidade para construir um futuro melhor.
              </p>
              <p>
                Mirian cresceu, formou-se em Psicologia, tornou-se empresária,
                mãe e construiu sua própria trajetória.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-13 max-w-[455px] rounded-[1.7rem] bg-[#79176a] px-8 pb-6 pt-9 text-center">
          <span className="mx-auto -mt-14 grid size-13 place-items-center rounded-full bg-[#c43c89] text-white ring-4 ring-[#73166a]">
            <BriefcaseBusiness size={25} strokeWidth={1.5} />
          </span>
          <p className="mt-4 text-[1.05rem] leading-[1.25] font-extrabold md:text-[1.16rem]">
            Até que a política também passou a fazer parte da sua história.
          </p>
        </div>

        <p className="mx-auto mt-12 max-w-[828px] text-center font-heading text-[3.2rem] leading-[0.91] font-black tracking-[-0.03em] text-white/45 md:text-[4.05rem]">
          Filha do interior. Psicóloga. Empresária. Mãe. Ex-prefeita.
        </p>
      </div>
      <div className="flex justify-center">
        <CampaignButton
          className="mx-auto mt-8 flex w-full max-w-[485px] text-[1.06rem]"
          href="#experiência"
        >
          Continue conhecendo essa história
        </CampaignButton>
      </div>
    </section>
  );
}
