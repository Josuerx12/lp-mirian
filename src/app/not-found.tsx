import Link from "next/link";
import { CampaignLegalNotice } from "@/components/ui/CampaignLegalNotice";
import { CandidateMark } from "@/components/ui/CandidateMark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[linear-gradient(145deg,#c62b78_0%,#a31e7d_48%,#1c3183_100%)] font-body text-white">
      <CampaignLegalNotice />

      <header className="px-5 py-6 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Link aria-label="Voltar para a página inicial" href="/">
            <CandidateMark className="h-auto w-28 md:w-36" />
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-14 text-center md:px-8">
        <div className="max-w-3xl">
          <p
            aria-hidden="true"
            className="font-tusker-6800 text-[9rem] leading-[0.75] text-white/15 md:text-[15rem]"
          >
            404
          </p>
          <h1 className="mt-8 font-tusker-5800 text-[3.25rem] leading-[0.95] md:text-6xl">
            Página não encontrada.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-[1.5] text-white/85 md:text-[1.12rem]">
            O endereço acessado pode estar incorreto ou a página pode ter sido
            movida.
          </p>
          <Link
            className="mt-9 inline-flex min-h-14 items-center justify-center rounded-full bg-[#e56ac4] px-8 font-extrabold text-[#1c3183] transition-transform hover:scale-[1.03]"
            href="/"
          >
            Voltar para a página inicial
          </Link>
        </div>
      </main>

      <CampaignLegalNotice as="footer" />
    </div>
  );
}
