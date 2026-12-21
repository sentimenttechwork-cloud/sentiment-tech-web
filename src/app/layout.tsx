import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { COMPANY_CONFIG } from "@/config/company";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const gscVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_CONFIG.brand.displayName} | Custom Software Development, AI & IT Solutions`,
    template: `%s | ${COMPANY_CONFIG.brand.displayName}`,
  },
  description:
    "Sentiment Tech is an IT services and software development company delivering custom software, web and mobile applications, AI and machine learning solutions, cloud engineering, cybersecurity, and business automation.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    "Sentiment Tech",
    "custom software development company",
    "web application development",
    "mobile app development",
    "AI and machine learning solutions",
    "cloud computing and DevOps",
    "business process automation",
    "IT consulting services",
    "UI UX design services",
    "data analytics and business intelligence",
  ],
  icons: {
    icon: "/images/sentiment-tech-logo.png",
    apple: "/images/sentiment-tech-logo.png",
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: COMPANY_CONFIG.brand.displayName,
    locale: "en_US",
    title: `${COMPANY_CONFIG.brand.displayName} | Building Technology That Moves Business Forward`,
    description:
      "Custom software development, intelligent automation, cloud engineering, AI solutions, and IT consulting for startups, SMEs, and enterprises.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${COMPANY_CONFIG.brand.displayName} — ${COMPANY_CONFIG.brand.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_CONFIG.brand.displayName} | Custom Software, AI & IT Solutions`,
    description:
      "Custom software development, intelligent automation, cloud engineering, and modern technology consulting.",
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_CONFIG.brand.displayName,
    alternateName: `${COMPANY_CONFIG.brand.displayName} — ${COMPANY_CONFIG.brand.tagline}`,
    url: SITE_URL,
    logo: `${SITE_URL}/images/sentiment-tech-logo.png`,
    foundingDate: "2024-01-01",
    email: COMPANY_CONFIG.contact.email,
    description:
      "IT services and software development company providing custom software development, web and mobile applications, AI solutions, cloud engineering, cybersecurity, and business automation.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: COMPANY_CONFIG.contact.email,
      availableLanguage: ["English"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: COMPANY_CONFIG.brand.displayName,
    url: SITE_URL,
    publisher: {
      "@type": "Organization",
      name: COMPANY_CONFIG.brand.displayName,
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#151515] font-sans antialiased">
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />

        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}

        <MotionProvider>
          <ScrollProgress />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#151515] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
