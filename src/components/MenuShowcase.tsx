"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_COPY, type MenuCategory } from "@/data/mostar";

type TabId = "tumu" | MenuCategory["id"];

export function MenuShowcase() {
  const { lang } = useLanguage();
  const menuCopy = SITE_COPY[lang].menu;

  const [activeCategory, setActiveCategory] = useState<TabId>("tumu");
  const [query, setQuery] = useState("");

  const handleSignatureClick = (categoryId: MenuCategory["id"]) => {
    setQuery("");
    setActiveCategory(categoryId);
    const menuPanel = document.getElementById("tam-menu");
    if (menuPanel) {
      menuPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const locale = lang === "en" ? "en-US" : "tr-TR";
  const normalizedQuery = query.trim().toLocaleLowerCase(locale);

  const baseCategories =
    activeCategory === "tumu"
      ? menuCopy.categories
      : menuCopy.categories.filter(
          (category) => category.id === activeCategory,
        );

  const visibleCategories = normalizedQuery
    ? baseCategories
        .map((category) => ({
          ...category,
          items: category.items.filter(
            (item) =>
              item.name.toLocaleLowerCase(locale).includes(normalizedQuery) ||
              item.description
                .toLocaleLowerCase(locale)
                .includes(normalizedQuery),
          ),
        }))
        .filter((category) => category.items.length > 0)
    : baseCategories;

  const totalCount = menuCopy.categories.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );

  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: "tumu", label: menuCopy.allTab, count: totalCount },
    ...menuCopy.categories.map((category) => ({
      id: category.id,
      label: category.label,
      count: category.items.length,
    })),
  ];

  const activeCategoryMeta = menuCopy.categories.find(
    (c) => c.id === activeCategory,
  );

  return (
    <div className="space-y-10">
      <div className="grid gap-6 md:grid-cols-3">
        {menuCopy.signatures.map((drink, index) => (
          <button
            key={drink.name}
            type="button"
            onClick={() => handleSignatureClick(drink.categoryId)}
            className="group overflow-hidden rounded-3xl border border-[#e6ddd0] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c27838] hover:shadow-[0_20px_44px_-18px_rgba(43,33,27,0.16)] active:scale-[0.99]"
          >
            <div className="relative h-60 overflow-hidden bg-[#f7f4ef]">
              <Image
                src={drink.image}
                alt={drink.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2b211b]/45 via-transparent to-transparent"
                aria-hidden="true"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#2b211b] backdrop-blur-sm">
                {drink.tag}
              </span>
              <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#2b211b] text-[11px] font-semibold text-[#f3cfa4]">
                0{index + 1}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4 p-6">
              <div>
                <h3 className="font-serif text-2xl font-medium tracking-tight text-[#2b211b] transition-colors group-hover:text-[#9e5c24]">
                  {drink.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6b5d54]">
                  {drink.note}
                </p>
                <span className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9e5c24]">
                  {menuCopy.signatureCta} <span aria-hidden="true">↓</span>
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-[#faf7f2] px-3.5 py-1.5 text-sm font-semibold text-[#9e5c24]">
                {drink.price}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div
        id="tam-menu"
        className="scroll-mt-28 rounded-[32px] border border-[#e6ddd0] bg-white p-6 shadow-sm sm:p-9"
      >
        <div className="flex flex-col gap-6 border-b border-[#e6ddd0] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9e5c24]">
              {menuCopy.fullSelectionKicker}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#2b211b] sm:text-4xl">
              {activeCategory === "tumu"
                ? menuCopy.allTitle
                : activeCategoryMeta?.label}
            </h3>
            <p className="mt-1.5 text-sm text-[#6b5d54]">
              {activeCategory === "tumu"
                ? menuCopy.allSubtitle
                : activeCategoryMeta?.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <div className="relative w-full sm:w-72">
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-[#6b5d54]"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={menuCopy.searchPlaceholder}
                aria-label={menuCopy.searchAria}
                className="h-11 w-full rounded-full border border-[#e6ddd0] bg-[#faf7f2] pl-10 pr-4 text-xs text-[#2b211b] placeholder:text-[#8b7d73] focus:border-[#c27838] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>

            <div
              role="tablist"
              aria-label={menuCopy.tabsAria}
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
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition active:scale-95 sm:text-sm ${
                      selected
                        ? "bg-[#2b211b] text-[#f8f3eb] shadow-sm"
                        : "border border-[#e6ddd0] bg-[#faf7f2] text-[#6b5d54] hover:border-[#2b211b] hover:text-[#2b211b]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] ${
                        selected
                          ? "bg-white/15 text-[#f3cfa4]"
                          : "bg-white text-[#6b5d54]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          id="menu-tabpanel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
          className="mt-7 space-y-8"
        >
          {visibleCategories.length === 0 ? (
            <div className="rounded-2xl border border-[#e6ddd0] bg-[#faf7f2] p-8 text-center">
              <p className="font-serif text-xl text-[#2b211b]">
                {menuCopy.emptyResult(query)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("tumu");
                }}
                className="mt-4 inline-flex h-10 items-center rounded-full bg-[#2b211b] px-5 text-xs font-semibold text-white transition hover:bg-[#3d3028]"
              >
                {menuCopy.showAllBtn}
              </button>
            </div>
          ) : (
            visibleCategories.map((category) => (
              <div key={category.id}>
                {activeCategory === "tumu" && (
                  <div className="mb-4 flex items-center justify-between border-b border-[#e6ddd0]/80 pb-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2b211b]">
                      {category.label}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      className="text-xs font-semibold text-[#9e5c24] transition hover:text-[#2b211b]"
                    >
                      {menuCopy.onlySectionBtn}
                    </button>
                  </div>
                )}

                <div className="grid gap-3 md:grid-cols-2 md:gap-x-6">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-[#e6ddd0]/75 bg-[#faf7f2]/70 px-4 py-3.5 transition hover:border-[#c27838]/60 hover:bg-[#faf7f2]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h5 className="text-[15px] font-semibold text-[#2b211b]">
                            {item.name}
                          </h5>
                          {item.badge && (
                            <span className="rounded-full bg-[#c27838]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#9e5c24]">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#6b5d54] sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-semibold text-[#2b211b]">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
