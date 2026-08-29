import type { Metadata } from "next";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
