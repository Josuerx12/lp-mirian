import type { Metadata, Viewport } from "next";
import "aos/dist/aos.css";
import "./globals.css";
import { AosInitializer } from "@/components/providers/AosInitializer";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: "Mirian Porto", url: siteUrl }],
  creator: "Mirian Porto",
  publisher: siteConfig.legalName,
  category: "Política",
  keywords: [
    "Mirian Porto",
    "Mirian Porto 55333",
    "Deputada Estadual Rio de Janeiro",
    "Eleições 2026",
    "Norte Fluminense",
    "Noroeste Fluminense",
    "Porciúncula",
    "interior do Rio de Janeiro",
  ],
  referrer: "origin-when-cross-origin",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#c62b78",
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
