import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#faf7f2] px-5 text-[#1f242d]">
      <div className="max-w-md rounded-[28px] border border-[#e5ded0] bg-[#fdfbf7] p-8 text-center shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c47e12]">
          404 · Sayfa Bulunamadı
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#1f242d]">
          Aradığınız sayfa raflarda yok.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#5b636b]">
          Bağlantı değişmiş veya kaldırılmış olabilir. Ana sayfaya dönerek
          menümüzü ve kitap köşemizi keşfedebilirsiniz.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex h-12 items-center gap-3 rounded-full bg-[#1f242d] px-6 text-sm font-bold text-white transition hover:bg-[#2b323d]"
        >
          Ana Sayfaya Dön
        </Link>
      </div>
    </main>
  );
}
