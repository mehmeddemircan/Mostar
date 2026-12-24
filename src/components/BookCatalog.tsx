"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  BOOK_CATEGORIES,
  CATEGORY_MAP,
  LIBRARY_BOOKS,
  LIBRARY_STATS,
  normalizeTurkish,
  type BookCategoryId,
  type BookEntry,
} from "@/data/books";
import { SITE_COPY } from "@/data/mostar";

type FilterCategory = "tumu" | BookCategoryId;
type SortMode = "featured" | "title" | "author" | "copies";

const PAGE_SIZE = 24;

function BookInquiryHref(book: BookEntry, lang: "tr" | "en"): string {
  const msg =
    lang === "en"
      ? `Hello, I'd like to ask about the book "${book.title}" (${book.author}) in your library.`
      : `Merhaba, kitaplığınızdaki "${book.title}" (${book.author}) kitabı hakkında bilgi almak istiyorum.`;
  return `https://wa.me/905434465467?text=${encodeURIComponent(msg)}`;
}

function BookCard({ book }: { book: BookEntry }) {
  const { lang } = useLanguage();
  const copy = SITE_COPY[lang].library;
  const cat = CATEGORY_MAP[book.category];

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#e6ddd0] bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#c27838]/70 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-[#faf7f2] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#2b211b]"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: cat.accent }}
              aria-hidden="true"
            />
            {cat.label[lang]}
          </span>

          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
              book.copies > 1
                ? "bg-[#4b6b57]/12 text-[#355240]"
                : "bg-[#faf7f2] text-[#6b5d54]"
            }`}
          >
            {copy.copiesBadge(book.copies)}
          </span>
        </div>

        <h3 className="mt-3.5 font-serif text-xl font-medium leading-snug text-[#2b211b] transition-colors group-hover:text-[#9e5c24]">
          {book.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-[#6b5d54]">
          {book.author}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#e6ddd0]/75 pt-3.5 text-[11px] text-[#8b7d73]">
        <span className="font-mono">
          {book.isbn ? `ISBN ${book.isbn}` : `#${book.id}`}
        </span>
        <a
          href={BookInquiryHref(book, lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#9e5c24] transition hover:text-[#2b211b]"
        >
          <span>{copy.askBookBtn}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function HomeLibrarySection() {
  const { lang } = useLanguage();
  const copy = SITE_COPY[lang].library;

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("tumu");

  const previewBooks = useMemo(() => {
    const q = normalizeTurkish(query);
    let list = LIBRARY_BOOKS;
    if (selectedCategory !== "tumu") {
      list = list.filter((book) => book.category === selectedCategory);
    }
    if (q) {
      list = list.filter(
        (book) =>
          normalizeTurkish(book.title).includes(q) ||
          normalizeTurkish(book.author).includes(q) ||
          (book.isbn && book.isbn.includes(q)),
      );
    }
    return {
      totalMatches: list.length,
      items: list.slice(0, 6),
    };
  }, [query, selectedCategory]);

  return (
    <section
      id="kitaplik"
      className="scroll-mt-24 mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
    >
      <div className="rounded-[32px] border border-[#e6ddd0] bg-[#faf7f2] p-6 shadow-sm sm:p-10">
        <div
          data-reveal
          className="flex flex-col gap-6 border-b border-[#e6ddd0] pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9e5c24]">
              <span className="h-px w-8 bg-[#c27838]" aria-hidden="true" />
              {copy.kicker}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-[#2b211b] sm:text-5xl">
              {copy.headingLine1}{" "}
              <span className="italic text-[#9e5c24]">
                {copy.headingAccent}
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6b5d54] sm:text-base">
              {copy.homeIntro(
                LIBRARY_STATS.totalTitles.toLocaleString("tr-TR"),
                LIBRARY_STATS.totalCopies.toLocaleString("tr-TR"),
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-[#e6ddd0] bg-white px-4 py-2.5 text-center">
              <strong className="block font-serif text-xl font-semibold text-[#2b211b]">
                {LIBRARY_STATS.totalTitles.toLocaleString("tr-TR")}
              </strong>
              <span className="text-[11px] text-[#6b5d54]">
                {copy.statTitles}
              </span>
            </div>
            <div className="rounded-2xl border border-[#e6ddd0] bg-white px-4 py-2.5 text-center">
              <strong className="block font-serif text-xl font-semibold text-[#9e5c24]">
                {LIBRARY_STATS.totalCopies.toLocaleString("tr-TR")}
              </strong>
              <span className="text-[11px] text-[#6b5d54]">
                {copy.statCopies}
              </span>
            </div>
            <div className="rounded-2xl border border-[#e6ddd0] bg-white px-4 py-2.5 text-center">
              <strong className="block font-serif text-xl font-semibold text-[#4b6b57]">
                {LIBRARY_STATS.totalAuthors.toLocaleString("tr-TR")}
              </strong>
              <span className="text-[11px] text-[#6b5d54]">
                {copy.statAuthors}
              </span>
            </div>
          </div>
        </div>

        {/* Search & Category Pills */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-[#6b5d54]"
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
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchAria}
              className="h-12 w-full rounded-full border border-[#e6ddd0] bg-white pl-11 pr-4 text-sm text-[#2b211b] placeholder:text-[#8b7d73] focus:border-[#c27838] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("tumu")}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                selectedCategory === "tumu"
                  ? "bg-[#2b211b] text-[#f8f3eb]"
                  : "border border-[#e6ddd0] bg-white text-[#6b5d54] hover:border-[#2b211b] hover:text-[#2b211b]"
              }`}
            >
              {copy.allCategories}
            </button>
            {BOOK_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#2b211b] text-[#f8f3eb]"
                      : "border border-[#e6ddd0] bg-white text-[#6b5d54] hover:border-[#2b211b] hover:text-[#2b211b]"
                  }`}
                >
                  {category.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Preview Grid */}
        {previewBooks.items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#e6ddd0] bg-white p-8 text-center">
            <p className="font-serif text-xl text-[#2b211b]">
              {copy.emptyResult(query)}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("tumu");
              }}
              className="mt-4 inline-flex h-10 items-center rounded-full bg-[#2b211b] px-5 text-xs font-semibold text-white transition hover:bg-[#3d3028]"
            >
              {copy.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewBooks.items.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#e6ddd0] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs font-medium text-[#6b5d54]">
            {copy.showingPreview(
              previewBooks.items.length,
              previewBooks.totalMatches.toLocaleString("tr-TR"),
            )}
          </p>

          <Link
            href={
              query.trim()
                ? `/kitaplik?q=${encodeURIComponent(query.trim())}`
                : selectedCategory !== "tumu"
                  ? `/kitaplik?kategori=${selectedCategory}`
                  : "/kitaplik"
            }
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#2b211b] pl-6 pr-2 text-xs font-semibold text-[#f8f3eb] shadow-sm transition hover:bg-[#3d3028] active:scale-[0.98] sm:text-sm"
          >
            <span>
              {copy.browseAllBtn(
                LIBRARY_STATS.totalTitles.toLocaleString("tr-TR"),
              )}
            </span>
            <span
              className="grid h-8 w-8 place-items-center rounded-full bg-[#c27838] text-[#fffdf9] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

interface FullBookCatalogProps {
  initialQuery?: string;
  initialCategory?: string;
}

export function FullBookCatalog({
  initialQuery = "",
  initialCategory = "tumu",
}: FullBookCatalogProps) {
  const { lang } = useLanguage();
  const copy = SITE_COPY[lang].library;

  const validInitialCategory: FilterCategory = BOOK_CATEGORIES.some(
    (c) => c.id === initialCategory,
  )
    ? (initialCategory as BookCategoryId)
    : "tumu";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>(validInitialCategory);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [page, setPage] = useState(1);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { tumu: LIBRARY_BOOKS.length };
    for (const book of LIBRARY_BOOKS) {
      map[book.category] = (map[book.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredBooks = useMemo(() => {
    const q = normalizeTurkish(query);
    let list = LIBRARY_BOOKS;

    if (selectedCategory !== "tumu") {
      list = list.filter((book) => book.category === selectedCategory);
    }

    if (q) {
      list = list.filter(
        (book) =>
          normalizeTurkish(book.title).includes(q) ||
          normalizeTurkish(book.author).includes(q) ||
          (book.isbn && book.isbn.includes(q)),
      );
    }

    const locale = lang === "en" ? "en-US" : "tr-TR";
    if (sortBy === "title") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title, locale));
    } else if (sortBy === "author") {
      list = [...list].sort((a, b) =>
        a.author.localeCompare(b.author, locale),
      );
    } else if (sortBy === "copies") {
      list = [...list].sort((a, b) => b.copies - a.copies || a.id - b.id);
    }

    return list;
  }, [query, selectedCategory, sortBy, lang]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedBooks = filteredBooks.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleCategoryChange = (cat: FilterCategory) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  const handleSortChange = (mode: SortMode) => {
    setSortBy(mode);
    setPage(1);
  };

  return (
    <div className="space-y-8">
      {/* Header & Summary */}
      <div className="flex flex-col gap-6 border-b border-[#e6ddd0] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#9e5c24] transition hover:text-[#2b211b]"
          >
            <span aria-hidden="true">←</span>
            <span>{copy.backHome}</span>
          </Link>
          <h1 className="mt-4 font-serif text-4xl font-medium tracking-[-0.02em] text-[#2b211b] sm:text-5xl">
            {copy.pageTitleLine1}{" "}
            <span className="italic text-[#9e5c24]">
              {copy.pageTitleAccent}
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6b5d54] sm:text-base">
            {copy.homeIntro(
              LIBRARY_STATS.totalTitles.toLocaleString("tr-TR"),
              LIBRARY_STATS.totalCopies.toLocaleString("tr-TR"),
            )}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-[#e6ddd0] bg-[#faf7f2] px-4 py-3 text-center">
            <strong className="block font-serif text-2xl font-semibold text-[#2b211b]">
              {LIBRARY_STATS.totalTitles.toLocaleString("tr-TR")}
            </strong>
            <span className="text-[11px] text-[#6b5d54]">
              {copy.statTitles}
            </span>
          </div>
          <div className="rounded-2xl border border-[#e6ddd0] bg-[#faf7f2] px-4 py-3 text-center">
            <strong className="block font-serif text-2xl font-semibold text-[#9e5c24]">
              {LIBRARY_STATS.totalCopies.toLocaleString("tr-TR")}
            </strong>
            <span className="text-[11px] text-[#6b5d54]">
              {copy.statCopies}
            </span>
          </div>
          <div className="rounded-2xl border border-[#e6ddd0] bg-[#faf7f2] px-4 py-3 text-center">
            <strong className="block font-serif text-2xl font-semibold text-[#4b6b57]">
              {LIBRARY_STATS.totalAuthors.toLocaleString("tr-TR")}
            </strong>
            <span className="text-[11px] text-[#6b5d54]">
              {copy.statAuthors}
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="rounded-3xl border border-[#e6ddd0] bg-[#faf7f2] p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-lg">
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-[#6b5d54]"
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
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchAria}
              className="h-12 w-full rounded-full border border-[#e6ddd0] bg-white pl-11 pr-4 text-sm text-[#2b211b] placeholder:text-[#8b7d73] focus:border-[#c27838] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="book-sort-select"
              className="text-xs font-semibold text-[#6b5d54]"
            >
              {copy.sortLabel}
            </label>
            <select
              id="book-sort-select"
              value={sortBy}
              onChange={(event) =>
                handleSortChange(event.target.value as SortMode)
              }
              className="h-11 rounded-full border border-[#e6ddd0] bg-white px-4 text-xs font-semibold text-[#2b211b] focus:border-[#c27838] focus:outline-none sm:text-sm"
            >
              <option value="featured">{copy.sortFeatured}</option>
              <option value="title">{copy.sortTitle}</option>
              <option value="author">{copy.sortAuthor}</option>
              <option value="copies">{copy.sortCopies}</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange("tumu")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedCategory === "tumu"
                ? "bg-[#2b211b] text-[#f8f3eb]"
                : "border border-[#e6ddd0] bg-white text-[#6b5d54] hover:border-[#2b211b] hover:text-[#2b211b]"
            }`}
          >
            <span>{copy.allCategories}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                selectedCategory === "tumu"
                  ? "bg-white/15 text-[#f3cfa4]"
                  : "bg-[#faf7f2] text-[#6b5d54]"
              }`}
            >
              {categoryCounts.tumu}
            </span>
          </button>

          {BOOK_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-[#2b211b] text-[#f8f3eb]"
                    : "border border-[#e6ddd0] bg-white text-[#6b5d54] hover:border-[#2b211b] hover:text-[#2b211b]"
                }`}
              >
                <span>{category.label[lang]}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/15 text-[#f3cfa4]"
                      : "bg-[#faf7f2] text-[#6b5d54]"
                  }`}
                >
                  {categoryCounts[category.id] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs font-medium text-[#6b5d54]">
        <span>
          {copy.showingRange(
            filteredBooks.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1,
            Math.min(safePage * PAGE_SIZE, filteredBooks.length),
            filteredBooks.length.toLocaleString("tr-TR"),
          )}
        </span>
        {(query || selectedCategory !== "tumu") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("tumu");
              setPage(1);
            }}
            className="font-semibold text-[#9e5c24] transition hover:text-[#2b211b]"
          >
            {copy.resetFilters}
          </button>
        )}
      </div>

      {/* Book Grid */}
      {pagedBooks.length === 0 ? (
        <div className="rounded-3xl border border-[#e6ddd0] bg-[#faf7f2] p-12 text-center">
          <p className="font-serif text-2xl text-[#2b211b]">
            {copy.emptyResult(query)}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("tumu");
              setPage(1);
            }}
            className="mt-5 inline-flex h-11 items-center rounded-full bg-[#2b211b] px-6 text-xs font-semibold text-white transition hover:bg-[#3d3028]"
          >
            {copy.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pagedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[#e6ddd0] pt-8">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex h-10 items-center rounded-full border border-[#e6ddd0] bg-white px-4 text-xs font-semibold text-[#2b211b] transition hover:border-[#2b211b] disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← {copy.prevPage}
          </button>

          <span className="px-4 text-xs font-semibold text-[#6b5d54]">
            {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex h-10 items-center rounded-full border border-[#e6ddd0] bg-white px-4 text-xs font-semibold text-[#2b211b] transition hover:border-[#2b211b] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copy.nextPage} →
          </button>
        </div>
      )}
    </div>
  );
}
