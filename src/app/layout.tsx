import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Onest } from "next/font/google";
import { ThemeSync } from "@/components/layout/ThemeSync";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jhefry Cabanillas | Desarrollador Backend y Cloud",
  description:
    "Portfolio interactivo estilo Niri y DMS de Jhefry Cabanillas: backend con NestJS y Spring Boot, infraestructura AWS CloudFormation, IA con MCP y vision artificial.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${bricolage.variable} ${onest.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen overflow-x-clip bg-[var(--niri-bg)] text-[var(--niri-ink)] font-sans antialiased">
        <ThemeSync />
        {children}
      </body>
    </html>
  );
}
