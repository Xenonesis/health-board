import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Medical Tourism in India - Find Top Hospitals & Compare Treatment Costs | Lyfboat",
  description:
    "✯Compare top hospitals in India ✯Expert medical opinions ✯Price comparisons in ₹ ✯Teleconsultation ✯24/7 Patient assistance ✯NABH accredited hospitals",
  keywords: [
    "medical tourism India",
    "hospitals in India",
    "medical treatment India",
    "best hospitals India",
    "treatment cost India",
    "compare hospital prices",
    "second opinion",
    "teleconsultation",
    "bariatric surgery India",
    "cardiology India",
    "transplant India",
    "oncology India",
    "orthopedics India",
    "भारत में चिकित्सा पर्यटन",
    "भारत में अस्पताल",
  ],
  authors: [{ name: "Lyfboat Technologies Pvt. Ltd." }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Lyfboat - India's Most Trusted Medical Advisory Platform",
    description:
      "Compare top hospitals in India. Expert medical opinions, price comparisons in ₹, teleconsultation and 24/7 patient assistance.",
    url: "https://www.lyfboat.com/",
    siteName: "Lyfboat",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lyfboat - Medical Tourism in India",
    description: "Find & compare verified, accredited hospitals in India. Treatment costs in ₹.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />

            {/* JSON-LD Structured Data */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "MedicalBusiness",
                  name: "Lyfboat",
                  alternateName: "Lyfboat Technologies Pvt. Ltd.",
                  url: "https://www.lyfboat.com/",
                  logo: "https://www.lyfboat.com/logo.svg",
                  description:
                    "India's most trusted medical advisory and discount platform connecting patients with accredited hospitals worldwide.",
                  areaServed: ["India", "Bangladesh", "Nigeria", "Kenya", "Ethiopia", "United States", "United Kingdom"],
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+91-9810147453",
                    contactType: "patient support",
                    availableLanguage: ["English", "Hindi"],
                  },
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "New Delhi",
                    addressCountry: "India",
                  },
                  knowsAbout: [
                    "Medical Tourism",
                    "Hospital Comparison",
                    "Treatment Cost Estimation",
                    "Teleconsultation",
                    "Knee Replacement",
                    "Heart Surgery",
                    "Cancer Treatment",
                    "Organ Transplant",
                  ],
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "4.9",
                    bestRating: "5",
                    ratingCount: "12000",
                  },
                }),
              }}
            />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
