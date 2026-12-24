"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_COPY, SITE_INFO } from "@/data/mostar";

export function SiteFooter() {
  const { lang } = useLanguage();
  const copy = SITE_COPY[lang];

  return (
    <>
      <footer className="border-t border-[#e6ddd0] bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 px-5 pb-24 pt-10 sm:flex-row sm:items-center sm:px-8 lg:px-10 lg:pb-10">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label={copy.header.homeAria}>
              <Image
                src="/mostar-logo.jpeg"
                alt={copy.header.brandAlt}
                width={210}
                height={86}
                className="h-14 w-auto object-contain mix-blend-multiply sm:h-16"
              />
            </Link>
            <div className="hidden border-l border-[#e6ddd0] pl-4 text-xs text-[#6b5d54] sm:block">
              <p className="font-semibold text-[#2b211b]">
                {SITE_INFO.addressLine1}
              </p>
              <p className="mt-0.5">
                {copy.footer.daysLabel} · {SITE_INFO.hours}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-semibold text-[#2b211b] transition hover:text-[#9e5c24]"
                >
                  {SITE_INFO.phone}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_INFO.emailHref}
                  className="transition hover:text-[#2b211b]"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#6b5d54]">
            {copy.header.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-[#2b211b]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="#"
              aria-label={copy.footer.backToTopAria}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[#e6ddd0] bg-[#fffdf9] px-3.5 text-xs font-semibold text-[#2b211b] transition hover:border-[#2b211b]"
            >
              {copy.footer.backToTop}
            </a>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#e6ddd0] bg-[#fffdf9] text-[#2b211b] transition hover:border-[#2b211b] hover:bg-[#2b211b] hover:text-[#f8f3eb]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-current"
                strokeWidth="1.7"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Quick Access Bar */}
      <nav
        aria-label={copy.mobileBar.ariaLabel}
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between gap-1.5 rounded-full border border-[#e6ddd0] bg-white/95 p-1.5 shadow-[0_14px_35px_-10px_rgba(43,33,27,0.28)] backdrop-blur-xl lg:hidden"
      >
        <Link
          href="/#menu"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#2b211b] text-xs font-semibold text-[#f8f3eb] transition active:scale-95"
        >
          {copy.mobileBar.menu}
        </Link>
        <Link
          href="/kitaplik"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#c27838]/15 text-xs font-semibold text-[#9e5c24] transition active:scale-95"
        >
          {copy.mobileBar.library}
        </Link>
        <a
          href={SITE_INFO.whatsappReservationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#25D366]/18 text-xs font-bold text-[#14532d] transition active:scale-95"
        >
          {copy.mobileBar.reservation}
        </a>
        <Link
          href="/#konum"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#faf7f2] text-xs font-semibold text-[#2b211b] transition active:scale-95"
        >
          {copy.mobileBar.location}
        </Link>
      </nav>
    </>
  );
}
