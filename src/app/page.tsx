import Image from "next/image";
import { CopyAddressButton } from "@/components/CopyAddressButton";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { HeroSlider } from "@/components/HeroSlider";
import { MenuShowcase } from "@/components/MenuShowcase";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteHeader } from "@/components/SiteHeader";
import { GUEST_REVIEWS, SITE_INFO } from "@/data/mostar";

const ATMOSPHERE_PILLARS = [
  {
    title: "Seçkin Kitap Arşivi",
    description:
      "Edebiyattan felsefeye, tarihten modern romanlara uzanan 500’ü aşkın özenle seçilmiş eser raflarımızda sizi bekler.",
  },
  {
    title: "Odaklı Çalışma & Okuma",
    description:
      "Doğal gün ışığı alan masalar, yüksek hızlı Wi-Fi ve her köşede priz imkânıyla verimli saatler geçirin.",
  },
  {
    title: "Özenli Kavrum & Demleme",
    description:
      "Her gün taze çekilen nitelikli çekirdekler, V60 ve 18 saatlik Cold Brew reçeteleriyle fincanınıza ulaşır.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#faf7f2] text-[#1f242d]">
      <RevealObserver />
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <HeroBackdrop />
          <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:px-10 lg:pb-24 lg:pt-36">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-3 rounded-full border border-[#e5ded0]/90 bg-[#fdfbf7]/85 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#5b636b] shadow-sm backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e39b26]" aria-hidden="true" />
                Kitap · Nitelikli Kahve · Sohbet
              </p>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-[#1f242d] sm:text-6xl lg:text-[68px]">
              Günün ritmi,
              <span className="mt-1 block font-serif font-normal italic tracking-[-0.02em] text-[#c47e12]">
                bir sayfada kalsın.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#5b636b] sm:text-lg">
              Şehrin kalabalığından bir adım içeride; taze demlenmiş kahve kokusu,
              özenle seçilmiş kitaplar ve acele etmeyen sohbetler için tasarlanmış
              sıcak bir buluşma noktası.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="group inline-flex h-[52px] items-center gap-4 rounded-full bg-[#1f242d] pl-6 pr-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#2b323d] active:scale-[0.98]"
              >
                <span>Menüyü Keşfet</span>
                <span
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#e39b26] text-base text-[#1f242d] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>

              <a
                href="#hakkimizda"
                className="inline-flex h-[52px] items-center gap-2 rounded-full border border-[#d9d0c0] bg-white/80 px-6 text-sm font-bold text-[#1f242d] transition hover:border-[#1f242d] hover:bg-white active:scale-[0.98]"
              >
                <span>Hikâyemiz</span>
                <span className="text-[#c47e12]" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-[#e5ded0]/80 bg-[#fdfbf7]/75 p-4 backdrop-blur-md sm:p-5">
                <div>
                  <dt className="text-xs font-medium text-[#5b636b]">Kitap Arşivi</dt>
                  <dd className="mt-1 text-xl font-extrabold text-[#1f242d] sm:text-2xl">
                    500+
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5b636b]">Özel Reçete</dt>
                  <dd className="mt-1 text-xl font-extrabold text-[#1f242d] sm:text-2xl">
                    12+
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5b636b]">Konum</dt>
                  <dd className="mt-1 text-xl font-extrabold text-[#1f242d] sm:text-2xl">
                    Sahabiye
                  </dd>
                </div>
              </dl>
            </div>

            <HeroSlider />
          </div>
        </section>

        {/* Architectural Divider Strip */}
        <div className="border-y border-[#2d333f] bg-[#1f242d] py-4 text-white">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 text-[11px] font-bold uppercase tracking-[0.2em] sm:justify-between sm:px-8 lg:px-10">
            <span>Nitelikli Kahve Çekirdekleri</span>
            <span className="text-[#e39b26]" aria-hidden="true">
              ✦
            </span>
            <span>Sessiz Okuma &amp; Çalışma Alanı</span>
            <span className="hidden text-[#e39b26] sm:inline" aria-hidden="true">
              ✦
            </span>
            <span className="hidden sm:inline">Her Gün 09:00 – 23:00</span>
            <span className="hidden text-[#e39b26] lg:inline" aria-hidden="true">
              ✦
            </span>
            <span className="hidden lg:inline">Kayseri · Sahabiye</span>
          </div>
        </div>

        {/* Story / About */}
        <section
          id="hakkimizda"
          className="scroll-mt-24 mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28"
        >
          <div data-reveal className="relative">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-t-[200px] rounded-b-[24px] border border-[#e5ded0] bg-[#ece5d8] shadow-[0_24px_60px_-24px_rgba(31,36,45,0.22)]">
              <Image
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=90"
                alt="Mostar kitap rafından seçilmiş kitaplar"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 right-4 grid h-32 w-32 place-items-center rounded-full border-4 border-[#faf7f2] bg-[#e39b26] text-center text-[#1f242d] shadow-xl sm:right-8 sm:h-36 sm:w-36">
              <div>
                <strong className="block text-3xl font-extrabold leading-none">
                  500+
                </strong>
                <span className="mt-1.5 block max-w-[92px] text-[10px] font-extrabold uppercase leading-tight tracking-wider">
                  Kitap seni bekliyor
                </span>
              </div>
            </div>
          </div>

          <div data-reveal className="lg:pl-6">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#c47e12]">
              <span className="h-px w-8 bg-[#e39b26]" aria-hidden="true" />
              Hikâyemiz
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1f242d] sm:text-5xl">
              Bir durak,
              <span className="block font-serif font-normal italic text-[#c47e12]">
                binlerce sayfa.
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#5b636b]">
              Adını farklı hikâyeleri birleştiren tarihi köprüden alan Mostar Kitap
              &amp; Kahve, şehrin hızından uzaklaşıp nefes almak isteyenler için
              kuruldu. İster sabahın ilk filtre kahvesiyle kitabınızın yeni
              bölümüne başlayın, ister akşamüstü dostlarınızla sakin bir sohbete
              oturun.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5b636b]">
              Raflarımızdaki her kitap, fincanınızdaki her demleme aynı özenin
              parçası: acele etmeden, keyifle vakit geçirebileceğiniz bir mahalle
              kültürü.
            </p>

            <div className="mt-9 grid grid-cols-3 gap-4 rounded-2xl border border-[#e5ded0] bg-[#fdfbf7] p-5">
              <div className="border-r border-[#e5ded0] pr-3">
                <strong className="block text-2xl font-extrabold text-[#c47e12] sm:text-3xl">
                  12+
                </strong>
                <span className="mt-1 block text-xs text-[#5b636b]">
                  Özel kahve
                </span>
              </div>
              <div className="border-r border-[#e5ded0] px-2">
                <strong className="block text-2xl font-extrabold text-[#3a7d4c] sm:text-3xl">
                  500+
                </strong>
                <span className="mt-1 block text-xs text-[#5b636b]">
                  Seçkin kitap
                </span>
              </div>
              <div className="pl-2">
                <strong className="block text-2xl font-extrabold text-[#1f242d] sm:text-3xl">
                  7/7
                </strong>
                <span className="mt-1 block text-xs text-[#5b636b]">
                  Haftanın her günü
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Atmosphere Pillars */}
        <section
          id="atmosfer"
          className="scroll-mt-24 border-y border-[#e5ded0] bg-[#1f242d] px-5 py-20 text-white sm:px-8 lg:px-10"
        >
          <div className="mx-auto max-w-[1320px]">
            <div
              data-reveal
              className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
            >
              <div className="max-w-2xl">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#f5cb75]">
                  <span className="h-px w-8 bg-[#e39b26]" aria-hidden="true" />
                  Mostar Deneyimi
                </p>
                <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.025em] sm:text-5xl">
                  Okumak, üretmek ve{" "}
                  <span className="font-serif font-normal italic text-[#f5cb75]">
                    dinlenmek için.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#c6ccd4]">
                Gürültüden uzak akustik, rahat oturma düzeni ve her masadan
                ulaşılabilen kitaplıklarla günün her saatine uyum sağlar.
              </p>
            </div>

            <div data-reveal className="mt-12 grid gap-6 md:grid-cols-3">
              {ATMOSPHERE_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#e39b26]/50 hover:bg-white/[0.07]"
                >
                  <span className="inline-grid h-9 w-9 place-items-center rounded-xl bg-[#e39b26]/15 text-xs font-extrabold text-[#f5cb75]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c6ccd4]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-reveal
              className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5"
            >
              <p className="text-sm text-[#d4dae2]">
                Toplantı, kitap kulübü veya özel etkinlikleriniz için WhatsApp
                üzerinden kolayca rezervasyon yapabilirsiniz.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_INFO.whatsappReservationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-bold text-[#0f2918] transition hover:bg-[#2ee070] active:scale-95"
                >
                  <span>WhatsApp ile Rezervasyon</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="#menu"
                  className="inline-flex h-11 items-center rounded-full bg-[#e39b26] px-5 text-xs font-bold text-[#1f242d] transition hover:bg-[#f0ad3e] active:scale-95"
                >
                  Menüyü İncele
                </a>
                <a
                  href="#konum"
                  className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 text-xs font-bold text-white transition hover:border-white active:scale-95"
                >
                  Konumu Gör ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section
          id="menu"
          className="scroll-mt-24 bg-[#f1ece1] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px]">
            <div
              data-reveal
              className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#c47e12]">
                  <span className="h-px w-8 bg-[#e39b26]" aria-hidden="true" />
                  Mostar’dan Seçkiler
                </p>
                <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-[#1f242d] sm:text-5xl">
                  Günün favorileri ve{" "}
                  <span className="font-serif font-normal italic text-[#c47e12]">
                    tam menü.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5b636b]">
                İmza içeceklerimizi keşfedin veya kategorilere göre sıcak, soğuk
                kahve ve günlük tatlı seçeneklerimizi inceleyin.
              </p>
            </div>

            <MenuShowcase />
          </div>
        </section>

        {/* Guest Reviews */}
        <section
          id="yorumlar"
          className="scroll-mt-24 mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
        >
          <div
            data-reveal
            className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#c47e12]">
                <span className="h-px w-8 bg-[#e39b26]" aria-hidden="true" />
                Misafir Notları
              </p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1f242d] sm:text-5xl">
                Sıcak kalplerden
                <span className="block font-serif font-normal italic text-[#c47e12]">
                  iyi sözler.
                </span>
              </h2>
            </div>

            <a
              href={SITE_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3.5 rounded-2xl border border-[#e5ded0] bg-white px-4 py-3 shadow-sm transition hover:border-[#1f242d]"
            >
              <span
                className="grid h-10 w-10 place-items-center rounded-full border border-[#e5ded0] font-serif text-lg font-black text-[#4285f4]"
                aria-hidden="true"
              >
                G
              </span>
              <span>
                <strong className="block text-xs font-bold text-[#1f242d]">
                  Google Haritalar
                </strong>
                <small className="mt-0.5 block text-[11px] text-[#5b636b]">
                  <span className="mr-1 text-[#e39b26]">★★★★★</span>
                  Yorumları incele ↗
                </small>
              </span>
            </a>
          </div>

          <div data-reveal className="grid gap-6 md:grid-cols-3">
            {GUEST_REVIEWS.map((review, index) => (
              <article
                key={review.name}
                className={`flex flex-col justify-between rounded-[24px] border border-[#e5ded0] p-7 shadow-sm transition hover:-translate-y-1 ${
                  index === 1 ? "bg-[#f3ead6]" : "bg-[#fdfbf7]"
                }`}
              >
                <div>
                  <div
                    className="text-xs tracking-[0.2em] text-[#e39b26]"
                    aria-label="5 üzerinden 5 yıldız"
                  >
                    ★★★★★
                  </div>
                  <blockquote className="mt-5 font-serif text-lg leading-relaxed text-[#1f242d]">
                    “{review.text}”
                  </blockquote>
                </div>

                <div className="mt-7 flex items-center gap-3 border-t border-[#e5ded0]/80 pt-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#1f242d] text-xs font-bold text-white">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <strong className="block text-sm font-bold text-[#1f242d]">
                      {review.name}
                    </strong>
                    <small className="block text-xs text-[#5b636b]">
                      {review.role}
                    </small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Location & Visit */}
        <section
          id="konum"
          className="scroll-mt-24 mx-auto max-w-[1320px] px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24"
        >
          <div
            data-reveal
            className="grid overflow-hidden rounded-[28px] border border-[#e5ded0] bg-[#fdfbf7] shadow-sm lg:grid-cols-[40%_60%]"
          >
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#c47e12]">
                  <span className="h-px w-8 bg-[#e39b26]" aria-hidden="true" />
                  Konum &amp; Ziyaret
                </p>
                <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#1f242d] sm:text-4xl">
                  Bizi bulmak
                  <span className="block font-serif font-normal italic text-[#c47e12]">
                    çok kolay.
                  </span>
                </h2>

                <div className="mt-8 space-y-5 text-sm text-[#5b636b]">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1f242d]">
                      Adres
                    </p>
                    <address className="mt-1.5 not-italic leading-relaxed">
                      <strong className="block font-semibold text-[#1f242d]">
                        {SITE_INFO.brand}
                      </strong>
                      {SITE_INFO.addressLine1}
                      <br />
                      {SITE_INFO.addressLine2}
                    </address>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1f242d]">
                      Çalışma Saatleri
                    </p>
                    <p className="mt-1.5 flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full bg-[#3a7d4c]"
                        aria-hidden="true"
                      />
                      <span>
                        {SITE_INFO.days}:{" "}
                        <strong className="text-[#1f242d]">
                          {SITE_INFO.hours}
                        </strong>
                      </span>
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1f242d]">
                      İletişim
                    </p>
                    <div className="mt-2 flex flex-col gap-2">
                      <a
                        href={SITE_INFO.phoneHref}
                        className="inline-flex w-fit items-center gap-2 font-semibold text-[#1f242d] transition hover:text-[#c47e12]"
                      >
                        <span>{SITE_INFO.phone}</span>
                      </a>
                      <a
                        href={SITE_INFO.emailHref}
                        className="inline-flex w-fit items-center gap-2 text-[#5b636b] transition hover:text-[#1f242d]"
                      >
                        <span>{SITE_INFO.email}</span>
                      </a>
                      <a
                        href={SITE_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 text-[#5b636b] transition hover:text-[#c47e12]"
                      >
                        <span>Instagram: {SITE_INFO.instagramHandle}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#e5ded0] bg-[#faf7f2] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1f242d]">
                      Toplantı &amp; Etkinlik Rezervasyonu
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5b636b]">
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
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#1f242d] pl-5 pr-2 text-xs font-bold text-white transition hover:bg-[#2b323d] active:scale-95"
                >
                  <span>Yol Tarifi Al</span>
                  <span
                    className="grid h-8 w-8 place-items-center rounded-full bg-[#e39b26] text-sm text-[#1f242d] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
                <a
                  href={SITE_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center rounded-full border border-[#e5ded0] bg-white px-5 text-xs font-bold text-[#1f242d] transition hover:border-[#1f242d] active:scale-95"
                >
                  Haritada Gör
                </a>
                <CopyAddressButton address={SITE_INFO.fullAddress} />
              </div>
            </div>

            <div className="min-h-[340px] border-t border-[#e5ded0] bg-[#ece5d8] lg:min-h-[460px] lg:border-l lg:border-t-0">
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
      <footer className="border-t border-[#e5ded0] bg-[#faf7f2]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <Image
              src="/mostar-logo.jpeg"
              alt="Mostar Kitap ve Kahve"
              width={150}
              height={62}
              className="h-12 w-auto object-contain mix-blend-multiply"
            />
            <div className="hidden border-l border-[#e5ded0] pl-4 text-xs text-[#5b636b] sm:block">
              <p className="font-semibold text-[#1f242d]">
                {SITE_INFO.addressLine1}
              </p>
              <p className="mt-0.5">
                {SITE_INFO.days} · {SITE_INFO.hours}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-semibold text-[#1f242d] transition hover:text-[#c47e12]"
                >
                  {SITE_INFO.phone}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_INFO.emailHref}
                  className="transition hover:text-[#1f242d]"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#5b636b]">
            <a href="#hakkimizda" className="transition hover:text-[#1f242d]">
              Hikâyemiz
            </a>
            <a href="#atmosfer" className="transition hover:text-[#1f242d]">
              Ortam
            </a>
            <a href="#menu" className="transition hover:text-[#1f242d]">
              Menü
            </a>
            <a href="#yorumlar" className="transition hover:text-[#1f242d]">
              Misafirler
            </a>
            <a href="#konum" className="transition hover:text-[#1f242d]">
              Konum
            </a>
            <a
              href="#"
              aria-label="Sayfa başına dön"
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[#e5ded0] bg-white px-3.5 text-xs font-bold text-[#1f242d] transition hover:border-[#1f242d]"
            >
              Yukarı ↑
            </a>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#e5ded0] bg-white text-[#1f242d] transition hover:border-[#1f242d] hover:bg-[#1f242d] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-current"
                strokeWidth="1.9"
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
    </div>
  );
}
