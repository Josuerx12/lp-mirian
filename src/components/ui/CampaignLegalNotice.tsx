type CampaignLegalNoticeProps = {
  as?: "aside" | "footer";
};

export function CampaignLegalNotice({
  as: Tag = "aside",
}: CampaignLegalNoticeProps) {
  return (
    <Tag
      aria-label="Informações legais da campanha"
      className="flex min-h-[66px] w-full items-center justify-center bg-[#1C3183] px-5 py-4 font-body text-[#FFFFFF]"
    >
      <p className="text-center text-[0.68rem] leading-[1.35] font-medium md:text-[1rem]">
        68.411.390/0001-26 - ELEICAO 2026 MIRIAN MAGDA DE PAULA PORTO
        DEPUTADO ESTADUAL
      </p>
    </Tag>
  );
}
