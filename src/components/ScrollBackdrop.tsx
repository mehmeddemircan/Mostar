"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "@/data/mostar";

/**
 * Tüm sitenin arka planında sabit duran, sayfa aşağı kaydırıldıkça
 * 3 mekân fotoğrafı arasında yumuşak geçiş yapan tam ekran arka plan.
 */
export function ScrollBackdrop() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const updateOnScroll = () => {
      const y = window.scrollY;
      setInHero(y < window.innerHeight * 0.55);

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setActiveIndex(0);
        return;
      }
      const progress = Math.min(Math.max(y / scrollable, 0), 0.999);
      const nextIndex = Math.floor(progress * HERO_SLIDES.length);
      setActiveIndex(nextIndex);
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    window.addEventListener("resize", updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateOnScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-all duration-[1400ms] ease-out ${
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

      {/* Hero'da foto net ve canlı; aşağı indikçe içerik için yumuşak şeffaf krem perde */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          inHero ? "opacity-0" : "opacity-100"
        } bg-[#f8f3eb]/72 backdrop-blur-[1px]`}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          inHero ? "opacity-100" : "opacity-0"
        } bg-gradient-to-r from-[#1c1410]/80 via-[#1c1410]/45 to-[#1c1410]/15`}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          inHero ? "opacity-100" : "opacity-0"
        } bg-gradient-to-b from-[#1c1410]/35 via-transparent to-[#f8f3eb]/90`}
      />
    </div>
  );
}
