"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE_INFO } from "@/data/mostar";

const NAV_LINKS = [
  { href: "#hakkimizda", label: "Hikâyemiz" },
  { href: "#atmosfer", label: "Ortam & Kitap" },
  { href: "#menu", label: "Menü" },
  { href: "#yorumlar", label: "Misafirler" },
  { href: "#konum", label: "İletişim" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e5ded0]/90 bg-[#faf7f2]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a
          href="#"
          className="flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e39b26]"
          aria-label="Mostar Kitap ve Kahve ana sayfa"
        >
          <Image
            src="/mostar-logo.jpeg"
            alt="Mostar Kitap & Kahve logosu"
            width={176}
            height={72}
            preload
            loading="eager"
            className="h-12 w-auto object-contain mix-blend-multiply sm:h-[54px]"
          />
        </a>

        <nav
          aria-label="Ana menü"
          className="hidden items-center gap-8 text-[14px] font-semibold text-[#1f242d] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-[#c47e12] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#e39b26] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-[#e5ded0] bg-white/80 px-3.5 py-2 text-xs font-medium text-[#5b636b] xl:flex">
            <span className="h-2 w-2 rounded-full bg-[#3a7d4c]" aria-hidden="true" />
            <span>{SITE_INFO.hours}</span>
          </div>

          <a
            href="#konum"
            className="group inline-flex h-11 items-center gap-3 rounded-full bg-[#1f242d] pl-4 pr-1.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#2b323d] sm:pl-5"
          >
            <span className="whitespace-nowrap">Bizi Bulun</span>
            <span
              className="grid h-8 w-8 place-items-center rounded-full bg-[#e39b26] text-sm font-bold text-[#1f242d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            className="grid h-11 w-11 place-items-center rounded-full border border-[#e5ded0] bg-white text-[#1f242d] transition hover:border-[#1f242d] lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 stroke-current"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#e5ded0] bg-[#faf7f2] px-5 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobil menü" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-semibold text-[#1f242d] transition hover:bg-[#f1ece1]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#e5ded0] bg-white px-4 py-3 text-xs text-[#5b636b]">
            <span className="flex items-center gap-2 font-semibold text-[#1f242d]">
              <span className="h-2 w-2 rounded-full bg-[#3a7d4c]" aria-hidden="true" />
              {SITE_INFO.days}
            </span>
            <span>{SITE_INFO.hours}</span>
          </div>
        </div>
      )}
    </header>
  );
}
