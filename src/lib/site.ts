const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mirianporto.com.br";

export const siteUrl = new URL(
  configuredSiteUrl.startsWith("http")
    ? configuredSiteUrl
    : `https://${configuredSiteUrl}`,
);

export const siteConfig = {
  name: "Mirian Porto 55333",
  legalName:
    "ELEIÇÃO 2026 MIRIAN MAGDA DE PAULA PORTO DEPUTADO ESTADUAL",
  title: "Mirian Porto 55333 | Deputada Estadual pelo Rio de Janeiro",
  description:
    "Mirian Porto 55333, candidata a Deputada Estadual pelo Rio de Janeiro. Conheça sua trajetória, experiência e propostas para o Norte e Noroeste Fluminense.",
  locale: "pt_BR",
  instagram: "https://www.instagram.com/mirianporto.rj/",
  whatsapp: "https://wa.me/5522999755333",
  cnpj: "68.411.390/0001-26",
} as const;
