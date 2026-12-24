"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_COPY } from "@/data/mostar";

export default function NotFound() {
  const { lang } = useLanguage();
  const notFoundCopy = SITE_COPY[lang].notFound;

  return (
    <main className="grid min-h-screen place-items-center bg-[#faf7f2] px-5 text-[#2b211b]">
      <div className="max-w-md rounded-3xl border border-[#e6ddd0] bg-white p-8 text-center shadow-sm sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9e5c24]">
          {notFoundCopy.badge}
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#2b211b]">
          {notFoundCopy.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#6b5d54]">
          {notFoundCopy.description}
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex h-12 items-center gap-3 rounded-full bg-[#2b211b] px-6 text-sm font-semibold text-[#f8f3eb] transition hover:bg-[#3d3028]"
        >
          {notFoundCopy.backHome}
        </Link>
      </div>
    </main>
  );
}
