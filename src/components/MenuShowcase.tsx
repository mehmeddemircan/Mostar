"use client";

import Image from "next/image";
import { useState } from "react";
import {
  MENU_CATEGORIES,
  SIGNATURE_DRINKS,
  type MenuCategory,
} from "@/data/mostar";

type TabId = "tumu" | MenuCategory["id"];

export function MenuShowcase() {
  const [activeCategory, setActiveCategory] = useState<TabId>("tumu");

  const handleSignatureClick = (categoryId: MenuCategory["id"]) => {
    setActiveCategory(categoryId);
    const menuPanel = document.getElementById("tam-menu");
    if (menuPanel) {
      menuPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const visibleCategories =
    activeCategory === "tumu"
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((category) => category.id === activeCategory);

  const tabs: { id: TabId; label: string }[] = [
    { id: "tumu", label: "Tümü" },
    ...MENU_CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
    })),
  ];

  return (
    <div className="space-y-12">
      <div className="grid gap-6 md:grid-cols-3">
        {SIGNATURE_DRINKS.map((drink, index) => (
          <button
            key={drink.name}
            type="button"
            onClick={() => handleSignatureClick(drink.categoryId)}
            className="group overflow-hidden rounded-[22px] border border-[#e5ded0] bg-[#fdfbf7] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c47e12]/60 hover:shadow-[0_20px_44px_-18px_rgba(31,36,45,0.18)] active:scale-[0.99]"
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
                <h3 className="text-lg font-bold tracking-tight text-[#1f242d] transition-colors group-hover:text-[#c47e12]">
                  {drink.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5b636b]">
                  {drink.note}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#c47e12]">
                  Kategoride gör <span aria-hidden="true">↓</span>
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-[#f1ece1] px-3 py-1.5 text-sm font-bold text-[#c47e12]">
                {drink.price}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div
        id="tam-menu"
        className="scroll-mt-24 rounded-[28px] border border-[#e5ded0] bg-[#fdfbf7] p-6 shadow-sm sm:p-9"
      >
        <div className="flex flex-col gap-6 border-b border-[#e5ded0] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c47e12]">
              Tam Seçki
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1f242d]">
              {activeCategory === "tumu"
                ? "Tüm İçecekler & Tatlılar"
                : visibleCategories[0]?.label}
            </h3>
            <p className="mt-1.5 text-sm text-[#5b636b]">
              {activeCategory === "tumu"
                ? "Günlük demlenen kahveler, soğuk tarifler ve kitap molanıza eşlik eden tatlar."
                : visibleCategories[0]?.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Menü kategorileri"
            className="flex flex-wrap gap-2"
          >
            {tabs.map((tab) => {
              const selected = tab.id === activeCategory;
              return (
                <button
                  key={tab.id}
                  id={`menu-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="menu-tabpanel"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-full px-4 py-2.5 text-xs font-bold transition active:scale-95 sm:text-sm ${
                    selected
                      ? "bg-[#1f242d] text-white shadow-sm"
                      : "border border-[#e5ded0] bg-white text-[#5b636b] hover:border-[#1f242d] hover:text-[#1f242d]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="menu-tabpanel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
          className="mt-7 space-y-8"
        >
          {visibleCategories.map((category) => (
            <div key={category.id}>
              {activeCategory === "tumu" && (
                <div className="mb-4 flex items-center justify-between border-b border-[#e5ded0]/70 pb-2.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#1f242d]">
                    {category.label}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className="text-xs font-bold text-[#c47e12] transition hover:text-[#1f242d]"
                  >
                    Sadece bu bölüm →
                  </button>
                </div>
              )}

              <div className="grid gap-3 md:grid-cols-2 md:gap-x-8">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[#e5ded0]/55 bg-white/75 px-4 py-3.5 transition hover:border-[#e39b26]/60 hover:bg-white"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h5 className="text-[15px] font-bold text-[#1f242d]">
                          {item.name}
                        </h5>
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
          ))}
        </div>
      </div>
    </div>
  );
}
