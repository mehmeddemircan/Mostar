"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_COPY } from "@/data/mostar";

export function HeroSlider() {
  const { lang } = useLanguage();
  const slides = SITE_COPY[lang].slides;
  const heroCopy = SITE_COPY[lang].hero;

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const current = slides[activeSlide] ?? slides[0];

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#e6ddd0] bg-[#f7f4ef] shadow-[0_24px_60px_-20px_rgba(43,33,27,0.18)]">
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              index === activeSlide
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-[1.03] opacity-0"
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1f1713]/85 via-[#1f1713]/35 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute right-4 top-4 z-10 flex items-center gap-2 sm:right-5 sm:top-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label={heroCopy.prevSlideAria}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-[#2b211b]/55 text-white backdrop-blur-md transition hover:bg-[#2b211b] active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-none stroke-current"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={heroCopy.nextSlideAria}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-[#2b211b]/55 text-white backdrop-blur-md transition hover:bg-[#2b211b] active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-none stroke-current"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-6">
          <div className="max-w-sm text-white">
            <span className="inline-block rounded-full bg-white/18 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f3cfa4] backdrop-blur-md">
              {current.tag}
            </span>
            <p className="mt-2 font-serif text-sm italic leading-relaxed text-white/95 sm:text-base">
              {current.caption}
            </p>
          </div>

          <div className="flex items-center gap-1.5 pb-1">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={heroCopy.slideAria(index + 1)}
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
    </div>
  );
}
