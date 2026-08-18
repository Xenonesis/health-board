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
  title: "MediserveIndia | World-Class Medical Care in India — Patients, Not Paperwork",
  description:
    "Compare accredited JCI & NABH tertiary hospitals in India, receive verified surgeon opinions within 24 hours, and get transparent price estimates with zero paperwork stress.",
  keywords: [
    "medical tourism India",
    "hospitals in India",
    "medical treatment India",
    "best hospitals India",
    "treatment cost India",
    "compare hospital prices",
    "doctor second opinion",
    "teleconsultation India",
    "cardiac bypass surgery India",
    "knee replacement India",
    "liver transplant India",
    "cancer treatment India",
    "MediserveIndia",
  ],
  authors: [{ name: "MediserveIndia Patient Concierge" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "MediserveIndia — Transparent Medical Tourism & Hospital Care",
    description:
      "Compare accredited JCI & NABH hospitals in India. Expert surgeon opinions, itemized pricing in ₹ / $, and 24/7 dedicated WhatsApp patient coordination.",
    url: "https://www.mediserveindia.com/",
    siteName: "MediserveIndia",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MediserveIndia — World-Class Healthcare in India",
    description: "Find & compare accredited tertiary hospitals in India with direct surgeon opinions.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#FBF9F5] dark:bg-[#12100E] text-[#1E1A14] dark:text-[#F4F0E8]`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
