import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { COMPANY_CONFIG } from "@/config/company";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgress } from "@/components/ScrollProgress";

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

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_CONFIG.brand.displayName} | ${COMPANY_CONFIG.brand.tagline}`,
    template: `%s | ${COMPANY_CONFIG.brand.displayName}`,
  },
  description:
    "Sentiment Tech is an IT services and software development company delivering custom software, web and mobile apps, AI solutions, cloud engineering, and business automation.",
  metadataBase: new URL(COMPANY_CONFIG.brand.domain),
  icons: {
    icon: "/images/sentiment-tech-logo.png",
    apple: "/images/sentiment-tech-logo.png",
  },
  openGraph: {
    type: "website",
    title: `${COMPANY_CONFIG.brand.displayName} | ${COMPANY_CONFIG.brand.tagline}`,
    description:
      "Building Technology That Moves Business Forward. Custom software, automation, cloud solutions, and IT consulting.",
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
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#151515] font-sans antialiased">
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
