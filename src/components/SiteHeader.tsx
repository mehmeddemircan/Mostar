"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_COPY, SITE_INFO } from "@/data/mostar";

export function SiteHeader() {
  const { lang, setLang } = useLanguage();
  const copy = SITE_COPY[lang].header;
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const checkStatus = () => {
      try {
        const hourStr = new Intl.DateTimeFormat("tr-TR", {
          timeZone: "Europe/Istanbul",
          hour: "2-digit",
          hour12: false,
        }).format(new Date());
        const hour = Number.parseInt(hourStr, 10);
        setIsOpenNow(hour >= 9 && hour < 23);
      } catch {
        setIsOpenNow(true);
      }
    };

    checkStatus();
    const timer = window.setInterval(checkStatus, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const statusText =
    isOpenNow === null
      ? SITE_INFO.hours
      : isOpenNow
        ? copy.openNow
        : copy.opensAt;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e6ddd0]/85 bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex h-[84px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:h-24 sm:gap-4 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 rounded-xl transition-opacity hover:opacity-90"
          aria-label={copy.homeAria}
        >
          <Image
            src="/mostar-logo.jpeg"
            alt={copy.brandAlt}
            width={240}
            height={98}
            preload
            loading="eager"
            className="h-12 w-auto object-contain mix-blend-multiply sm:h-[70px]"
          />
        </Link>

        <nav
          aria-label={copy.navLabel}
          className="hidden items-center gap-6 text-[14px] font-medium text-[#2b211b] lg:flex"
        >
          {copy.links.map((link) => {
            const isActive =
              link.href === "/kitaplik" && pathname === "/kitaplik";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap transition-colors hover:text-[#9e5c24] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:rounded-full after:bg-[#c27838] after:transition-all ${
                  isActive
                    ? "font-semibold text-[#9e5c24] after:w-full"
                    : "after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-[#e6ddd0] bg-[#faf7f2] px-3.5 py-2 text-xs font-medium text-[#6b5d54] xl:flex">
            <span
              className={`h-2 w-2 rounded-full ${
                isOpenNow === false ? "bg-[#c27838]" : "bg-[#4b6b57]"
              }`}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{statusText}</span>
          </div>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label={copy.langSwitchAria}
            className="inline-flex h-10 items-center rounded-full border border-[#e6ddd0] bg-[#faf7f2] p-1 sm:h-11"
          >
            {(["tr", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className={`h-full rounded-full px-2.5 text-[11px] font-bold uppercase tracking-wider transition sm:px-3 ${
                    active
                      ? "bg-[#2b211b] text-[#f8f3eb] shadow-xs"
                      : "text-[#6b5d54] hover:text-[#2b211b]"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <Link
            href="/#menu"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#e6ddd0] bg-[#faf7f2] px-3.5 text-xs font-semibold text-[#2b211b] transition hover:border-[#c27838] hover:text-[#9e5c24] active:scale-[0.98] sm:h-11 sm:px-4 sm:text-[13px] lg:hidden"
          >
            <span>{copy.menuBtn}</span>
          </Link>

          <Link
            href="/#konum"
            className="group hidden items-center gap-2.5 rounded-full bg-[#2b211b] pl-4 pr-1.5 text-[13px] font-semibold text-[#f8f3eb] shadow-sm transition hover:bg-[#3d3028] active:scale-[0.98] sm:inline-flex sm:h-11 sm:pl-5"
          >
            <span className="whitespace-nowrap">{copy.findUs}</span>
            <span
              className="grid h-8 w-8 place-items-center rounded-full bg-[#c27838] text-[#fffdf9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.menuCloseAria : copy.menuOpenAria}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#e6ddd0] bg-white text-[#2b211b] transition hover:border-[#2b211b] active:scale-95 sm:h-11 sm:w-11 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 stroke-current"
              fill="none"
              strokeWidth="1.8"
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
          className="border-t border-[#e6ddd0] bg-[#faf7f2] px-5 pb-6 pt-4 shadow-xl lg:hidden"
        >
          <nav aria-label={copy.mobileNavLabel} className="flex flex-col gap-1">
            {copy.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-semibold text-[#2b211b] transition hover:bg-white"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#9e5c24]" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href="/#menu"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#dccfbc] bg-white px-4 text-xs font-semibold text-[#2b211b] transition hover:border-[#2b211b]"
            >
              {copy.viewMenu}
            </Link>
            <a
              href={SITE_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#2b211b] px-4 text-xs font-semibold text-[#f8f3eb] transition hover:bg-[#3d3028]"
            >
              <span>{copy.directions}</span>
              <span className="text-[#e3a86b]" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#e6ddd0] bg-white px-4 py-3 text-xs text-[#6b5d54]">
            <span className="flex items-center gap-2 font-semibold text-[#2b211b]">
              <span
                className={`h-2 w-2 rounded-full ${
                  isOpenNow === false ? "bg-[#c27838]" : "bg-[#4b6b57]"
                }`}
                aria-hidden="true"
              />
              {copy.daysLabel}
            </span>
            <span>{statusText}</span>
          </div>
        </div>
      )}
    </header>
  );
}
