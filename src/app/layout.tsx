import type { Metadata } from "next";
import { Fira_Sans_Condensed, Geist_Mono } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageMetadata,
  organizationJsonLd,
  professionalServiceJsonLd,
  siteConfig,
  webSiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

const firaSansCondensed = Fira_Sans_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-fira",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.defaultDescription,
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  ...buildPageMetadata({ path: "/" }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${firaSansCondensed.variable} ${geistMono.variable}`}
    >
      <body>
        <JsonLd
          data={[
            organizationJsonLd(),
            webSiteJsonLd(),
            professionalServiceJsonLd(),
          ]}
        />
        {children}
      </body>
    </html>
  );
}
