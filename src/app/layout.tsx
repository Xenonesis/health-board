import type { Metadata } from "next";
import { Inter, Inconsolata, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inconsolata = Inconsolata({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});
import { GlobalCommandPalette } from "@/components/mediserve/global-command-palette";
import { ComparisonDrawer } from "@/components/mediserve/comparison-drawer";
import { MotionProvider } from "@/components/motion-provider";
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
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'android-chrome-192x192', url: '/android-chrome-192x192.png' },
      { rel: 'android-chrome-512x512', url: '/android-chrome-512x512.png' },
    ],
  },
  manifest: '/site.webmanifest',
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
      </head>
      <body
        className={`${inter.variable} ${inconsolata.variable} ${playfair.variable} antialiased min-h-screen bg-background text-foreground font-sans pb-16 md:pb-0`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-[6px] focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium focus:shadow-layered"
        >
          Skip to main content
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <MotionProvider>
              {children}
              <GlobalCommandPalette />
              <ComparisonDrawer />
              <Toaster />
            </MotionProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
