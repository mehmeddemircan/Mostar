"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "@/data/mostar";

/**
 * Hero bölümünün arka planında sırayla yumuşak geçiş yapan,
 * şeffaf ve sıcak atmosferli fotoğraf katmanı.
 */
export function HeroBackdrop() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-all duration-[1800ms] ease-in-out ${
            index === activeIndex
              ? "scale-105 opacity-100"
              : "scale-100 opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt=""
            fill
            preload={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* Şeffaf, sıcak krem ve cozy cam katmanı */}
      <div className="absolute inset-0 bg-[#faf7f2]/80 backdrop-blur-[2px]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#faf7f2]/95 via-[#faf7f2]/75 to-[#faf7f2]/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/65 via-transparent to-[#faf7f2]" />

      {/* Yumuşak sıcak ışık vurguları */}
      <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-[#e39b26]/15 blur-3xl" />
      <div className="absolute right-12 top-16 h-72 w-72 rounded-full bg-[#3a7d4c]/10 blur-3xl" />
    </div>
  );
}
