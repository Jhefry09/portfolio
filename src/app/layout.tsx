import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jhefry Cabanillas | Desarrollador Backend y Cloud",
  description:
    "Portfolio interactivo de Jhefry Cabanillas: arquitectura backend con NestJS y Spring Boot, infraestructura AWS CloudFormation, IA con MCP y vision artificial.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0b0f17] text-[#eef2f8] font-sans antialiased selection:bg-[#4f8ff7]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
