import type { Metadata } from "next";
import { Nunito_Sans, Tenor_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { CLINIC } from "@/lib/clinic";

const tenorSans = Tenor_Sans({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-tenor-sans",
});

const nunitoSans = Nunito_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-avenir-fallback",
});

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC.siteUrl),
  title: {
    default: "Skin O' Wish Aesthetic Clinic — By Dr. Vanita Panwar | Meerut",
    template: "%s | Skin O' Wish Aesthetic Clinic",
  },
  description:
    "Consultation-first skincare, laser treatments, medi facials, chemical peels, pigmentation care, Botox, fillers, threads, hair transplant, IV drips, and weight loss care in Meerut Cantt by Dr. Vanita Panwar.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: CLINIC.name,
    title: "Skin O' Wish Aesthetic Clinic — By Dr. Vanita Panwar | Meerut",
    description:
      "Individualised aesthetic skin, laser, hair, and wellness care on Sardhana Rd, Kanker Khera, Meerut Cantt. Open 10:00 AM – 8:00 PM all days.",
    images: [
      {
        url: "/images/stock/hero-portrait.webp",
        width: 1200,
        height: 1498,
        alt: "Radiant skincare portrait representing Skin O' Wish Aesthetic Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skin O' Wish Aesthetic Clinic — Meerut",
    description:
      "Skin, laser, hair, and wellness treatments guided by Dr. Vanita Panwar in Meerut Cantt.",
  },
};

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: CLINIC.name,
  alternateName: "Skin O' Wish By Dr. Vanita Panwar",
  url: CLINIC.siteUrl,
  telephone: CLINIC.primaryPhone,
  email: CLINIC.email,
  image: `${CLINIC.siteUrl}/images/clinic-exterior.avif`,
  logo: `${CLINIC.siteUrl}/images/skinowish-logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Sardhana Rd, near St Francis' Convent School, Tulsi Colony, Kanker Khera, Meerut Cantt",
    addressLocality: "Meerut",
    addressRegion: "Uttar Pradesh",
    postalCode: "250001",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Meerut",
  },
  openingHours: "Mo-Su 10:00-20:00",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: CLINIC.primaryPhone,
      contactType: "appointments",
      availableLanguage: ["English", "Hindi"],
    },
    {
      "@type": "ContactPoint",
      telephone: CLINIC.alternatePhone,
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
  ],
  sameAs: [CLINIC.instagram, CLINIC.youtube],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${tenorSans.variable} ${nunitoSans.variable}`}>
      <body className="min-h-screen bg-porcelain text-slate flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-forest focus:px-5 focus:py-3 focus:font-semibold focus:text-surface focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />
      </body>
    </html>
  );
}
