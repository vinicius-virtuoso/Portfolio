import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const descricao = "Desenvolvedor Full Stack Júnior: APIs, bancos de dados e interfaces em TypeScript, NestJS e Next.js. Veja projetos com estudo de caso, código e demonstração.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Vinicius Virtuoso | Desenvolvedor Full Stack Júnior", template: "%s | Vinicius Virtuoso" },
  description: descricao,
  openGraph: { type: "website", locale: "pt_BR", siteName: "Vinicius Virtuoso", title: "Vinicius Virtuoso | Desenvolvedor Full Stack Júnior", description: descricao },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${mono.variable} ${sans.variable}`}>
      <body>
        <a href="#conteudo" className="sr-only z-30 rounded bg-accent px-3 py-2 font-mono text-sm text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Pular para o conteúdo</a>
        {children}
      </body>
    </html>
  );
}
