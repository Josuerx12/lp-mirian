import type { Metadata } from "next";
import "aos/dist/aos.css";
import "./globals.css";
import { AosInitializer } from "@/components/providers/AosInitializer";

export const metadata: Metadata = {
  title: "Mirian | Movimento por um novo futuro",
  description:
    "Conheça a trajetória de Mirian e participe de um movimento feito por pessoas, para pessoas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <AosInitializer />
        {children}
      </body>
    </html>
  );
}
