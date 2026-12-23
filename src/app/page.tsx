"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const menuItems = [
  {
    name: "Mostar Filtresi",
    detail: "Mevsimlik özel karışım",
    price: "180 ₺",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Cold Brew",
    detail: "18 saat soğuk demleme",
    price: "210 ₺",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Lotus Serisi",
    detail: "Lotus, vanilya ve espresso",
    price: "240 ₺",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=85",
  },
];

const reviews = [
  {
    quote: "Kahvenin yanında kendini evinde hissettiren nadir yerlerden. Kitap köşesi harika.",
    name: "Elif K.",
    detail: "Google yorumları",
  },
  {
    quote: "Sakin, sıcak ve çok özenli bir atmosfer. Arkadaşlarla saatlerce kalmak istedin.",
    name: "Mert A.",
    detail: "Google yorumları",
  },
  {
    quote: "Mostar Filtresi ve Lotus Serisi favorilerimiz oldu. Tekrar gelmek kesin.",
    name: "Deniz Y.",
    detail: "Google yorumları",
  },
];

export default function Home() {
  const menuRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const heroSlides = [
    "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=88",
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=88",
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=88",
  ];

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  const moveMenu = (direction: number) => {
    const track = menuRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * Math.min(track.clientWidth * 0.82, 420), behavior: "smooth" });
  };

  return (
    <main>
      <header className="header">
        <a className="brand" href="#" aria-label="Mostar ana sayfa">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <path d="M32 16v34" />
              <path d="M32 20C25 14 17 13 8 14v31c9-1 17 0 24 6 7-6 15-7 24-6V14c-9-1-17 0-24 6Z" />
              <path d="M14 22c5 0 9 1 13 4M14 29c5 0 9 1 13 4M37 26c4-3 8-4 13-4M37 33c4-3 8-4 13-4" />
            </svg>
          </span>
          <span><strong>mostar</strong><small>kitap &amp; kahve</small></span>
        </a>
        <nav className="nav" aria-label="Ana navigasyon">
          <a href="#hakkimizda">Hakkımızda</a>
          <a href="#menu">Menü</a>
          <a href="#iletisim">İletişim</a>
        </nav>
        <a className="header-cta" href="#menu">Masanı bul <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy" data-reveal>
          <p className="kicker"><span /> Kitap · Kahve · Sohbet</p>
          <h1>Günün ritmi,<br /><em>bir kitapta kalsın.</em></h1>
          <p className="hero-lead">
            Sakin bir köşede iyi bir kahve, yeni açılmış bir kitap ve
            kendine ayırdığın vakit.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#menu">Menüyü keşfet <span>→</span></a>
            <a className="button button-link" href="#hakkimizda">Bizi tanı <span>↓</span></a>
          </div>
        </div>
        <div className="hero-media" data-reveal>
          <div className="hero-photo">
            {heroSlides.map((slide, index) => (
              <div
                className={`hero-slide ${index === activeSlide ? "active" : ""}`}
                key={slide}
                aria-hidden={index !== activeSlide}
              >
                <Image
                  src={slide}
                  alt={index === 0 ? "Mostar’da sıcak ve huzurlu bir masa" : "Mostar kafe atmosferi"}
                  fill
                  sizes="(max-width: 900px) 100vw, 55vw"
                  priority={index === 0}
                />
              </div>
            ))}
            <div className="slide-controls" aria-label="Kafe görselleri">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  className={index === activeSlide ? "active" : ""}
                  aria-label={`${index + 1}. görsel`}
                  aria-current={index === activeSlide}
                  onClick={() => setActiveSlide(index)}
                  key={slide}
                />
              ))}
            </div>
          </div>
          <div className="opening-card">
            <span className="status-dot" />
            <div><small>Şu an</small><strong>Açık</strong></div>
            <p>09:00 — 23:00</p>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Hizmetler">
        <span>Özel karışımlar</span><i>✦</i>
        <span>Kitap sohbetleri</span><i>✦</i>
        <span>Huzurlu atmosfer</span><i>✦</i>
        <span>Taze tatlar</span>
      </div>

      <section className="story" id="hakkimizda">
        <div className="story-photo" data-reveal>
          <Image
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=90"
            alt="Ahşap masada seçilmiş kitaplar"
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
          />
          <div className="photo-label"><strong>500+</strong><span>kitap seni bekliyor</span></div>
        </div>
        <div className="story-copy" data-reveal>
          <p className="kicker"><span /> Hikâyemiz</p>
          <h2>Bir durak,<br />binlerce sayfa.</h2>
          <p>
            Mostar, şehrin temposundan uzaklaşmak isteyenler için tasarlandı.
            Kahveni yudumlarken yeni bir dünyaya kapak açabileceğin,
            yaşanmışlıkların masadan masaya aktığı bir yer.
          </p>
          <div className="story-details">
            <div><strong>12</strong><span>özel kahve</span></div>
            <div><strong>500+</strong><span>kitap</span></div>
            <div><strong>7/7</strong><span>açık</span></div>
          </div>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker"><span /> Mostar’dan</p>
            <h2>Günün favorileri</h2>
          </div>
          <div className="carousel-actions">
            <button type="button" aria-label="Önceki ürün" onClick={() => moveMenu(-1)}>←</button>
            <button type="button" aria-label="Sonraki ürün" onClick={() => moveMenu(1)}>→</button>
          </div>
        </div>
        <div className="menu-grid" ref={menuRef}>
          {menuItems.map((item, index) => (
            <article className="menu-card" data-reveal key={item.name} style={{ "--delay": `${index * 120}ms` } as CSSProperties}>
              <div className="menu-image">
                <span>0{index + 1}</span>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                />
              </div>
              <div className="menu-info">
                <div><h3>{item.name}</h3><p>{item.detail}</p></div>
                <strong>{item.price}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="reviews" data-reveal>
        <div className="reviews-heading">
          <div>
            <p className="kicker"><span /> Misafir notları</p>
            <h2>Sıcak kalplerden<br />iyi sözler.</h2>
          </div>
          <a
            className="google-rating"
            href="https://www.google.com/maps/search/?api=1&query=Mostar+Kitap+Kahve,+Sahabiye,+Açık+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Haritalar’da Mostar Kitap ve Kahve ara"
          >
            <span className="google-g">G</span>
            <div><strong>Google</strong><small><b>★★★★★</b> Yorumları gör</small></div>
          </a>
        </div>
        <div className="review-bubbles">
          {reviews.map((review, index) => (
            <article className={`review-bubble bubble-${index + 1}`} key={review.name}>
              <div className="review-stars" aria-label="5 üzerinden 5 yıldız">★★★★★</div>
              <blockquote>“{review.quote}”</blockquote>
              <div className="review-person">
                <span>{review.name.charAt(0)}</span>
                <div><strong>{review.name}</strong><small>{review.detail}</small></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="location" id="iletisim" aria-label="Mostar Kitap Kahve konumu" data-reveal>
        <div className="location-copy">
          <p className="kicker"><span /> Konum</p>
          <h3>Bizi bulmak<br />çok kolay.</h3>
          <address>
            Sahabiye, Açık Sk. No:8/C<br />
            38010 Kocasinan / Kayseri
          </address>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Mostar+Kitap+Kahve,+Sahabiye,+Açık+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Haritalar’da aç <span>↗</span>
          </a>
        </div>
        <div className="map-frame">
          <iframe
            title="Mostar Kitap Kahve Google Haritalar konumu"
            src="https://www.google.com/maps?q=Mostar+Kitap+Kahve,+Sahabiye,+Açık+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#"><strong>mostar</strong><span>kitap &amp; kahve</span></a>
        <p>Her gün 09:00 — 23:00</p>
        <div className="social">
          <a
            className="instagram-link"
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </footer>
    </main>
  );
}
