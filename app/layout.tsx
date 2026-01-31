import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Real Estate & Labour Law Firm in Bangalore | Realty Legal",
  description: "Expert real estate and labour law compliance services in Bangalore. Specialized legal solutions for corporates, startups & NRIs. 10+ years experience in property law, HR compliance & vendor management.",
  keywords: [
    "real estate law firm Bangalore",
    "labour law compliance India",
    "NRI legal services",
    "corporate compliance solutions",
    "vendor compliance management",
    "property legal services",
    "HR compliance consulting",
    "contract law experts Bangalore",
    "employment law India",
    "statutory compliance services"
  ],
  authors: [{ name: "Realty Legal" }],
  creator: "Realty Legal",
  publisher: "Realty Legal",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://realtylegal.in',
    siteName: 'Realty Legal',
    title: 'Real Estate & Labour Law Firm in Bangalore | Realty Legal',
    description: 'Expert real estate and labour law compliance services in Bangalore. Specialized legal solutions for corporates, startups & NRIs.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Realty Legal - Expert Legal & Compliance Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Real Estate & Labour Law Firm in Bangalore | Realty Legal',
    description: 'Expert legal compliance services for corporates, startups & NRIs in Bangalore.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'your-google-site-verification-code',
  },
  alternates: {
    canonical: 'https://realtylegal.in',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
