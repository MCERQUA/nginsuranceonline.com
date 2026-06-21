import type { Metadata } from "next";
import { headingFont, bodyFont } from "@/lib/fonts";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Contractors Choice Agency`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "natural gas contractor insurance",
    "gas contractor general liability",
    "contractor pollution liability natural gas",
    "pipeline contractor insurance",
    "gas service company insurance",
    "gas contractor workers compensation",
    "commercial auto gas contractor",
    "gas contractor bonds",
    "natural gas contractor CPL",
    "gas distribution contractor insurance",
    "gas gathering contractor insurance",
    "gas contractor umbrella",
  ],
  authors: [{ name: "Contractors Choice Agency" }],
  creator: "Contractors Choice Agency",
  publisher: "Contractors Choice Agency",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Contractors Choice Agency`,
    description:
      "Specialty insurance for natural gas contractors — GL, contractor pollution liability, workers' comp, commercial auto, umbrella, bonds, and tools & equipment. A-rated carriers, 15-minute quotes, all 50 states.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: `${SITE.name} — natural gas contractor insurance` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Contractors Choice Agency`,
    description:
      "Specialty insurance for natural gas contractors. GL, CPL, workers' comp, commercial auto, umbrella, and bonds. A-rated carriers, 15-minute quotes, all 50 states.",
    images: ["/images/og-image.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: SITE.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: "+18449675247",
    email: SITE.email,
    image: `${SITE.url}/images/og-image.jpg`,
    logo: `${SITE.url}/images/og-image.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: 38.7915, longitude: -77.2711 },
    employee: { "@type": "Person", name: "Josh Cotner", jobTitle: "Founder & Insurance Agent" },
    areaServed: { "@type": "Country", name: "United States" },
    serviceType: [
      "General Liability Insurance for Natural Gas Contractors",
      "Contractor Pollution Liability (CPL) for Gas Contractors",
      "Workers' Compensation for Gas Contractor Field Crews",
      "Commercial Auto Insurance for Gas Contractor Fleets",
      "Commercial Umbrella for Natural Gas Contractors",
      "Tools & Equipment Coverage for Gas Contractors",
      "Performance Bonds and License Bonds for Gas Contractors",
    ],
  };

  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
