import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import { JsonLd } from "@/components/Blocks";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Keyhole Heart Surgery in Kolkata | Hiyaa Heart Foundation", template: "%s | Hiyaa Heart Foundation" },
  description: "Keyhole heart surgery (endoscopic and robotic) through 2–3 cm cuts: valve repair, bypass and ASD closure in Kolkata, led by cardiac surgeon Dr Sandip Sardar.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", images: [{ url: "/images/hero-heart.webp", width: 2400, height: 1062 }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

export const viewport: Viewport = { themeColor: "#2f5366", width: "device-width", initialScale: 1 };

const orgLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${site.url}/#clinic`,
  name: site.name,
  description: site.descriptor,
  logo: `${site.url}/images/logo.png`,
  url: site.url,
  sameAs: [site.whatsappChannel, site.youtube],
  telephone: "+918697267710",
  email: site.email,
  medicalSpecialty: ["CardiovascularSurgery", "Cardiovascular"],
  openingHours: site.hoursSchema,
  address: { "@type": "PostalAddress", streetAddress: site.clinic.street, addressLocality: `${site.clinic.locality}, ${site.clinic.city}`, addressRegion: site.clinic.region, postalCode: site.clinic.postcode, addressCountry: site.clinic.country },
  employee: { "@type": "Person", "@id": `${site.url}/team/dr-sandip-sardar/#person`, name: "Dr Sandip Sardar", jobTitle: "Lead Cardiac Surgeon and Founder" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans text-[17px] pb-16 md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <JsonLd data={orgLd} />
      </body>
    </html>
  );
}
