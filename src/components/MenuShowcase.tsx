"use client";

import Image from "next/image";
import { useState } from "react";
import {
  MENU_CATEGORIES,
  SIGNATURE_DRINKS,
  type MenuCategory,
} from "@/data/mostar";

export function MenuShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategory["id"]>("sicak");

  const currentCategory =
    MENU_CATEGORIES.find((category) => category.id === activeCategory) ??
    MENU_CATEGORIES[0];

  return (
    <div className="space-y-14">
      <div className="grid gap-6 md:grid-cols-3">
        {SIGNATURE_DRINKS.map((drink, index) => (
          <article
            key={drink.name}
            className="group overflow-hidden rounded-[22px] border border-[#e5ded0] bg-[#fdfbf7] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(31,36,45,0.18)]"
          >
            <div className="relative h-64 overflow-hidden bg-[#e8e0d1]">
              <Image
                src={drink.image}
                alt={drink.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f242d]/45 via-transparent to-transparent"
                aria-hidden="true"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#fdfbf7]/95 px-3 py-1 text-[11px] font-bold text-[#1f242d] backdrop-blur-sm">
                {drink.tag}
              </span>
              <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#1f242d] text-[11px] font-bold text-[#f5cb75]">
                0{index + 1}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4 p-6">
              <div>
                <h3 className="text-lg font-bold tracking-tight text-[#1f242d]">
                  {drink.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5b636b]">
                  {drink.note}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#f1ece1] px-3 py-1.5 text-sm font-bold text-[#c47e12]">
                {drink.price}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-[28px] border border-[#e5ded0] bg-[#fdfbf7] p-6 shadow-sm sm:p-9">
        <div className="flex flex-col gap-6 border-b border-[#e5ded0] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c47e12]">
              Tam Seçki
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1f242d]">
              {currentCategory.label}
            </h3>
            <p className="mt-1.5 text-sm text-[#5b636b]">
              {currentCategory.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Menü kategorileri"
            className="flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const selected = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    selected
                      ? "bg-[#1f242d] text-white shadow-sm"
                      : "border border-[#e5ded0] bg-white text-[#5b636b] hover:border-[#1f242d] hover:text-[#1f242d]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          className="mt-7 grid gap-4 md:grid-cols-2 md:gap-x-8"
        >
          {currentCategory.items.map((item) => (
            <div
              key={item.name}
              className="flex items-start justify-between gap-4 rounded-2xl border border-transparent px-4 py-3.5 transition hover:border-[#e5ded0] hover:bg-white"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-[15px] font-bold text-[#1f242d]">
                    {item.name}
                  </h4>
                  {item.badge && (
                    <span className="rounded-full bg-[#e39b26]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#b26f09]">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#5b636b] sm:text-sm">
                  {item.description}
                </p>
              </div>
              <span className="shrink-0 font-mono text-sm font-bold text-[#1f242d]">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
