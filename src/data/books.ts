import rawBooks from "@/data/books.json";
import type { Lang } from "@/components/LanguageProvider";

export type BookCategoryId =
  | "edebiyat"
  | "islam"
  | "tarih"
  | "cocuk"
  | "felsefe"
  | "psikoloji"
  | "kultur";

export interface BookEntry {
  id: number;
  title: string;
  author: string;
  copies: number;
  category: BookCategoryId;
  isbn?: string;
}

export interface BookCategoryMeta {
  id: BookCategoryId;
  label: Record<Lang, string>;
  accent: string;
}

export const LIBRARY_BOOKS: BookEntry[] = rawBooks as BookEntry[];

export const BOOK_CATEGORIES: BookCategoryMeta[] = [
  {
    id: "edebiyat",
    label: { tr: "Edebiyat & Roman", en: "Literature & Fiction" },
    accent: "#9e5c24",
  },
  {
    id: "islam",
    label: { tr: "İslam & Tasavvuf", en: "Islamic Studies & Spirituality" },
    accent: "#4b6b57",
  },
  {
    id: "tarih",
    label: { tr: "Tarih & Toplum", en: "History & Society" },
    accent: "#7b4b31",
  },
  {
    id: "cocuk",
    label: { tr: "Çocuk & Gençlik", en: "Children & Youth" },
    accent: "#c27838",
  },
  {
    id: "felsefe",
    label: { tr: "Felsefe & Düşünce", en: "Philosophy & Thought" },
    accent: "#555068",
  },
  {
    id: "psikoloji",
    label: { tr: "Psikoloji & Gelişim", en: "Psychology & Growth" },
    accent: "#3d6a73",
  },
  {
    id: "kultur",
    label: { tr: "Bilim, Sanat & Sinema", en: "Science, Art & Cinema" },
    accent: "#865465",
  },
];

export const CATEGORY_MAP: Record<BookCategoryId, BookCategoryMeta> =
  Object.fromEntries(BOOK_CATEGORIES.map((c) => [c.id, c])) as Record<
    BookCategoryId,
    BookCategoryMeta
  >;

export const LIBRARY_STATS = {
  totalTitles: LIBRARY_BOOKS.length,
  totalCopies: LIBRARY_BOOKS.reduce((sum, book) => sum + book.copies, 0),
  totalAuthors: new Set(
    LIBRARY_BOOKS.map((book) => normalizeTurkish(book.author)),
  ).size,
};

export function normalizeTurkish(value: string): string {
  return value
    .toLocaleLowerCase("tr-TR")
    .replace(/[ç]/g, "c")
    .replace(/[ğ]/g, "g")
    .replace(/[ıİ]/g, "i")
    .replace(/[ö]/g, "o")
    .replace(/[ş]/g, "s")
    .replace(/[ü]/g, "u")
    .replace(/[â]/g, "a")
    .replace(/[î]/g, "i")
    .replace(/[û]/g, "u")
    .replace(/[é]/g, "e")
    .trim();
}
