export type Opportunity = {
  description: string;
  image: string;
  title: string;
};

export const opportunities: Opportunity[] = [
  {
    title: "Saúde mais perto das pessoas",
    description:
      "Fortalecer a saúde regional, buscar recursos para os municípios e ampliar o acesso a exames, especialistas e atendimento.",
    image: "/assets/oportunities/1.png",
  },
  {
    title: "Educação que gera oportunidade",
    description:
      "Defender qualificação profissional, formação para os jovens e oportunidades conectadas às vocações econômicas da nossa região.",
    image: "/assets/oportunities/2.png",
  },
  {
    title: "Força para quem produz",
    description:
      "Valorizar o agronegócio, a agricultura familiar, a cafeicultura e os produtores rurais que movimentam a economia do interior.",
    image: "/assets/oportunities/3.png",
  },
  {
    title: "Mais oportunidades para as mulheres",
    description:
      "Fortalecer políticas de qualificação, empreendedorismo, autonomia, saúde, proteção e participação das mulheres.",
    image: "/assets/oportunities/4.png",
  },
  {
    title: "Desenvolvimento para o interior",
    description:
      "Buscar investimentos, infraestrutura e oportunidades para que nossas cidades cresçam, gerem emprego e fortaleçam suas vocações.",
    image: "/assets/oportunities/5.jpg",
  },
];
