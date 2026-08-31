export const siteConfig = {
  name: "NexCor IA Solutions",
  shortName: "NexCor",
  url: "https://nexcor.es",
  locale: "es_ES",
  email: "info@nexcor.es",
  phone: "+34886137361",
  address: {
    streetAddress: "C/ Travesía de Vigo 207 B, local 3",
    addressLocality: "Vigo",
    addressRegion: "Galicia",
    addressCountry: "ES",
  },
  defaultTitle: "NexCor | Tecnología e Inteligencia Artificial para Empresas",
  titleTemplate: "%s | NexCor",
  defaultDescription:
    "NexCor impulsa la transformación digital con inteligencia artificial, automatización de procesos, desarrollo de software a medida y soluciones tecnológicas para empresas en España.",
  keywords: [
    "NexCor",
    "inteligencia artificial empresas",
    "automatización de procesos",
    "transformación digital",
    "software a medida",
    "desarrollo web empresas",
    "consultoría IA",
    "CRM empresarial",
    "digitalización empresas",
    "soluciones tecnológicas",
    "IA para pymes",
    "automatización empresas España",
    "desarrollo software Vigo",
    "ciberseguridad empresas",
    "marketing digital B2B",
  ],
  ogImage: "/images/nexcor-mark.png",
} as const;

export type PageSeo = {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
};

export function absoluteUrl(path = "") {
  return new URL(path, siteConfig.url).toString();
}

export function buildPageMetadata({
  title,
  description,
  path = "",
  noIndex = false,
}: PageSeo = {}) {
  const pageTitle = title ?? siteConfig.defaultTitle;
  const pageDescription = description ?? siteConfig.defaultDescription;
  const canonical = absoluteUrl(path);

  return {
    ...(title ? { title: pageTitle } : {}),
    ...(description ? { description: pageDescription } : {}),
    keywords: [...siteConfig.keywords],
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website" as const,
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.name,
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.shortName} — Tecnología e Inteligencia Artificial`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: pageTitle,
      description: pageDescription,
      images: [siteConfig.ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large" as const,
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    logo: absoluteUrl("/images/nexcor-mark.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      addressCountry: siteConfig.address.addressCountry,
    },
    sameAs: [] as string[],
    description: siteConfig.defaultDescription,
    areaServed: {
      "@type": "Country",
      name: "España",
    },
    knowsAbout: [
      "Inteligencia artificial",
      "Automatización de procesos",
      "Desarrollo de software",
      "Transformación digital",
      "CRM empresarial",
      "Ciberseguridad",
    ],
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "es-ES",
    description: siteConfig.defaultDescription,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl("/images/nexcor-mark.png"),
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      addressCountry: siteConfig.address.addressCountry,
    },
    priceRange: "$$",
    areaServed: {
      "@type": "Country",
      name: "España",
    },
    serviceType: [
      "Inteligencia artificial para empresas",
      "Automatización de procesos",
      "Desarrollo de software a medida",
      "Transformación digital",
      "Consultoría tecnológica",
    ],
  };
}
