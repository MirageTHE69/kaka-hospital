import type { Metadata, Viewport } from "next";
import { Anek_Gujarati, Anek_Latin, Public_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { departments } from "@/content/departments";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { JsonLd } from "@/components/JsonLd";
import { hospitalSchema } from "@/lib/schema";

const anek = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
});

/** Only used for the Gujarati greeting in the home hero. */
const anekGujarati = Anek_Gujarati({
  subsets: ["gujarati"],
  weight: ["600"],
  variable: "--font-anek-gujarati",
  display: "swap",
  preload: false,
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "KK Hospital Vadodara | Orthopedic & Multispeciality Hospital",
    template: "%s | KK Multispeciality Hospital, Vadodara",
  },
  description:
    "KK Hospital Vadodara is a trusted orthopedic and multispeciality hospital offering joint replacement, fracture care, spine treatment, gynecology, internal medicine, diagnostics and emergency care.",
  applicationName: site.name,
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#0B1B45",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const menuDepartments = departments.map(({ slug, name, art, summary }) => ({ slug, name, art, summary }));
  return (
    <html lang="en-IN" className={`${anek.variable} ${anekGujarati.variable} ${publicSans.variable}`}>
      <body>
        <JsonLd data={hospitalSchema()} />
        <BookingProvider>
          <SiteHeader departments={menuDepartments} />
          <main id="main" tabIndex={-1} className="relative isolate pt-[var(--header-offset)] outline-none">
              <div aria-hidden className="aura" />
            {children}
          </main>
          <Footer />
          <MobileActionBar />
          <WhatsAppFloat />
        </BookingProvider>
      </body>
    </html>
  );
}
