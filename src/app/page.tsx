"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=88",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=88",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=88",
];

const drinks = [
  { name: "Mostar Filtre", note: "Bölgemizden özel karışım", price: "180 ₺", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=88" },
  { name: "Cold Brew", note: "18 saat yavaş demleme", price: "210 ₺", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=88" },
  { name: "Lotus Serisi", note: "Lotus, vanilya ve espresso", price: "240 ₺", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=88" },
];

const reviews = [
  { text: "Kahvenin yanında kendini evinde hissettiren nadir yerlerden. Kitap köşesi harika.", name: "Elif K." },
  { text: "Sakin, sıcak ve çok özenli bir atmosfer. Saatlerce kalmak isteyeceğiniz bir mekân.", name: "Mert A." },
  { text: "Mostar Filtresi ve Lotus Serisi favorilerimiz oldu. Tekrar gelmek kesin.", name: "Deniz Y." },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((v) => (v + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("show")),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="overflow-hidden bg-[#fbfaf7] text-[#252833]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#252833]/8 bg-[#fbfaf7]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between gap-3 px-5 lg:px-10">
          <a href="#" className="flex items-center gap-3" aria-label="Mostar ana sayfa">
            <Image
              src="/mostar-logo.jpeg"
              alt="Mostar Kitap ve Kahve"
              width={176}
              height={72}
              priority
              className="h-[52px] w-auto object-contain"
            />
          </a>
          <nav className="hidden items-center gap-9 text-sm font-bold md:flex">
            <a className="transition hover:text-[#ca8d2d]" href="#hakkimizda">Hikâyemiz</a>
            <a className="transition hover:text-[#ca8d2d]" href="#menu">Menü</a>
            <a className="transition hover:text-[#ca8d2d]" href="#yorumlar">Misafirler</a>
          </nav>
          <a href="#konum" className="group flex h-12 w-[150px] shrink-0 items-center justify-between whitespace-nowrap rounded-full bg-[#252833] pl-5 pr-1.5 text-[13px] font-bold leading-none text-white shadow-lg shadow-[#252833]/10 max-[420px]:w-[132px] max-[420px]:pl-4 sm:w-[158px]">
            <span>Bizi bulun</span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#edb84e] text-base text-[#252833] transition-transform group-hover:translate-x-0.5">↗</span>
          </a>
        </div>
      </header>

      <section className="mx-auto grid min-h-[760px] max-w-[1380px] items-center gap-10 px-5 pb-16 pt-32 lg:grid-cols-[44%_56%] lg:px-10 lg:pt-28">
        <div data-reveal className="reveal relative z-10 max-w-xl">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-black uppercase tracking-[3px] text-[#7d867f]">
            <span className="h-px w-9 bg-[#ca8d2d]" /> Kitap · Kahve · Sohbet
          </p>
          <h1 className="text-[54px] font-black leading-[0.91] tracking-[-4.5px] sm:text-[72px] lg:text-[88px]">
            Günün ritmi,<br />
            <span className="font-serif font-normal italic tracking-[-5px] text-[#ca8d2d]">bir sayfada kalsın.</span>
          </h1>
          <p className="mt-7 max-w-md text-base leading-7 text-[#68736e]">
            Sakin bir köşede iyi bir kahve, yeni açılmış bir kitap ve kendine ayırdığın vakit.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a href="#menu" className="group flex h-14 items-center gap-5 rounded-full bg-[#252833] pl-7 pr-2 text-sm font-bold text-white">
              Menüyü keşfet
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#edb84e] text-[#252833] transition-transform group-hover:rotate-[-45deg]">→</span>
            </a>
            <a href="#hakkimizda" className="border-b border-[#252833] pb-2 text-sm font-bold">Hikâyemiz <span className="ml-2 text-[#ca8d2d]">↓</span></a>
          </div>
        </div>

        <div data-reveal className="reveal relative h-[520px] lg:h-[610px]">
          <div className="absolute -right-20 top-12 h-[82%] w-[76%] rounded-bl-[140px] bg-[#d9ad63]" />
          <div className="absolute bottom-0 right-0 h-[92%] w-[86%] overflow-hidden rounded-t-[170px] rounded-b-[24px] shadow-[0_30px_70px_rgba(29,43,39,.16)]">
            {slides.map((slide, index) => (
              <div key={slide} className={`absolute inset-0 transition-all duration-[1200ms] ${index === activeSlide ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}>
                <Image src={slide} alt="Mostar kafe atmosferi" fill priority={index === 0} sizes="(max-width:1024px) 90vw, 52vw" className="object-cover" />
              </div>
            ))}
            <div className="absolute bottom-5 right-5 z-10 flex gap-2">
              {slides.map((_, index) => (
                <button key={index} onClick={() => setActiveSlide(index)} aria-label={`${index + 1}. görsel`} className={`h-2 rounded-full transition-all ${index === activeSlide ? "w-8 bg-[#edb84e]" : "w-2 bg-white/70"}`} />
              ))}
            </div>
          </div>
          <div className="absolute bottom-8 left-0 z-20 grid grid-cols-[8px_65px_1fr] items-center gap-2 rounded-2xl border border-black/10 bg-[#fdfbf6] px-5 py-4 shadow-xl">
            <span className="h-2 w-2 rounded-full bg-[#69a36a]" />
            <div><small className="block text-[9px] text-[#7d867f]">Şu an</small><strong>Açık</strong></div>
            <p className="text-[10px] text-[#7d867f]">09:00—23:00</p>
          </div>
        </div>
      </section>

      <div className="flex h-16 items-center justify-around bg-[#252833] px-5 text-[9px] font-black uppercase tracking-[2.2px] text-white sm:text-[11px]">
        <span>Özel karışımlar</span><b className="text-[#edb84e]">✦</b><span>Kitap sohbetleri</span><b className="hidden text-[#edb84e] sm:block">✦</b><span className="hidden sm:block">Huzurlu atmosfer</span>
      </div>

      <section id="hakkimizda" className="mx-auto grid max-w-[1380px] items-center gap-10 px-5 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <div data-reveal className="reveal relative h-[420px] overflow-hidden rounded-t-[180px] rounded-b-[18px] lg:h-[530px]">
          <Image src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=90" alt="Seçilmiş kitaplar" fill sizes="(max-width:1024px) 100vw, 48vw" className="object-cover" />
          <div className="absolute bottom-5 right-5 grid h-32 w-32 rotate-3 place-items-center rounded-full bg-[#edb84e] text-center shadow-xl">
            <div><strong className="block text-3xl">500+</strong><small className="block text-[9px] font-black uppercase">Kitap seni bekliyor</small></div>
          </div>
        </div>
        <div data-reveal className="reveal lg:px-12">
          <p className="mb-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[3px] text-[#7d867f]"><span className="h-px w-9 bg-[#ca8d2d]" /> Hikâyemiz</p>
          <h2 className="text-5xl font-black leading-[.92] tracking-[-3.5px] sm:text-7xl">Bir durak,<br />binlerce sayfa.</h2>
          <p className="mt-7 max-w-xl text-[15px] leading-8 text-[#68736e]">Şehrin temposundan uzaklaşmak isteyenler için tasarlandı. Kahveni yudumlarken yeni bir dünyaya kapak açabileceğin, hikâyelerin masadan masaya aktığı bir yer.</p>
          <div className="mt-8 grid grid-cols-3 border-t border-[#dcd7cb] pt-6">
            {[["12","özel kahve"],["500+","kitap"],["7/7","açık"]].map(([value,label]) => (
              <div key={label} className="border-r border-[#dcd7cb] last:border-0 [&:not(:first-child)]:pl-5">
                <strong className="block text-3xl text-[#ca8d2d]">{value}</strong><span className="text-[10px] text-[#7d867f]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="bg-[#f0ede5] px-5 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1380px]">
          <div data-reveal className="reveal mb-10 flex items-end justify-between">
            <div><p className="mb-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[3px] text-[#7d867f]"><span className="h-px w-9 bg-[#ca8d2d]" /> Mostar’dan</p><h2 className="text-5xl font-black tracking-[-3.5px] sm:text-7xl">Günün favorileri</h2></div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {drinks.map((drink, index) => (
              <article data-reveal key={drink.name} className="reveal group overflow-hidden rounded-[20px] border border-black/10 bg-[#fdfbf6]">
                <div className="relative h-[280px] overflow-hidden">
                  <Image src={drink.image} alt={drink.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#fdfbf6] text-[10px] font-black">0{index + 1}</span>
                </div>
                <div className="flex min-h-28 items-start justify-between gap-4 p-6">
                  <div><h3 className="text-lg font-black">{drink.name}</h3><p className="mt-2 text-xs text-[#7d867f]">{drink.note}</p></div>
                  <strong className="text-sm text-[#ca8d2d]">{drink.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="yorumlar" className="mx-auto max-w-[1380px] px-5 py-24 lg:px-10 lg:py-28">
        <div data-reveal className="reveal mb-10 flex items-end justify-between">
          <div><p className="mb-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[3px] text-[#7d867f]"><span className="h-px w-9 bg-[#ca8d2d]" /> Misafir notları</p><h2 className="text-5xl font-black leading-[.92] tracking-[-3.5px] sm:text-7xl">Sıcak kalplerden<br />iyi sözler.</h2></div>
          <a href="https://www.google.com/maps/search/?api=1&query=Mostar+Kitap+Kahve,+Sahabiye,+Açık+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri" target="_blank" rel="noopener noreferrer" className="hidden h-[72px] items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 shadow-lg sm:flex">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-black/10 text-xl font-serif font-black text-[#4285f4]">G</span>
            <span><strong className="block text-xs">Google</strong><small className="mt-1 block text-[9px] text-[#7d867f]"><b className="tracking-widest text-[#ca8d2d]">★★★★★</b> Yorumları gör</small></span>
          </a>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <article data-reveal key={review.name} className={`reveal rounded-[26px] border border-black/10 p-7 ${index === 1 ? "bg-[#eee3cc] md:mt-10" : "bg-[#fdfbf6]"}`}>
              <div className="text-xs tracking-[2px] text-[#ca8d2d]">★★★★★</div>
              <blockquote className="mt-5 min-h-32 font-serif text-[19px] leading-7">“{review.text}”</blockquote>
              <div className="mt-5 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#252833] text-xs font-black text-white">{review.name.charAt(0)}</span><div><strong className="block text-xs">{review.name}</strong><small className="text-[9px] text-[#7d867f]">Google yorumları</small></div></div>
            </article>
          ))}
        </div>
      </section>

      <section id="konum" className="mx-auto mb-20 grid max-w-[1380px] overflow-hidden rounded-[24px] border border-black/10 bg-[#fdfbf6] px-5 lg:grid-cols-[36%_64%] lg:px-0">
        <div data-reveal className="reveal flex flex-col justify-center py-12 lg:px-12">
          <p className="mb-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[3px] text-[#7d867f]"><span className="h-px w-9 bg-[#ca8d2d]" /> Konum</p>
          <h2 className="text-5xl font-black leading-[.92] tracking-[-3.5px]">Bizi bulmak<br />çok kolay.</h2>
          <address className="mt-7 text-sm not-italic leading-7 text-[#68736e]"><strong className="block text-[#252833]">Mostar Kitap Kahve</strong>Sahabiye, Açık Sk. No:8/C<br />38010 Kocasinan / Kayseri</address>
          <a href="https://www.google.com/maps/dir/?api=1&destination=Mostar+Kitap+Kahve,+Sahabiye,+Açık+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri" target="_blank" rel="noopener noreferrer" className="mt-7 flex w-fit items-center gap-3 border-b border-[#252833] pb-2 text-xs font-black">Yol tarifi al <span className="text-[#ca8d2d]">↗</span></a>
        </div>
        <div className="h-[360px] lg:h-[460px]">
          <iframe title="Mostar Kitap Kahve konumu" src="https://www.google.com/maps?q=Mostar+Kitap+Kahve,+Sahabiye,+Açık+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri&output=embed" className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1380px] items-center justify-between border-t border-black/10 px-5 py-8 lg:px-10">
        <a href="#" aria-label="Mostar ana sayfa">
          <Image src="/mostar-logo.jpeg" alt="Mostar Kitap ve Kahve" width={150} height={62} className="h-[52px] w-auto object-contain" />
        </a>
        <p className="hidden text-xs text-[#68736e] sm:block">Her gün 09:00 — 23:00</p>
        <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-black/10 transition hover:bg-[#252833] hover:text-white">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
        </a>
      </footer>
    </main>
  );
}
