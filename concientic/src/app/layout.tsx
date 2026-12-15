import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import "@/components/ecosistema/ecosistema.css";

import { HeaderEcosistema } from "@/components/ecosistema/header-ecosistema";
import { FooterEcosistema } from "@/components/ecosistema/footer-ecosistema";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { VercelAnalyticsComponent } from "@/components/analytics/vercel-analytics";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { site } from "@/content/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "inteligencia digital",
    "estrategia",
    "inteligencia artificial",
    "producto",
    "consultoría",
  ],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: site.domain,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  alternates: {
    canonical: site.domain,
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main">
          Saltar al contenido
        </a>
        <HeaderEcosistema />
        <main id="main" className="flex-1">
          {children}
        </main>
        <FooterEcosistema />
        <VercelAnalyticsComponent />
        <GoogleAnalytics />
        <CookieConsent />
      </body>
    </html>
  );
}
