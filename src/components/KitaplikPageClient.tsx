"use client";

import { useSearchParams } from "next/navigation";
import { FullBookCatalog } from "@/components/BookCatalog";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export function KitaplikPageClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("kategori") ?? "tumu";

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#2b211b]">
      <SiteHeader />

      <main className="mx-auto max-w-[1320px] px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:px-10 lg:pb-24">
        <FullBookCatalog
          initialQuery={initialQuery}
          initialCategory={initialCategory}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
