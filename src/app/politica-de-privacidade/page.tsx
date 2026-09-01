import type { Metadata } from "next";
import Link from "next/link";
import { CampaignLegalNotice } from "@/components/ui/CampaignLegalNotice";
import { CandidateMark } from "@/components/ui/CandidateMark";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Saiba como o site oficial de Mirian Porto trata dados pessoais e conheça seus direitos conforme a Lei Geral de Proteção de Dados.",
  alternates: {
    canonical: "/politica-de-privacidade",
    languages: {
      "pt-BR": "/politica-de-privacidade",
    },
  },
  openGraph: {
    title: `Política de Privacidade | ${siteConfig.name}`,
    description:
      "Informações sobre privacidade, tratamento de dados pessoais e direitos dos titulares no site oficial de Mirian Porto.",
    url: "/politica-de-privacidade",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: `Política de Privacidade | ${siteConfig.name}`,
    description:
      "Informações sobre privacidade, tratamento de dados pessoais e direitos dos titulares no site oficial de Mirian Porto.",
  },
};

const sectionClassName = "space-y-4";
const headingClassName =
  "font-tusker-5500 text-[2rem] leading-[1.05] text-[#1c3183] md:text-[2.45rem]";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f9f5f8] font-body text-[#25212a]">
      <CampaignLegalNotice />

      <header className="bg-[#c62b78] px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5">
          <Link aria-label="Voltar para a página inicial" href="/">
            <CandidateMark className="h-auto w-28 md:w-36" />
          </Link>
          <Link
            className="rounded-full bg-[#233b91] px-5 py-3 text-center text-sm font-bold text-white! transition-colors hover:bg-[#1c307c]"
            href="/"
          >
            Voltar ao início
          </Link>
        </div>
      </header>

      <main className="px-5 py-14 md:px-8 md:py-20">
        <article className="mx-auto max-w-4xl rounded-[2rem] bg-white px-6 py-10 shadow-[0_20px_60px_rgba(65,24,68,0.08)] md:px-14 md:py-14">
          <header className="border-b border-[#c62b78]/20 pb-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#c62b78]">
              Privacidade e proteção de dados
            </p>
            <h1 className="mt-3 font-tusker-5800 text-[3rem] leading-[0.98] text-[#1c3183] md:text-6xl">
              Política de Privacidade
            </h1>
            <p className="mt-5 text-sm text-[#5d5661]">
              Última atualização:{" "}
              <time dateTime="2026-08-31">31 de agosto de 2026</time>.
            </p>
          </header>

          <div className="mt-10 space-y-10 text-[1rem] leading-[1.65] md:text-[1.05rem]">
            <section className={sectionClassName}>
              <h2 className={headingClassName}>1. Sobre esta Política</h2>
              <p>
                Esta Política explica, de forma clara e transparente, como os
                dados pessoais podem ser tratados durante o acesso ao site
                oficial de Mirian Porto, em conformidade com a Lei nº
                13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD).
              </p>
              <p>
                Ao navegar neste site, você pode consultar informações sobre a
                candidata, sua trajetória e suas propostas sem realizar cadastro
                e sem fornecer diretamente dados pessoais por formulários.
              </p>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>2. Controlador dos dados</h2>
              <p>
                O controlador responsável pelo tratamento de dados relacionado a
                este site é <strong>{siteConfig.legalName}</strong>, inscrito no
                CNPJ sob o nº <strong>{siteConfig.cnpj}</strong>.
              </p>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>
                3. Dados que podem ser tratados
              </h2>
              <p>
                Durante a navegação, a infraestrutura de hospedagem pode gerar
                registros técnicos, como endereço IP, data e horário do acesso,
                tipo de navegador, dispositivo, sistema operacional, páginas
                acessadas e informações necessárias à segurança e ao correto
                funcionamento do site.
              </p>
              <p>
                Caso você escolha entrar em contato por WhatsApp ou Instagram,
                os dados enviados voluntariamente serão tratados no contexto do
                atendimento solicitado e também estarão sujeitos às políticas
                dessas plataformas. Recomendamos que informações pessoais
                sensíveis sejam compartilhadas apenas quando estritamente
                necessário.
              </p>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>
                4. Finalidades e bases legais
              </h2>
              <p>Os dados podem ser tratados para:</p>
              <ul className="list-disc space-y-2 pl-6 marker:text-[#c62b78]">
                <li>
                  disponibilizar, manter e melhorar o funcionamento do site;
                </li>
                <li>prevenir fraudes, abusos e incidentes de segurança;</li>
                <li>responder a contatos e solicitações do titular;</li>
                <li>
                  cumprir obrigações legais, regulatórias ou ordens de
                  autoridades;
                </li>
                <li>resguardar o exercício regular de direitos.</li>
              </ul>
              <p>
                Conforme a situação, o tratamento poderá se fundamentar no
                cumprimento de obrigação legal ou regulatória, no legítimo
                interesse, no exercício regular de direitos ou no consentimento,
                quando ele for exigido.
              </p>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>
                5. Cookies e tecnologias semelhantes
              </h2>
              <p>
                Este site não utiliza, atualmente, cookies de publicidade,
                rastreamento comportamental ou ferramentas próprias de
                analytics. A infraestrutura técnica poderá utilizar recursos
                estritamente necessários para segurança, entrega e funcionamento
                das páginas.
              </p>
              <p>
                Links para serviços externos, como WhatsApp e Instagram, somente
                transferem sua navegação para essas plataformas após o clique.
                Cada serviço possui suas próprias regras de privacidade e
                cookies.
              </p>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>6. Compartilhamento de dados</h2>
              <p>
                Dados técnicos podem ser tratados por fornecedores essenciais de
                hospedagem, infraestrutura e segurança, sempre de acordo com a
                finalidade do serviço. Também poderá ocorrer compartilhamento
                para cumprimento de obrigação legal, ordem judicial ou
                solicitação de autoridade competente.
              </p>
              <p>
                A campanha não comercializa dados pessoais. Plataformas externas
                podem realizar transferências internacionais conforme suas
                próprias políticas e os mecanismos previstos na legislação
                aplicável.
              </p>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>7. Retenção e segurança</h2>
              <p>
                Os dados serão mantidos somente pelo período necessário para
                cumprir as finalidades informadas, obrigações legais ou
                resguardar direitos. São adotadas medidas técnicas e
                administrativas razoáveis para reduzir riscos de acesso não
                autorizado, perda, alteração ou divulgação indevida.
              </p>
              <p>
                Nenhum ambiente digital é completamente isento de riscos. Em
                caso de incidente relevante, serão adotadas as providências
                exigidas pela legislação aplicável.
              </p>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>8. Direitos dos titulares</h2>
              <p>Nos termos da LGPD, você pode solicitar, quando aplicável:</p>
              <ul className="list-disc space-y-2 pl-6 marker:text-[#c62b78]">
                <li>
                  confirmação da existência de tratamento e acesso aos dados;
                </li>
                <li>
                  correção de dados incompletos, inexatos ou desatualizados;
                </li>
                <li>
                  anonimização, bloqueio ou eliminação de dados irregulares;
                </li>
                <li>informações sobre compartilhamento de dados;</li>
                <li>portabilidade, observada a regulamentação aplicável;</li>
                <li>
                  revogação do consentimento e eliminação dos dados tratados com
                  base nele;
                </li>
                <li>
                  oposição ao tratamento realizado em desconformidade com a
                  LGPD.
                </li>
              </ul>
              <p>
                A identidade do solicitante poderá ser verificada para proteger
                os dados contra pedidos fraudulentos. O exercício dos direitos é
                gratuito, ressalvadas as hipóteses previstas em lei.
              </p>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>9. Contato sobre privacidade</h2>
              <p>
                Para esclarecer dúvidas ou exercer seus direitos, entre em
                contato com a campanha pelo WhatsApp:
              </p>
              <a
                className="inline-flex rounded-full bg-[#233b91] px-6 py-3 font-bold text-white! transition-colors hover:bg-[#1c307c]"
                href={siteConfig.whatsapp}
                rel="noreferrer"
                target="_blank"
              >
                Falar com a campanha no WhatsApp
              </a>
            </section>

            <section className={sectionClassName}>
              <h2 className={headingClassName}>
                10. Alterações desta Política
              </h2>
              <p>
                Esta Política poderá ser atualizada para refletir mudanças no
                site, nos serviços ou na legislação. A versão vigente e sua data
                de atualização estarão sempre disponíveis nesta página.
              </p>
            </section>
          </div>
        </article>
      </main>

      <CampaignLegalNotice as="footer" />
    </div>
  );
}
