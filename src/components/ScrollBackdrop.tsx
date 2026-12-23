"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "@/data/mostar";

/**
 * Tüm sitenin arka planında sabit duran, sayfa aşağı kaydırıldıkça
 * 3 mekân fotoğrafı arasında yumuşak geçiş yapan hafif saydam atmosfer katmanı.
 */
export function ScrollBackdrop() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateOnScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setActiveIndex(0);
        return;
      }
      const progress = Math.min(Math.max(window.scrollY / scrollable, 0), 0.999);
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

      {/* Hafif saydam sıcak kağıt dokusu */}
      <div className="absolute inset-0 bg-[#f8f3eb]/84 backdrop-blur-[1.5px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8f3eb]/70 via-[#f8f3eb]/45 to-[#f8f3eb]/85" />
    </div>
  );
}
