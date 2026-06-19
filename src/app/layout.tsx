import type { Metadata, Viewport } from "next";
import { Manrope, Marcellus } from "next/font/google";
import "./globals.css";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Peregrinando no Brasil",
    template: "%s | Peregrinando no Brasil",
  },
  description:
    "Plataforma para organizar viagens, fortalecer peregrinações e cuidar de cada etapa da jornada em comunidade.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Peregrinando no Brasil",
    title: "Peregrinando no Brasil",
    description: "Organizando viagens, fortalecendo peregrinações.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F0E7",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${marcellus.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#conteudo"
          className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Ir para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
