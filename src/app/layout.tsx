import type { Metadata, Viewport } from "next";
import { Courier_Prime, Josefin_Sans, Nunito_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { clinica } from "@/content/clinica";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

// Baixadas no build e servidas pelo próprio site: o navegador do visitante não
// faz nenhum pedido ao Google Fonts.
const josefin = Josefin_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--fonte-josefin",
});
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--fonte-nunito" });
const courier = Courier_Prime({
  subsets: ["latin"],
  weight: "400",
  variable: "--fonte-courier",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: clinica.nomeCompleto, template: "%s | Cuidar-se" },
  applicationName: "Cuidar-se",
  formatDetection: { telephone: false },
  verification: process.env.GOOGLE_SEARCH_CONSOLE_VERIFICATION
    ? { google: process.env.GOOGLE_SEARCH_CONSOLE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { themeColor: "#4e2c13" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${josefin.variable} ${nunito.variable} ${courier.variable} antialiased`}
    >
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
