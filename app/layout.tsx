import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PwaRegister from "../components/PwaRegister"; // <--- IMPORTAMOS AQUI

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VIGIL OPS",
  description: "Plataforma de Segurança Pessoal Tática",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>
        <PwaRegister /> {/* <--- COLOCAMOS O ATIVADOR AQUI */}
        {children}
      </body>
    </html>
  );
}