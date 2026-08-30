import type { LucideIcon } from "lucide-react";
import {
  Building2,
  ClipboardCheck,
  GraduationCap,
  HeartPulse,
  Landmark,
} from "lucide-react";

export type LeadershipCard = {
  title: string;
  description: string;
  icon: string;
  tone: "navy" | "blue";
};

export const leadershipCards: LeadershipCard[] = [
  {
    title: "Educação",
    description:
      "Escolas receberam reformas, melhorias estruturais, mobiliário e climatização.",
    icon: "/assets/icons/education.svg",
    tone: "navy",
  },
  {
    title: "Saúde",
    description:
      "Unidades de saúde foram reformadas e equipes de atendimento ampliadas.",
    icon: "/assets/icons/health.svg",
    tone: "blue",
  },
  {
    title: "Servidor Público",
    description:
      "A gestão trabalhou pela valorização dos servidores e pelo reconhecimento de direitos.",
    icon: "/assets/icons/public-server.svg",
    tone: "navy",
  },
  {
    title: "Estrutura",
    description:
      "O município recebeu novos veículos e investimentos para melhorar diferentes serviços públicos.",
    icon: "/assets/icons/structure.svg",
    tone: "blue",
  },
  {
    title: "Cultura",
    description:
      "A cultura e o artesanato local também receberam atenção e valorização.",
    icon: "/assets/icons/culture.svg",
    tone: "navy",
  },
];
