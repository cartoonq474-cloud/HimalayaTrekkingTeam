import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AssistantWidget } from "@/components/AssistantWidget";
import { SITE_INFO } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.himalayatrekkingteam.com"),
  title: {
    default: "Himalaya Trekking Team | Premier Trekking Company in Nepal, Bhutan & Tibet",
    template: "%s | Himalaya Trekking Team",
  },
  description:
    "Explore the Himalayas with Himalaya Trekking Team — local trekking guides, peak climbing, luxury lodge treks, and cultural tours across Nepal, Bhutan, and Tibet.",
  openGraph: {
    type: "website",
    siteName: "Himalaya Trekking Team",
    title: "Himalaya Trekking Team | Premier Trekking Company in Nepal",
    description:
      "Local Himalayan trekking, climbing, and cultural expedition specialists across Nepal, Bhutan, and Tibet.",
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
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_INFO.brandName,
    url: "https://www.himalayatrekkingteam.com/",
    email: SITE_INFO.email,
    telephone: SITE_INFO.headOffice.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Thamel Marg",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati Province",
      postalCode: "44600",
      addressCountry: "NP",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-[#0B3150] text-[#173560] antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main className="min-h-[60vh] bg-[#0B3150]">{children}</main>
        <Footer />
        <AssistantWidget />
      </body>
    </html>
  );
}
