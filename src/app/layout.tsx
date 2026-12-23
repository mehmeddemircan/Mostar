import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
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
    title: "Mostar Kitap & Kahve | Günün ritmi, bir sayfada kalsın",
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
  themeColor: "#faf7f2",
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
      className={`${plusJakartaSans.variable} ${newsreader.variable}`}
    >
      <body className="min-h-screen bg-[#faf7f2] font-sans text-[#1f242d] antialiased">
        {children}
      </body>
    </html>
  );
}
