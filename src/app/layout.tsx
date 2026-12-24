import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Mostar Kitap & Kahve | Kayseri",
    template: "%s | Mostar Kitap & Kahve",
  },
  description:
    "Kahvenizin yanında iyi bir kitap, masanızda huzurlu bir gün. Kayseri Sahabiye’de nitelikli kahve ve seçkin kitap köşesi.",
  keywords: [
    "Mostar Kitap Kahve",
    "Kayseri kitap kafe",
    "Sahabiye kafe",
    "nitelikli kahve Kayseri",
    "kitap kafe",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Mostar Kitap & Kahve",
    title: "Mostar Kitap & Kahve | Sahabiye, Kayseri",
    description:
      "Sahabiye, Kayseri’de sakin bir okuma köşesi, 500+ seçkin kitap ve özenle demlenen imza kahveler.",
    images: [
      {
        url: "/mostar-logo.jpeg",
        width: 1200,
        height: 1200,
        alt: "Mostar Kitap & Kahve",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mostar Kitap & Kahve | Kayseri",
    description:
      "Kahvenizin yanında iyi bir kitap, masanızda huzurlu bir gün.",
    images: ["/mostar-logo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${dmSans.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-white font-sans text-[#2b211b] antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
