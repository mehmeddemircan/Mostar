"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES, SITE_INFO } from "@/data/mostar";

export function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const current = HERO_SLIDES[activeSlide];

  return (
    <div
      className="relative mx-auto w-full max-w-[580px] sm:pb-4 lg:ml-auto lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="pointer-events-none absolute -right-4 top-8 hidden h-[84%] w-[78%] rounded-tl-[160px] rounded-tr-[32px] rounded-bl-[140px] rounded-br-[32px] bg-[#c27838]/18 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-3 bottom-12 hidden h-36 w-36 rounded-full bg-[#4b6b57]/12 blur-2xl sm:block"
        aria-hidden="true"
      />

      <div className="relative ml-auto aspect-[4/4.6] w-full overflow-hidden rounded-t-[200px] rounded-b-[28px] border border-[#e6ddd0] bg-[#efe7da] shadow-[0_28px_70px_-20px_rgba(43,33,27,0.22)] sm:w-[90%]">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              index === activeSlide
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-105 opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              preload={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1f1713]/85 via-[#1f1713]/40 to-transparent sm:h-64"
          aria-hidden="true"
        />

        <div className="absolute right-4 top-6 z-10 flex items-center gap-2 sm:right-6">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Önceki görsel"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-[#2b211b]/55 text-white backdrop-blur-md transition hover:bg-[#2b211b] active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Sonraki görsel"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-[#2b211b]/55 text-white backdrop-blur-md transition hover:bg-[#2b211b] active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-20">
          <div className="max-w-xs text-white">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f3cfa4] backdrop-blur-md">
              {current.tag}
            </span>
            <p className="mt-2 font-serif text-sm italic leading-relaxed text-white/95 sm:text-base">
              {current.caption}
            </p>
          </div>

          <div className="flex items-center gap-1.5 pb-1">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`${index + 1}. görsele geç`}
                aria-current={index === activeSlide ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  index === activeSlide
                    ? "w-7 bg-[#e3a86b]"
                    : "w-2 bg-white/55 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <a
        href="#konum"
        className="mt-4 flex items-center justify-between gap-3.5 rounded-2xl border border-[#e6ddd0] bg-[#fffdf9]/90 px-5 py-4 shadow-[0_18px_40px_-14px_rgba(43,33,27,0.14)] backdrop-blur-md transition hover:border-[#c27838] sm:absolute sm:-bottom-4 sm:left-0 sm:mt-0 sm:w-[280px]"
      >
        <div className="flex items-center gap-3.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#4b6b57]/12">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#4b6b57]"
              aria-hidden="true"
            />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b5d54]">
              {SITE_INFO.days}
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#2b211b]">
              {SITE_INFO.hours} arası açık
            </p>
          </div>
        </div>
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-[#c27838]" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17L17 7M17 7H8M17 7v9" />
        </svg>
      </a>
    </div>
  );
}
