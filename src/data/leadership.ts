import type { LucideIcon } from "lucide-react";
import { Building2, ClipboardCheck, GraduationCap, HeartPulse, Landmark } from "lucide-react";

export type LeadershipCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "navy" | "blue";
};

export const leadershipCards: LeadershipCard[] = [
  {
    title: "Educação",
    description: "Escolas receberam reformas, melhorias estruturais, mobiliário e climatização.",
    icon: GraduationCap,
    tone: "navy",
  },
  {
    title: "Saúde",
    description: "Unidades de saúde foram reformadas e equipes de atendimento ampliadas.",
    icon: HeartPulse,
    tone: "blue",
  },
  {
    title: "Servidor Público",
    description: "A gestão trabalhou pela valorização dos servidores e pelo reconhecimento de direitos.",
    icon: ClipboardCheck,
    tone: "navy",
  },
  {
    title: "Estrutura",
    description: "O município recebeu novos veículos e investimentos para melhorar diferentes serviços públicos.",
    icon: Building2,
    tone: "blue",
  },
  {
    title: "Cultura",
    description: "A cultura e o artesanato local também receberam atenção e valorização.",
    icon: Landmark,
    tone: "navy",
  },
];
