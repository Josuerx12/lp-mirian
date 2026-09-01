type CampaignLegalNoticeProps = {
  as?: "aside" | "footer";
};

export function CampaignLegalNotice({
  as: Tag = "aside",
}: CampaignLegalNoticeProps) {
  return (
    <Tag
      aria-label="Informações legais da campanha"
      className="flex min-h-[66px] w-full flex-col items-center justify-center gap-2 bg-[#1C3183] px-5 py-4 font-body text-[#FFFFFF]"
    >
      <p className="text-center text-[0.68rem] leading-[1.35] font-medium md:text-[1rem]">
        68.411.390/0001-26 - ELEICAO 2026 MIRIAN MAGDA DE PAULA PORTO
        DEPUTADO ESTADUAL
      </p>
      {Tag === "footer" ? (
        <a
          className="text-[0.72rem] underline decoration-white/50 underline-offset-4 transition-opacity hover:opacity-75 md:text-[0.82rem]"
          href="/politica-de-privacidade"
        >
          Política de Privacidade
        </a>
      ) : null}
    </Tag>
  );
}
