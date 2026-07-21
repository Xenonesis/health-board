import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Medical Tourism in India, Turkey, UAE - Find Hospitals & Compare Prices, Second Opinions | Lyfboat",
  description:
    "✯Compare top hospitals abroad ✯Expert medical opinions ✯Price comparisons ✯Teleconsultation ✯24/7 Patient assistance ✯Verified/accredited hospitals",
  keywords: [
    "medical tourism",
    "hospitals abroad",
    "medical treatment India",
    "medical treatment Turkey",
    "medical treatment UAE",
    "compare hospital prices",
    "second opinion",
    "teleconsultation",
    "bariatric surgery",
    "cardiology",
    "transplant",
    "oncology",
    "orthopedics",
  ],
  authors: [{ name: "Lyfboat Technologies Pvt. Ltd." }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Lyfboat - World's Most Trusted Medical Advisory & Discount Platform",
    description:
      "Compare top hospitals abroad. Expert medical opinions, price comparisons, teleconsultation and 24/7 patient assistance.",
    url: "https://www.lyfboat.com/",
    siteName: "Lyfboat",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lyfboat - Medical Tourism Platform",
    description: "Find & compare verified, accredited hospitals worldwide.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
