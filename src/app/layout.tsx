import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexcor | Tecnología e Inteligencia Artificial",
  description:
    "Nexcor impulsa la transformación digital con soluciones de IA, automatización y software a medida.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
