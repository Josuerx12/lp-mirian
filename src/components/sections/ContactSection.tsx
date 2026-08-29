import Image from "next/image";

const contactActions = [
  {
    label: "Acompanhe no Instagram",
    href: "https://www.instagram.com/mirianporto.rj/",
    className: "bg-[#b72e84] hover:bg-[#a82677]",
    icon: "/assets/icons/insta.svg",
  },
  {
    label: "Fale com a campanha no WhatsApp",
    href: "https://wa.me/",
    className: "bg-[#26388d] hover:bg-[#1f307d]",
    icon: "/assets/icons/wpp.svg",
  },
] as const;

export function ContactSection() {
  return (
    <section
      className="bg-white px-5 py-16 font-body text-[#171717] md:px-8 md:pt-28 md:pb-20"
      id="contato"
    >
      <div className="mx-auto max-w-[940px]">
        <div
          className="grid items-center gap-10 md:grid-cols-[330px_minmax(0,1fr)] md:gap-[76px]"
          data-aos="fade-up"
        >
          <Image
            alt="Deputada Estadual Mirian Porto 55333"
            className="mx-auto h-auto w-full max-w-[310px]"
            height={3524}
            sizes="310px"
            src="/assets/vote-card.png"
            width={4096}
          />

          <div className="text-center md:text-left">
            <h2 className="font-heading text-[3.2rem] leading-[0.94] font-black tracking-[-0.035em] text-[#b72e84] md:text-[3.45rem]">
              Nossa terra tem força.
            </h2>
            <p className="mt-4 font-heading text-[2.45rem] leading-[0.96] font-black tracking-[-0.025em] text-[#1c3183] md:text-[2.65rem]">
              Agora precisa transformar essa
              <br className="hidden md:block" /> força em mais representação.
            </p>
          </div>
        </div>

        <div className="mt-14 h-px w-full bg-[#c85498]" />

        <div
          className="mt-12 grid items-center gap-9 md:grid-cols-[minmax(0,1fr)_468px] md:gap-12 md:px-4"
          data-aos="fade-up"
        >
          <p className="mx-auto max-w-[390px] text-center text-[1rem] leading-[1.3] md:mx-0 md:text-left md:text-[1.12rem]">
            <strong className="font-extrabold">Acompanhe a campanha,</strong>{" "}
            conheça nossas propostas e participe dessa caminhada.
          </p>

          <div className="flex flex-col gap-3.5">
            {contactActions.map((action) => (
              <a
                className={`flex min-h-17 items-center justify-center gap-3 rounded-full px-6 text-center text-[1rem] font-extrabold text-white transition-colors md:text-[1.12rem] ${action.className}`}
                href={action.href}
                key={action.label}
                rel="noreferrer"
                target="_blank"
              >
                <Image
                  alt=""
                  aria-hidden="true"
                  className="size-7 shrink-0 object-contain"
                  height={34}
                  src={action.icon}
                  width={34}
                />
                <span className="text-white">{action.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
