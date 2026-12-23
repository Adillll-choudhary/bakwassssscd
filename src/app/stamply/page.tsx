import type { Metadata } from "next";
import StamplyPageClient from "@/components/sections/StamplyPageClient";

const PAGE_TITLE =
  "Stamply — Cafe QR Loyalty & WhatsApp Automation | Coldune Studio";
const PAGE_DESCRIPTION =
  "Branded table-QR check-ins, single-use counter redemption, and automated birthday & 30-day win-back offers on WhatsApp. Zero app downloads—built for cafes, bakeries, and restaurants by Coldune Studio.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://coldunestudio.com/stamply/",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://coldunestudio.com/stamply/",
    siteName: "Coldune Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://coldunestudio.com/videos/stamply-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "Stamply — Cafe QR Loyalty & WhatsApp Automation by Coldune Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["https://coldunestudio.com/videos/stamply-poster.jpg"],
    creator: "@coldunestudio",
  },
};

export default function StamplyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Stamply",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: PAGE_DESCRIPTION,
    url: "https://coldunestudio.com/stamply/",
    creator: {
      "@type": "Organization",
      name: "Coldune Studio",
      url: "https://coldunestudio.com",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StamplyPageClient />
    </>
  );
}
