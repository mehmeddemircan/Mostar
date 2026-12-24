import type { Metadata } from "next";
import { Suspense } from "react";
import { KitaplikPageClient } from "@/components/KitaplikPageClient";

export const metadata: Metadata = {
  title: "Kitaplık Kataloğu",
  description:
    "Mostar Kitap & Kahve raflarındaki 1.136 farklı eser ve 1.448 kitap arasında ad, yazar veya ISBN ile arama yapın.",
};

export default function KitaplikPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white px-5 pt-32 text-center text-sm text-[#6b5d54]">
          Kitaplık yükleniyor...
        </div>
      }
    >
      <KitaplikPageClient />
    </Suspense>
  );
}
