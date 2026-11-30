import type { Metadata } from "next";
import "./globals.css";
import { NetworkStatusBanner } from "@/components/common/NetworkStatusBanner";
import { DvAssistant } from "@/components/chatbot/DvAssistant";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://dvconsultancy.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "D V Consultancy | Recruitment, Manpower & Career Guidance — Nagpur",
    template: "%s | D V Consultancy",
  },
  description:
    "D V Consultancy is a Nagpur-based recruitment, domestic manpower placement, career counselling, and overseas guidance consultancy connecting talent with genuine opportunities.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "D V Consultancy",
    title: "D V Consultancy — Connecting Ambition With Opportunity",
    description:
      "Recruitment, manpower placement, career counselling, resume & interview guidance, and overseas pathways from Nagpur, Maharashtra.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    name: "D V Consultancy",
    description:
      "Recruitment, domestic manpower placement, overseas recruitment guidance, career counselling, resume and interview assistance, and overseas education guidance.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "618, Pushpa Apartment, Near Khobragade Hospital, Indora Square, Kamptee Road",
      addressLocality: "Nagpur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: ["Nagpur", "Maharashtra", "India"],
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F5F3EE] text-[#141413] selection:bg-[#C84B31]/15 selection:text-[#C84B31]">
        <NetworkStatusBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
        <DvAssistant />
      </body>
    </html>
  );
}
