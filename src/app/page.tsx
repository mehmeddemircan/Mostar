import Image from "next/image";
import { CopyAddressButton } from "@/components/CopyAddressButton";
import { HeroSlider } from "@/components/HeroSlider";
import { MenuShowcase } from "@/components/MenuShowcase";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteHeader } from "@/components/SiteHeader";
import { GUEST_REVIEWS, HERO_SLIDES, SITE_INFO } from "@/data/mostar";

const ATMOSPHERE_PILLARS = [
  {
    title: "Raflarda 500+ Kitap",
    description:
      "Edebiyat, tarih, felsefe ve güncel romanlardan oluşan kitaplığımızdan dilediğinizi seçip kahvenize eşlik ettirebilirsiniz.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 fill-none stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    title: "Rahat Çalışma Masaları",
    description:
      "Doğal gün ışığı alan geniş ahşap masalar, kesintisiz Wi-Fi ve her köşede priz imkânıyla odağınızı koruyun.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 fill-none stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M2 20h20" />
      </svg>
    ),
  },
  {
    title: "Taze Kavrum & Demleme",
    description:
      "Günlük çekilen nitelikli çekirdeklerden filtre kahve, V60, 18 saatlik Cold Brew ve sıcak sohbetler.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 fill-none stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <path d="M6 2v3M10 2v3M14 2v3" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#2b211b]">
      <RevealObserver />
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pt-36 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-10 lg:pb-24">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#e6ddd0] bg-[#faf7f2] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6b5d54]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#c27838]"
                aria-hidden="true"
              />
              Sahabiye, Kayseri · Kitap &amp; Kahve
            </p>

            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.04] tracking-[-0.02em] text-[#2b211b] sm:text-6xl lg:text-[72px]">
              Kahve kokusu,
              <span className="mt-1 block italic text-[#9e5c24]">
                açık bir sayfa.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6b5d54] sm:text-lg">
              Şehrin gürültüsüne kısa bir ara verin. Ahşap masalarda taze
              demlenmiş bir fincan, raflarda sizi bekleyen yeni bir hikâye ve
              tahtamızda yazdığı gibi: muhabbet sonsuz.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="group inline-flex h-[52px] items-center gap-3.5 rounded-full bg-[#2b211b] pl-6 pr-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3d3028] active:scale-[0.98]"
              >
                <span>Menüye Göz At</span>
                <span
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#c27838] text-white transition-transform group-hover:translate-x-0.5"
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
              </a>

              <a
                href="#konum"
                className="inline-flex h-[52px] items-center gap-2 rounded-full border border-[#dccfbc] bg-white px-6 text-sm font-semibold text-[#2b211b] transition hover:border-[#2b211b] active:scale-[0.98]"
              >
                <span>Konum &amp; Yol Tarifi</span>
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-[#9e5c24]"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 rounded-3xl border border-[#e6ddd0] bg-[#faf7f2] p-5">
              <div>
                <dt className="text-xs font-medium text-[#6b5d54]">
                  Kitap Arşivi
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-[#2b211b] sm:text-3xl">
                  500+
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#6b5d54]">
                  Özel Reçete
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-[#2b211b] sm:text-3xl">
                  12+
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#6b5d54]">Her Gün</dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-[#2b211b] sm:text-3xl">
                  09–23
                </dd>
              </div>
            </dl>
          </div>

          <HeroSlider />
        </section>

        {/* Menu Section - Right after Hero for effortless discovery */}
        <section
          id="menu"
          className="scroll-mt-24 border-y border-[#e6ddd0]/80 bg-[#faf7f2] px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1320px]">
            <div
              data-reveal
              className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9e5c24]">
                  <span
                    className="h-px w-8 bg-[#c27838]"
                    aria-hidden="true"
                  />
                  Mostar Menüsü
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-[#2b211b] sm:text-5xl">
                  Günün favorileri ve{" "}
                  <span className="italic text-[#9e5c24]">tam seçki.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#6b5d54]">
                İmza içeceklerimize dokunarak ilgili kategoriye geçebilir veya
                aşağıdan sıcak, soğuk kahve ve tatlılarımızı arayabilirsiniz.
              </p>
            </div>

            <MenuShowcase />
          </div>
        </section>

        {/* Story / About */}
        <section
          id="hakkimizda"
          className="scroll-mt-24 mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24"
        >
          <div data-reveal className="relative">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[32px] border border-[#e6ddd0] bg-[#efe7da] shadow-[0_24px_60px_-24px_rgba(43,33,27,0.18)]">
              <Image
                src="/mostar-kitaplik.jpg"
                alt="Mostar Kitap ve Kahve okuma masaları ve kitaplığı"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 right-4 grid h-28 w-28 place-items-center rounded-full border-4 border-white bg-[#c27838] text-center text-[#fffdf9] shadow-xl sm:right-8 sm:h-32 sm:w-32">
              <div>
                <strong className="block font-serif text-2xl font-semibold leading-none sm:text-3xl">
                  500+
                </strong>
                <span className="mt-1 block max-w-[84px] text-[10px] font-semibold uppercase leading-tight tracking-wider text-[#fffdf9]/95">
                  Seçkin kitap rafta
                </span>
              </div>
            </div>
          </div>

          <div
            data-reveal
            className="rounded-3xl border border-[#e6ddd0]/85 bg-[#faf7f2]/75 p-8 shadow-sm sm:p-10"
          >
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9e5c24]">
              <span className="h-px w-8 bg-[#c27838]" aria-hidden="true" />
              Hikâyemiz
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#2b211b] sm:text-5xl">
              Sahabiye’de
              <span className="block italic text-[#9e5c24]">
                ikinci oturma odanız.
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#6b5d54]">
              Adını farklı hikâyeleri birleştiren tarihi köprüden alan Mostar
              Kitap &amp; Kahve, günün telaşından uzaklaşıp nefes almak
              isteyenler için kuruldu. İster sabah filtre kahvenizle yeni bir
              bölüme başlayın, ister akşamüstü dostlarınızla uzun bir sohbete
              oturun.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#6b5d54]">
              Raflarımızdaki her kitap ve tezgâhtan çıkan her fincan aynı özenin
              parçası: acele etmeden, keyifle vakit geçirebileceğiniz samimi bir
              mahalle durağı.
            </p>

            <div className="mt-9 grid grid-cols-3 gap-4 rounded-2xl border border-[#e6ddd0] bg-white p-5">
              <div className="border-r border-[#e6ddd0] pr-3">
                <strong className="block font-serif text-2xl font-semibold text-[#9e5c24] sm:text-3xl">
                  12+
                </strong>
                <span className="mt-1 block text-xs text-[#6b5d54]">
                  Özel kahve
                </span>
              </div>
              <div className="border-r border-[#e6ddd0] px-2">
                <strong className="block font-serif text-2xl font-semibold text-[#4b6b57] sm:text-3xl">
                  500+
                </strong>
                <span className="mt-1 block text-xs text-[#6b5d54]">
                  Seçkin kitap
                </span>
              </div>
              <div className="pl-2">
                <strong className="block font-serif text-2xl font-semibold text-[#2b211b] sm:text-3xl">
                  7/7
                </strong>
                <span className="mt-1 block text-xs text-[#6b5d54]">
                  Haftanın her günü
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery & Atmosphere */}
        <section
          id="galeri"
          className="scroll-mt-24 border-y border-[#e6ddd0]/80 bg-[#faf7f2] px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1320px]">
            <div
              data-reveal
              className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9e5c24]">
                  <span
                    className="h-px w-8 bg-[#c27838]"
                    aria-hidden="true"
                  />
                  Mekân &amp; Atmosfer
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-[#2b211b] sm:text-5xl">
                  Okumak, üretmek ve{" "}
                  <span className="italic text-[#9e5c24]">
                    dinlenmek için.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#6b5d54]">
                Yumuşak aydınlatma, rahat koltuklar ve her masadan ulaşılabilen
                kitaplıklarla günün her saatine uyum sağlayan sıcak bir ortam.
              </p>
            </div>

            <div data-reveal className="grid gap-6 md:grid-cols-3">
              {HERO_SLIDES.map((photo) => (
                <figure
                  key={photo.src}
                  className="group overflow-hidden rounded-3xl border border-[#e6ddd0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f7f4ef]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-5">
                    <span className="inline-block rounded-full bg-[#faf7f2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9e5c24]">
                      {photo.tag}
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6b5d54]">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div data-reveal className="mt-8 grid gap-6 md:grid-cols-3">
              {ATMOSPHERE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#e6ddd0] bg-white p-7 shadow-sm transition hover:border-[#c27838]/60"
                >
                  <span className="inline-grid h-10 w-10 place-items-center rounded-2xl bg-[#faf7f2] text-[#9e5c24]">
                    {pillar.icon}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#2b211b]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6b5d54]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-reveal
              className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#e6ddd0] bg-[#2b211b] px-6 py-6 text-[#f8f3eb] shadow-sm sm:px-8"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e3a86b]">
                  Toplantı &amp; Kitap Kulübü
                </p>
                <p className="mt-1 text-sm text-[#e6ddd0]">
                  Özel etkinlik ve grup buluşmalarınız için WhatsApp üzerinden
                  kolayca masa ayırtabilirsiniz.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_INFO.whatsappReservationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-bold text-[#0f2918] transition hover:bg-[#2ee070] active:scale-95"
                >
                  <span>WhatsApp ile Rezervasyon</span>
                </a>
                <a
                  href="#konum"
                  className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 text-xs font-semibold text-white transition hover:border-white active:scale-95"
                >
                  İletişim &amp; Konum
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Guest Reviews */}
        <section
          id="yorumlar"
          className="scroll-mt-24 mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div
            data-reveal
            className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9e5c24]">
                <span className="h-px w-8 bg-[#c27838]" aria-hidden="true" />
                Misafir Notları
              </p>
              <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#2b211b] sm:text-5xl">
                Masanızdan kalan
                <span className="block italic text-[#9e5c24]">
                  güzel anılar.
                </span>
              </h2>
            </div>

            <a
              href={SITE_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3.5 rounded-2xl border border-[#e6ddd0] bg-[#faf7f2] px-4 py-3 shadow-sm transition hover:border-[#2b211b]"
            >
              <span
                className="grid h-10 w-10 place-items-center rounded-full border border-[#e6ddd0] bg-white font-serif text-lg font-bold text-[#4285f4]"
                aria-hidden="true"
              >
                G
              </span>
              <span>
                <strong className="block text-xs font-semibold text-[#2b211b]">
                  Google Haritalar
                </strong>
                <small className="mt-0.5 block text-[11px] text-[#6b5d54]">
                  <span className="mr-1 text-[#c27838]">★★★★★</span>
                  Yorumları incele ↗
                </small>
              </span>
            </a>
          </div>

          <div data-reveal className="grid gap-6 md:grid-cols-3">
            {GUEST_REVIEWS.map((review, index) => (
              <article
                key={review.name}
                className={`flex flex-col justify-between rounded-3xl border border-[#e6ddd0] p-7 shadow-sm transition hover:-translate-y-1 ${
                  index === 1 ? "bg-[#f3eadb]/85" : "bg-[#faf7f2]/75"
                }`}
              >
                <div>
                  <div
                    className="text-xs tracking-[0.2em] text-[#c27838]"
                    aria-label="5 üzerinden 5 yıldız"
                  >
                    ★★★★★
                  </div>
                  <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#2b211b]">
                    “{review.text}”
                  </blockquote>
                </div>

                <div className="mt-7 flex items-center gap-3 border-t border-[#e6ddd0]/80 pt-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2b211b] text-xs font-semibold text-[#f8f3eb]">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <strong className="block text-sm font-semibold text-[#2b211b]">
                      {review.name}
                    </strong>
                    <small className="block text-xs text-[#6b5d54]">
                      {review.role}
                    </small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Location & Contact */}
        <section
          id="konum"
          className="scroll-mt-24 mx-auto max-w-[1320px] px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24"
        >
          <div
            data-reveal
            className="grid overflow-hidden rounded-[32px] border border-[#e6ddd0] bg-[#faf7f2]/85 shadow-sm lg:grid-cols-[42%_58%]"
          >
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9e5c24]">
                  <span className="h-px w-8 bg-[#c27838]" aria-hidden="true" />
                  Konum &amp; İletişim
                </p>
                <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-[-0.02em] text-[#2b211b] sm:text-5xl">
                  Kahveye
                  <span className="block italic text-[#9e5c24]">
                    bekleriz.
                  </span>
                </h2>

                <div className="mt-8 space-y-5 text-sm text-[#6b5d54]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2b211b]">
                      Adres
                    </p>
                    <address className="mt-1.5 not-italic leading-relaxed">
                      <strong className="block font-semibold text-[#2b211b]">
                        {SITE_INFO.brand}
                      </strong>
                      {SITE_INFO.addressLine1}
                      <br />
                      {SITE_INFO.addressLine2}
                    </address>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2b211b]">
                      Çalışma Saatleri
                    </p>
                    <p className="mt-1.5 flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full bg-[#4b6b57]"
                        aria-hidden="true"
                      />
                      <span>
                        {SITE_INFO.days}:{" "}
                        <strong className="text-[#2b211b]">
                          {SITE_INFO.hours}
                        </strong>
                      </span>
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2b211b]">
                      İletişim
                    </p>
                    <div className="mt-2 flex flex-col gap-2">
                      <a
                        href={SITE_INFO.phoneHref}
                        className="inline-flex w-fit items-center gap-2 font-semibold text-[#2b211b] transition hover:text-[#9e5c24]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 fill-none stroke-[#9e5c24]"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        <span>{SITE_INFO.phone}</span>
                      </a>
                      <a
                        href={SITE_INFO.emailHref}
                        className="inline-flex w-fit items-center gap-2 text-[#6b5d54] transition hover:text-[#2b211b]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 fill-none stroke-[#9e5c24]"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <span>{SITE_INFO.email}</span>
                      </a>
                      <a
                        href={SITE_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 text-[#6b5d54] transition hover:text-[#9e5c24]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 fill-none stroke-[#9e5c24]"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <circle cx="12" cy="12" r="4" />
                          <circle
                            cx="17.5"
                            cy="6.5"
                            r="0.8"
                            fill="currentColor"
                            stroke="none"
                          />
                        </svg>
                        <span>{SITE_INFO.instagramHandle}</span>
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#e6ddd0] bg-white p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2b211b]">
                      Toplantı &amp; Etkinlik Rezervasyonu
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6b5d54]">
                      Toplantı, okuma grubu veya özel etkinlik rezervasyonları
                      için WhatsApp üzerinden bize ulaşabilirsiniz.
                    </p>
                    <a
                      href={SITE_INFO.whatsappReservationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-bold text-[#0f2918] transition hover:bg-[#2ee070] active:scale-95"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.08c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.08.13.08.73-.16 1.41z" />
                      </svg>
                      <span>WhatsApp’tan İletişime Geç</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#2b211b] pl-5 pr-2 text-xs font-semibold text-[#f8f3eb] transition hover:bg-[#3d3028] active:scale-95"
                >
                  <span>Yol Tarifi Al</span>
                  <span
                    className="grid h-8 w-8 place-items-center rounded-full bg-[#c27838] text-[#fffdf9] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 fill-none stroke-current"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7M17 7H8M17 7v9" />
                    </svg>
                  </span>
                </a>
                <a
                  href={SITE_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center rounded-full border border-[#e6ddd0] bg-[#fffdf9] px-5 text-xs font-semibold text-[#2b211b] transition hover:border-[#2b211b] active:scale-95"
                >
                  Haritada Gör
                </a>
                <CopyAddressButton address={SITE_INFO.fullAddress} />
              </div>
            </div>

            <div className="min-h-[340px] border-t border-[#e6ddd0] bg-[#efe7da] lg:min-h-[460px] lg:border-l lg:border-t-0">
              <iframe
                title="Mostar Kitap Kahve konumu"
                src={SITE_INFO.mapsEmbedUrl}
                className="h-full min-h-[340px] w-full border-0 lg:min-h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e6ddd0] bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 px-5 pb-24 pt-10 sm:flex-row sm:items-center sm:px-8 lg:px-10 lg:pb-10">
          <div className="flex items-center gap-4">
            <Image
              src="/mostar-logo.jpeg"
              alt="Mostar Kitap ve Kahve"
              width={210}
              height={86}
              className="h-14 w-auto object-contain mix-blend-multiply sm:h-16"
            />
            <div className="hidden border-l border-[#e6ddd0] pl-4 text-xs text-[#6b5d54] sm:block">
              <p className="font-semibold text-[#2b211b]">
                {SITE_INFO.addressLine1}
              </p>
              <p className="mt-0.5">
                {SITE_INFO.days} · {SITE_INFO.hours}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-semibold text-[#2b211b] transition hover:text-[#9e5c24]"
                >
                  {SITE_INFO.phone}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_INFO.emailHref}
                  className="transition hover:text-[#2b211b]"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#6b5d54]">
            <a href="#menu" className="transition hover:text-[#2b211b]">
              Menü
            </a>
            <a href="#hakkimizda" className="transition hover:text-[#2b211b]">
              Hikâyemiz
            </a>
            <a href="#galeri" className="transition hover:text-[#2b211b]">
              Galeri &amp; Ortam
            </a>
            <a href="#yorumlar" className="transition hover:text-[#2b211b]">
              Misafirler
            </a>
            <a href="#konum" className="transition hover:text-[#2b211b]">
              İletişim
            </a>
            <a
              href="#"
              aria-label="Sayfa başına dön"
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[#e6ddd0] bg-[#fffdf9] px-3.5 text-xs font-semibold text-[#2b211b] transition hover:border-[#2b211b]"
            >
              Yukarı ↑
            </a>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#e6ddd0] bg-[#fffdf9] text-[#2b211b] transition hover:border-[#2b211b] hover:bg-[#2b211b] hover:text-[#f8f3eb]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-current"
                strokeWidth="1.7"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Quick Access Bar */}
      <nav
        aria-label="Mobil hızlı erişim"
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between gap-2 rounded-full border border-[#e6ddd0] bg-white/95 p-1.5 shadow-[0_14px_35px_-10px_rgba(43,33,27,0.28)] backdrop-blur-xl lg:hidden"
      >
        <a
          href="#menu"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#2b211b] text-xs font-semibold text-[#f8f3eb] transition active:scale-95"
        >
          Menü
        </a>
        <a
          href={SITE_INFO.whatsappReservationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#25D366]/18 text-xs font-bold text-[#14532d] transition active:scale-95"
        >
          Rezervasyon
        </a>
        <a
          href="#konum"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#faf7f2] text-xs font-semibold text-[#2b211b] transition active:scale-95"
        >
          Konum
        </a>
      </nav>
    </div>
  );
}
