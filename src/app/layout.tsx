import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mostar Kitap & Kahve",
  description:
    "Kahvenizin yanında iyi bir kitap, masanızda huzurlu bir gün. Mostar Kitap & Kahve.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
