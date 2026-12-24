import type { Lang } from "@/components/LanguageProvider";

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export interface SignatureDrink {
  name: string;
  note: string;
  price: string;
  tag: string;
  categoryId: MenuCategory["id"];
  image: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  badge?: string;
}

export interface MenuCategory {
  id: "sicak" | "cay" | "soguk" | "tatli" | "atistirmalik" | "hediyelik";
  label: string;
  subtitle: string;
  items: MenuItem[];
}

export interface GuestReview {
  text: string;
  name: string;
  role: string;
}

export interface AtmospherePillar {
  id: "books" | "tables" | "coffee";
  title: string;
  description: string;
}

export const SITE_INFO = {
  brand: "Mostar Kitap & Kahve",
  hours: "09:00 – 23:00",
  phone: "+90 543 446 54 67",
  phoneHref: "tel:+905434465467",
  email: "mostarkitapkahve@gmail.com",
  emailHref: "mailto:mostarkitapkahve@gmail.com",
  instagramHandle: "@mostarkitapvekahve",
  instagramUrl: "https://www.instagram.com/mostarkitapvekahve/",
  whatsappReservationUrl:
    "https://wa.me/905434465467?text=Merhaba%2C%20toplant%C4%B1%20ve%20etkinlik%20rezervasyonu%20i%C3%A7in%20ileti%C5%9Fime%20ge%C3%A7mek%20istiyorum.",
  addressLine1: "Sahabiye, Açık Sk. No:8/C",
  addressLine2: "38010 Kocasinan / Kayseri",
  fullAddress:
    "Mostar Kitap Kahve, Sahabiye, Açık Sk. No:8/C, 38010 Kocasinan / Kayseri",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Mostar+Kitap+Kahve,+Sahabiye,+A%C3%A7%C4%B1k+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Mostar+Kitap+Kahve,+Sahabiye,+A%C3%A7%C4%B1k+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Mostar+Kitap+Kahve,+Sahabiye,+Açık+Sk.+No:8/C,+38010+Kocasinan/Kayseri&output=embed",
} as const;

export interface LocalizedSiteCopy {
  header: {
    brandAlt: string;
    homeAria: string;
    navLabel: string;
    mobileNavLabel: string;
    links: { href: string; label: string }[];
    openNow: string;
    opensAt: string;
    daysLabel: string;
    menuBtn: string;
    findUs: string;
    menuOpenAria: string;
    menuCloseAria: string;
    viewMenu: string;
    directions: string;
    langSwitchAria: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    menuCta: string;
    locationCta: string;
    stats: { label: string; value: string }[];
    prevSlideAria: string;
    nextSlideAria: string;
    slideAria: (n: number) => string;
  };
  slides: HeroSlide[];
  menu: {
    kicker: string;
    headingLine1: string;
    headingAccent: string;
    intro: string;
    signatureCta: string;
    fullSelectionKicker: string;
    allTab: string;
    allTitle: string;
    allSubtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    tabsAria: string;
    emptyResult: (query: string) => string;
    showAllBtn: string;
    onlySectionBtn: string;
    signatures: SignatureDrink[];
    categories: MenuCategory[];
  };
  story: {
    kicker: string;
    headingLine1: string;
    headingAccent: string;
    imageAlt: string;
    sealText: string;
    p1: string;
    p2: string;
    stats: { value: string; label: string; tone: "amber" | "sage" | "ink" }[];
  };
  gallery: {
    kicker: string;
    headingLine1: string;
    headingAccent: string;
    intro: string;
    pillars: AtmospherePillar[];
  };
  reviews: {
    kicker: string;
    headingLine1: string;
    headingAccent: string;
    googleMaps: string;
    googleCta: string;
    starsAria: string;
    items: GuestReview[];
  };
  location: {
    kicker: string;
    headingLine1: string;
    headingAccent: string;
    addressLabel: string;
    hoursLabel: string;
    daysLabel: string;
    contactLabel: string;
    reservationTitle: string;
    reservationDesc: string;
    whatsappBtn: string;
    directionsBtn: string;
    viewOnMapBtn: string;
    copyAddressBtn: string;
    copiedAddressBtn: string;
    mapTitle: string;
  };
  footer: {
    daysLabel: string;
    backToTop: string;
    backToTopAria: string;
  };
  mobileBar: {
    ariaLabel: string;
    menu: string;
    library: string;
    reservation: string;
    location: string;
  };
  library: {
    kicker: string;
    headingLine1: string;
    headingAccent: string;
    pageTitleLine1: string;
    pageTitleAccent: string;
    backHome: string;
    homeIntro: (titles: string, copies: string) => string;
    statTitles: string;
    statCopies: string;
    statAuthors: string;
    searchPlaceholder: string;
    searchAria: string;
    allCategories: string;
    copiesBadge: (n: number) => string;
    askBookBtn: string;
    emptyResult: (query: string) => string;
    resetFilters: string;
    showingPreview: (shown: number, total: string) => string;
    showingRange: (start: number, end: number, total: string) => string;
    browseAllBtn: (titles: string) => string;
    sortLabel: string;
    sortFeatured: string;
    sortTitle: string;
    sortAuthor: string;
    sortCopies: string;
    prevPage: string;
    nextPage: string;
  };
  notFound: {
    badge: string;
    title: string;
    description: string;
    backHome: string;
  };
}

export const SITE_COPY: Record<Lang, LocalizedSiteCopy> = {
  tr: {
    header: {
      brandAlt: "Mostar Kitap & Kahve logosu",
      homeAria: "Mostar Kitap ve Kahve ana sayfa",
      navLabel: "Ana menü",
      mobileNavLabel: "Mobil menü",
      links: [
        { href: "/#menu", label: "Menü" },
        { href: "/kitaplik", label: "Kitaplık" },
        { href: "/#hakkimizda", label: "Hikâyemiz" },
        { href: "/#galeri", label: "Galeri & Ortam" },
        { href: "/#yorumlar", label: "Misafirler" },
        { href: "/#konum", label: "İletişim" },
      ],
      openNow: `Şu an açık · ${SITE_INFO.hours}`,
      opensAt: "09:00’da açılır",
      daysLabel: "Her gün açık",
      menuBtn: "Menü",
      findUs: "Bizi Bulun",
      menuOpenAria: "Menüyü aç",
      menuCloseAria: "Menüyü kapat",
      viewMenu: "Menüyü İncele",
      directions: "Yol Tarifi Al",
      langSwitchAria: "Dil seçimi",
    },
    hero: {
      badge: "Sahabiye, Kayseri · Kitap & Kahve",
      titleLine1: "Kahve kokusu,",
      titleLine2: "açık bir sayfa.",
      lead: "Şehrin gürültüsüne kısa bir ara verin. Ahşap masalarda taze demlenmiş bir fincan, raflarda sizi bekleyen yeni bir hikâye ve tahtamızda yazdığı gibi: muhabbet sonsuz.",
      menuCta: "Menüye Göz At",
      locationCta: "Konum & Yol Tarifi",
      stats: [
        { label: "Kitap Arşivi", value: "1.136" },
        { label: "Menü Çeşidi", value: "40" },
        { label: "Her Gün", value: "09–23" },
      ],
      prevSlideAria: "Önceki görsel",
      nextSlideAria: "Sonraki görsel",
      slideAria: (n) => `${n}. görsele geç`,
    },
    slides: [
      {
        src: "/mostar-bar.jpg",
        alt: "Mostar Kitap ve Kahve barı, ahşap dokular ve yeşil bitkiler",
        caption:
          "Barımızda taze demlenen kahveler, tahtada yazdığı gibi: muhabbet sonsuz.",
        tag: "Kahve Barı",
      },
      {
        src: "/mostar-kitaplik.jpg",
        alt: "Mostar Kitap ve Kahve ahşap masaları ve geniş kitaplıkları",
        caption:
          "Gün ışığı alan ahşap masalarda kitabını aç, dilediğin kadar kal.",
        tag: "Okuma Alanı",
      },
      {
        src: "/mostar-kose.jpg",
        alt: "Mostar Kitabevi renkli kitap rafları ve sıcak köşesi",
        caption: "Edebiyattan tarihe uzanan raflar arasında kendi köşeni bul.",
        tag: "Kitap Köşesi",
      },
    ],
    menu: {
      kicker: "Mostar Menüsü",
      headingLine1: "Günün favorileri ve",
      headingAccent: "tam seçki.",
      intro:
        "İmza içeceklerimize dokunarak ilgili kategoriye geçebilir veya aşağıdan sıcak, soğuk kahve ve tatlılarımızı arayabilirsiniz.",
      signatureCta: "Listede gör",
      fullSelectionKicker: "Tam Seçki",
      allTab: "Tümü",
      allTitle: "Tüm İçecekler & Tatlılar",
      allSubtitle:
        "Günlük demlenen kahveler, soğuk tarifler ve kitap molanıza eşlik eden tatlar.",
      searchPlaceholder: "Menüde ara (ör. Latte, Sufle, Tost)",
      searchAria: "Menüde ürün ara",
      tabsAria: "Menü kategorileri",
      emptyResult: (q) => `“${q}” için eşleşen ürün bulunamadı.`,
      showAllBtn: "Tüm Menüyü Göster",
      onlySectionBtn: "Sadece bu bölüm →",
      signatures: [
        {
          name: "Filtre Kahve",
          note: "Günlük taze çekilmiş çekirdeklerden dengeli ve temiz içim",
          price: "90 ₺",
          tag: "Klasik Seçki",
          categoryId: "sicak",
          image:
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=88",
        },
        {
          name: "Cool Lime",
          note: "Misket limonu ve nane ferahlığıyla serinletici imza içecek",
          price: "120 ₺",
          tag: "Ferahlatıcı",
          categoryId: "soguk",
          image:
            "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=88",
        },
        {
          name: "Spanish Latte",
          note: "Yoğunlaştırılmış süt ve çift shot espresso ile kadifemsi tat",
          price: "140 ₺",
          tag: "Çok Tercih Edilen",
          categoryId: "sicak",
          image:
            "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=88",
        },
      ],
      categories: [
        {
          id: "sicak",
          label: "Kahveler",
          subtitle:
            "Espresso bazlı kahveler, filtre demlemeler ve geleneksel Türk kahveleri.",
          items: [
            {
              name: "Espresso",
              description: "Yoğun kıvamlı, taze çekilmiş tek shot espresso",
              price: "60 ₺",
            },
            {
              name: "Filtre Kahve",
              description: "Günlük taze demlenen dengeli ve yumuşak içim",
              price: "90 ₺",
              badge: "Favori",
            },
            {
              name: "Americano",
              description: "Sıcak su ile inceltilmiş yoğun espresso",
              price: "100 ₺",
            },
            {
              name: "Latte",
              description: "Espresso ve ipeksi sıcak süt uyumu",
              price: "120 ₺",
            },
            {
              name: "Cappuccino",
              description: "Espresso, sıcak süt ve bol krema köpüğü",
              price: "120 ₺",
            },
            {
              name: "Caramel Latte",
              description: "Karamel aromalı süt ve espresso birleşimi",
              price: "140 ₺",
            },
            {
              name: "Spanish Latte",
              description: "Yoğunlaştırılmış süt ile tatlı ve kadifemsi latte",
              price: "140 ₺",
              badge: "Çok Tercih Edilen",
            },
            {
              name: "Mocha",
              description: "Çikolata sosu, espresso ve sıcak süt",
              price: "140 ₺",
            },
            {
              name: "White Mocha",
              description: "Beyaz çikolata sosu, espresso ve sıcak süt",
              price: "140 ₺",
            },
            {
              name: "Türk Kahvesi",
              description: "Geleneksel usulde, bol köpüklü taze çekim",
              price: "70 ₺",
            },
            {
              name: "Damla Sakızlı Türk Kahvesi",
              description: "Doğal damla sakızı aromalı geleneksel Türk kahvesi",
              price: "75 ₺",
            },
            {
              name: "Dibek Kahvesi",
              description: "Yumuşak içimli özel harman dibek kahvesi",
              price: "75 ₺",
            },
            {
              name: "Nescafe",
              description: "Klasik sıcak granül kahve",
              price: "60 ₺",
            },
            {
              name: "Sütlü Nescafe",
              description: "Sıcak süt ile hazırlanan yumuşak içimli kahve",
              price: "70 ₺",
            },
          ],
        },
        {
          id: "cay",
          label: "Çay & Sıcaklar",
          subtitle:
            "Taze demlenmiş çay çeşitleri, bitki çayları ve kış klasikleri.",
          items: [
            {
              name: "Çay",
              description: "İnce belli bardakta taze demlenmiş klasik siyah çay",
              price: "20 ₺",
            },
            {
              name: "Fincan Çay",
              description: "Büyük fincanda taze demlenmiş siyah çay",
              price: "30 ₺",
            },
            {
              name: "Karton Çay",
              description: "Al-götür karton bardakta sıcak çay",
              price: "50 ₺",
            },
            {
              name: "Termos Çay",
              description: "Masalar ve gruplar için sıcak termos çay servisi",
              price: "250 ₺",
              badge: "Masa İçin",
            },
            {
              name: "Bitki Çayları",
              description: "Doğal yapraklardan demlenmiş günün bitki çayları",
              price: "60 ₺",
            },
            {
              name: "Oralet",
              description: "Meyve aromalı geleneksel sıcak içecek",
              price: "25 ₺",
            },
            {
              name: "Sıcak Çikolata",
              description: "Yoğun kakao ve sıcak süt ile hazırlanan klasik lezzet",
              price: "80 ₺",
            },
            {
              name: "Salep",
              description: "Tarçın dokunuşuyla sıcak ve kıvamlı kış lezzeti",
              price: "90 ₺",
            },
          ],
        },
        {
          id: "soguk",
          label: "Soğuk İçecekler",
          subtitle:
            "Ferahlatıcı imza içecekler, sodalar ve soğuk meşrubatlar.",
          items: [
            {
              name: "Cool Lime",
              description: "Misket limonu ve nane yapraklarıyla serinletici lezzet",
              price: "120 ₺",
              badge: "Favori",
            },
            {
              name: "Churchill",
              description: "Taze limon suyu, maden suyu ve tuz dengesi",
              price: "90 ₺",
            },
            {
              name: "Kola",
              description: "Soğuk kutu / şişe kola",
              price: "65 ₺",
            },
            {
              name: "Gazoz",
              description: "Soğuk nostaljik gazoz",
              price: "45 ₺",
            },
            {
              name: "Limonlu Soda",
              description: "Limon aromalı soğuk maden suyu",
              price: "35 ₺",
            },
            {
              name: "Sade Soda",
              description: "Soğuk doğal maden suyu",
              price: "25 ₺",
            },
            {
              name: "Su",
              description: "Soğuk / oda sıcaklığında şişe su",
              price: "15 ₺",
            },
          ],
        },
        {
          id: "tatli",
          label: "Tatlılar",
          subtitle:
            "Kahvenize ve kitabınıza eşlik eden taze tatlı seçeneklerimiz.",
          items: [
            {
              name: "Lotus Cup",
              description: "Lotus bisküvi kreması ve hafif krema katmanları",
              price: "225 ₺",
              badge: "Favori",
            },
            {
              name: "Sufle",
              description: "Akışkan sıcak çikolatalı fırından taze sufle",
              price: "200 ₺",
              badge: "Sıcak",
            },
            {
              name: "Süt Reçelli",
              description: "Karamelize süt reçeli ile hazırlanan özel tatlı",
              price: "200 ₺",
            },
            {
              name: "Bella Vista",
              description: "Özel kremalı ve çikolatalı imza tatlı",
              price: "200 ₺",
            },
            {
              name: "Caramel Cube",
              description: "Karamel kaplamalı yumuşak kek ve krema",
              price: "200 ₺",
            },
            {
              name: "Supangle",
              description: "Yoğun kakaolu geleneksel sütlü tatlı",
              price: "150 ₺",
            },
          ],
        },
        {
          id: "atistirmalik",
          label: "Atıştırmalıklar",
          subtitle:
            "Sıcak tost çeşitleri ve çıtır atıştırmalıklar.",
          items: [
            {
              name: "Kavurmalı Tost",
              description: "Kavurma ve erimiş kaşar peyniri ile sıcak tost",
              price: "180 ₺",
              badge: "Özel",
            },
            {
              name: "Karışık Tost",
              description: "Sucuk ve kaşar peyniri ile klasik karışık tost",
              price: "140 ₺",
            },
            {
              name: "Kaşarlı Tost",
              description: "Bol erimiş kaşar peynirli çıtır tost",
              price: "120 ₺",
            },
            {
              name: "Patates Kızartması",
              description: "Altın sarısı çıtır patates kızartması",
              price: "60 ₺",
            },
          ],
        },
        {
          id: "hediyelik",
          label: "Hediyelik",
          subtitle:
            "Mostar Kitap & Kahve’den hatıra ürünler.",
          items: [
            {
              name: "Anahtarlık",
              description: "Mostar Kitap & Kahve hatıra anahtarlık",
              price: "60 ₺",
              badge: "Hatıra",
            },
          ],
        },
      ],
    },
    story: {
      kicker: "Hikâyemiz",
      headingLine1: "Sahabiye’de",
      headingAccent: "ikinci oturma odanız.",
      imageAlt: "Mostar Kitap ve Kahve okuma masaları ve kitaplığı",
      sealText: "Seçkin kitap rafta",
      p1: "Adını farklı hikâyeleri birleştiren tarihi köprüden alan Mostar Kitap & Kahve, günün telaşından uzaklaşıp nefes almak isteyenler için kuruldu. İster sabah filtre kahvenizle yeni bir bölüme başlayın, ister akşamüstü dostlarınızla uzun bir sohbete oturun.",
      p2: "Raflarımızdaki her kitap ve tezgâhtan çıkan her fincan aynı özenin parçası: acele etmeden, keyifle vakit geçirebileceğiniz samimi bir mahalle durağı.",
      stats: [
        { value: "40", label: "Menü çeşidi", tone: "amber" },
        { value: "1.136", label: "Seçkin kitap", tone: "sage" },
        { value: "7/7", label: "Haftanın her günü", tone: "ink" },
      ],
    },
    gallery: {
      kicker: "Mekân & Atmosfer",
      headingLine1: "Okumak, üretmek ve",
      headingAccent: "dinlenmek için.",
      intro:
        "Yumuşak aydınlatma, rahat koltuklar ve her masadan ulaşılabilen kitaplıklarla günün her saatine uyum sağlayan sıcak bir ortam.",
      pillars: [
        {
          id: "books",
          title: "Raflarda 1.136 Kitap",
          description:
            "Edebiyat, tarih, felsefe ve güncel romanlardan oluşan kitaplığımızdan dilediğinizi seçip kahvenize eşlik ettirebilirsiniz.",
        },
        {
          id: "tables",
          title: "Rahat Çalışma Masaları",
          description:
            "Doğal gün ışığı alan geniş ahşap masalar, kesintisiz Wi-Fi ve her köşede priz imkânıyla odağınızı koruyun.",
        },
        {
          id: "coffee",
          title: "Taze Kavrum & Demleme",
          description:
            "Günlük çekilen nitelikli çekirdeklerden filtre kahve, V60, 18 saatlik Cold Brew ve sıcak sohbetler.",
        },
      ],
    },
    reviews: {
      kicker: "Misafir Notları",
      headingLine1: "Masanızdan kalan",
      headingAccent: "güzel anılar.",
      googleMaps: "Google Haritalar",
      googleCta: "Yorumları incele ↗",
      starsAria: "5 üzerinden 5 yıldız",
      items: [
        {
          text: "Kahvenin yanında kendini evinde hissettiren nadir yerlerden. Kitap köşesi ve sakin müziğiyle saatler nasıl geçiyor anlamıyorsunuz.",
          name: "Elif K.",
          role: "Kitap Okuru · Google Yorumu",
        },
        {
          text: "Sakin, sıcak ve çok özenli bir atmosfer. Çalışmak ya da tek başınıza kafa dinlemek için Sahabiye’deki en keyifli durak.",
          name: "Mert A.",
          role: "Düzenli Misafir · Google Yorumu",
        },
        {
          text: "Mostar Filtresi ve Lotus Serisi favorimiz oldu. Güler yüzlü karşılama ve ferah masa düzeniyle tekrar gelmek kesin.",
          name: "Deniz Y.",
          role: "Kahve Sever · Google Yorumu",
        },
      ],
    },
    location: {
      kicker: "Konum & İletişim",
      headingLine1: "Kahveye",
      headingAccent: "bekleriz.",
      addressLabel: "Adres",
      hoursLabel: "Çalışma Saatleri",
      daysLabel: "Her gün açık",
      contactLabel: "İletişim",
      reservationTitle: "Toplantı & Etkinlik Rezervasyonu",
      reservationDesc:
        "Toplantı, okuma grubu veya özel etkinlik rezervasyonları için WhatsApp üzerinden bize ulaşabilirsiniz.",
      whatsappBtn: "WhatsApp’tan İletişime Geç",
      directionsBtn: "Yol Tarifi Al",
      viewOnMapBtn: "Haritada Gör",
      copyAddressBtn: "Adresi Kopyala",
      copiedAddressBtn: "Adres Kopyalandı ✓",
      mapTitle: "Mostar Kitap Kahve konumu",
    },
    footer: {
      daysLabel: "Her gün açık",
      backToTop: "Yukarı ↑",
      backToTopAria: "Sayfa başına dön",
    },
    mobileBar: {
      ariaLabel: "Mobil hızlı erişim",
      menu: "Menü",
      library: "Kitaplık",
      reservation: "Rezervasyon",
      location: "Konum",
    },
    library: {
      kicker: "Mostar Kitaplığı",
      headingLine1: "Raflarımızda",
      headingAccent: "sizi bekleyen kitaplar.",
      pageTitleLine1: "Mostar",
      pageTitleAccent: "Kütüphane Kataloğu.",
      backHome: "Ana Sayfaya Dön",
      homeIntro: (titles, copies) =>
        `Kafemizin raflarında yer alan ${titles} farklı eser ve toplam ${copies} kitap arasında ad, yazar veya ISBN ile arama yapabilirsiniz.`,
      statTitles: "Farklı Eser",
      statCopies: "Toplam Adet",
      statAuthors: "Farklı Yazar",
      searchPlaceholder: "Kitap adı, yazar veya ISBN ara...",
      searchAria: "Kitaplık kataloğunda ara",
      allCategories: "Tümü",
      copiesBadge: (n) => `${n} Adet`,
      askBookBtn: "Kitabı Sor",
      emptyResult: (q) => `“${q}” aramasıyla eşleşen kitap bulunamadı.`,
      resetFilters: "Filtreleri Temizle",
      showingPreview: (shown, total) =>
        `İlk ${shown} kitap gösteriliyor · Eşleşen toplam ${total} eser`,
      showingRange: (start, end, total) =>
        `${start} – ${end} arası gösteriliyor · Toplam ${total} eser`,
      browseAllBtn: (titles) => `Tüm Kitaplığı Keşfet (${titles} Kitap)`,
      sortLabel: "Sırala:",
      sortFeatured: "Kütüphane Sırası",
      sortTitle: "Kitap Adı (A-Z)",
      sortAuthor: "Yazar Adı (A-Z)",
      sortCopies: "En Çok Adet",
      prevPage: "Önceki",
      nextPage: "Sonraki",
    },
    notFound: {
      badge: "404 · Sayfa Bulunamadı",
      title: "Aradığınız sayfa raflarda yok.",
      description:
        "Bağlantı değişmiş veya kaldırılmış olabilir. Ana sayfaya dönerek menümüzü ve kitap köşemizi keşfedebilirsiniz.",
      backHome: "Ana Sayfaya Dön",
    },
  },
  en: {
    header: {
      brandAlt: "Mostar Books & Coffee logo",
      homeAria: "Mostar Books & Coffee home",
      navLabel: "Main navigation",
      mobileNavLabel: "Mobile navigation",
      links: [
        { href: "/#menu", label: "Menu" },
        { href: "/kitaplik", label: "Library" },
        { href: "/#hakkimizda", label: "Our Story" },
        { href: "/#galeri", label: "Gallery & Space" },
        { href: "/#yorumlar", label: "Reviews" },
        { href: "/#konum", label: "Contact" },
      ],
      openNow: `Open now · ${SITE_INFO.hours}`,
      opensAt: "Opens at 09:00",
      daysLabel: "Open daily",
      menuBtn: "Menu",
      findUs: "Find Us",
      menuOpenAria: "Open navigation menu",
      menuCloseAria: "Close navigation menu",
      viewMenu: "Explore Menu",
      directions: "Get Directions",
      langSwitchAria: "Language switcher",
    },
    hero: {
      badge: "Sahabiye, Kayseri · Books & Coffee",
      titleLine1: "Fresh coffee,",
      titleLine2: "an open page.",
      lead: "Take a quiet pause from the city rush. Freshly brewed coffee on warm wooden tables, curated books waiting on our shelves, and unhurried conversation.",
      menuCta: "Explore Menu",
      locationCta: "Location & Directions",
      stats: [
        { label: "Book Collection", value: "1,136" },
        { label: "Menu Items", value: "40" },
        { label: "Daily Hours", value: "09–23" },
      ],
      prevSlideAria: "Previous photo",
      nextSlideAria: "Next photo",
      slideAria: (n) => `Go to slide ${n}`,
    },
    slides: [
      {
        src: "/mostar-bar.jpg",
        alt: "Mostar Books and Coffee bar with warm wood textures and greenery",
        caption:
          "Freshly brewed pours at our bar, made for slow mornings and endless conversation.",
        tag: "Coffee Bar",
      },
      {
        src: "/mostar-kitaplik.jpg",
        alt: "Mostar Books and Coffee wooden reading tables and bookshelves",
        caption:
          "Open your book at sunlit wooden tables and stay as long as you wish.",
        tag: "Reading Lounge",
      },
      {
        src: "/mostar-kose.jpg",
        alt: "Mostar bookstore colorful shelves and cozy reading corner",
        caption:
          "Find your quiet corner among shelves spanning literature, history, and modern fiction.",
        tag: "Book Corner",
      },
    ],
    menu: {
      kicker: "Mostar Menu",
      headingLine1: "Daily favorites and",
      headingAccent: "full selection.",
      intro:
        "Tap any signature drink to jump to its category, or search and filter hot coffees, cold brews, teas, and desserts below.",
      signatureCta: "View in menu",
      fullSelectionKicker: "Full Selection",
      allTab: "All",
      allTitle: "All Drinks & Desserts",
      allSubtitle:
        "Daily brewed specialty coffees, cold infusions, and handmade pastries for your reading break.",
      searchPlaceholder: "Search menu (e.g. Latte, Soufflé, Toast)",
      searchAria: "Search menu items",
      tabsAria: "Menu categories",
      emptyResult: (q) => `No menu items matched “${q}”.`,
      showAllBtn: "Show Full Menu",
      onlySectionBtn: "Only this section →",
      signatures: [
        {
          name: "Filter Coffee",
          note: "Balanced daily brew from freshly ground house beans",
          price: "90 ₺",
          tag: "Classic Choice",
          categoryId: "sicak",
          image:
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=88",
        },
        {
          name: "Cool Lime",
          note: "Refreshing lime and mint cooler crafted for any hour",
          price: "120 ₺",
          tag: "Refreshing",
          categoryId: "soguk",
          image:
            "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=88",
        },
        {
          name: "Spanish Latte",
          note: "Velvety condensed milk paired with double-shot espresso",
          price: "140 ₺",
          tag: "Guest Favorite",
          categoryId: "sicak",
          image:
            "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=88",
        },
      ],
      categories: [
        {
          id: "sicak",
          label: "Coffees",
          subtitle:
            "Espresso classics, daily filter brews, and traditional Turkish coffees.",
          items: [
            {
              name: "Espresso",
              description: "Rich single-shot espresso pulled from freshly ground beans",
              price: "60 ₺",
            },
            {
              name: "Filter Coffee",
              description: "Freshly brewed daily pour with a clean, balanced finish",
              price: "90 ₺",
              badge: "Favorite",
            },
            {
              name: "Americano",
              description: "Bold espresso diluted with hot filtered water",
              price: "100 ₺",
            },
            {
              name: "Latte",
              description: "Smooth espresso topped with velvety steamed milk",
              price: "120 ₺",
            },
            {
              name: "Cappuccino",
              description: "Espresso balanced with steamed milk and thick foam",
              price: "120 ₺",
            },
            {
              name: "Caramel Latte",
              description: "Espresso, steamed milk, and sweet caramel notes",
              price: "140 ₺",
            },
            {
              name: "Spanish Latte",
              description: "Velvety condensed milk blended with rich espresso",
              price: "140 ₺",
              badge: "Popular",
            },
            {
              name: "Mocha",
              description: "Rich chocolate sauce, espresso, and steamed milk",
              price: "140 ₺",
            },
            {
              name: "White Mocha",
              description: "Sweet white chocolate sauce, espresso, and steamed milk",
              price: "140 ₺",
            },
            {
              name: "Turkish Coffee",
              description: "Traditional slow-simmered Turkish coffee with rich foam",
              price: "70 ₺",
            },
            {
              name: "Mastic Turkish Coffee",
              description: "Traditional Turkish coffee infused with natural mastic",
              price: "75 ₺",
            },
            {
              name: "Dibek Coffee",
              description: "Stone-ground Anatolian coffee blend with a smooth body",
              price: "75 ₺",
            },
            {
              name: "Nescafe",
              description: "Classic hot instant coffee",
              price: "60 ₺",
            },
            {
              name: "Nescafe with Milk",
              description: "Smooth instant coffee prepared with warm milk",
              price: "70 ₺",
            },
          ],
        },
        {
          id: "cay",
          label: "Tea & Hot Drinks",
          subtitle:
            "Freshly brewed Turkish teas, herbal infusions, and cozy hot classics.",
          items: [
            {
              name: "Turkish Tea",
              description: "Freshly brewed black tea in a classic tulip glass",
              price: "20 ₺",
            },
            {
              name: "Cup of Tea",
              description: "Large mug of freshly brewed black tea",
              price: "30 ₺",
            },
            {
              name: "Takeaway Cup Tea",
              description: "Hot brewed black tea in a takeaway paper cup",
              price: "50 ₺",
            },
            {
              name: "Thermos Tea",
              description: "Hot brewed tea thermos service for tables and groups",
              price: "250 ₺",
              badge: "For Groups",
            },
            {
              name: "Herbal Teas",
              description: "Assorted loose-leaf herbal infusions brewed fresh",
              price: "60 ₺",
            },
            {
              name: "Oralet",
              description: "Traditional fruit-flavored hot Turkish drink",
              price: "25 ₺",
            },
            {
              name: "Hot Chocolate",
              description: "Creamy hot cocoa prepared with warm milk",
              price: "80 ₺",
            },
            {
              name: "Salep",
              description: "Traditional creamy winter orchid drink topped with cinnamon",
              price: "90 ₺",
            },
          ],
        },
        {
          id: "soguk",
          label: "Cold Drinks",
          subtitle:
            "Refreshing house coolers, sparkling mineral waters, and cold sodas.",
          items: [
            {
              name: "Cool Lime",
              description: "Crisp lime and fresh mint refresher",
              price: "120 ₺",
              badge: "Favorite",
            },
            {
              name: "Churchill",
              description: "Fresh lemon juice, sparkling mineral water, and sea salt",
              price: "90 ₺",
            },
            {
              name: "Cola",
              description: "Chilled cola bottle or can",
              price: "65 ₺",
            },
            {
              name: "Turkish Gazoz",
              description: "Chilled classic citrus soda",
              price: "45 ₺",
            },
            {
              name: "Lemon Soda",
              description: "Sparkling mineral water with natural lemon",
              price: "35 ₺",
            },
            {
              name: "Sparkling Water",
              description: "Chilled plain mineral water",
              price: "25 ₺",
            },
            {
              name: "Water",
              description: "Bottled spring water",
              price: "15 ₺",
            },
          ],
        },
        {
          id: "tatli",
          label: "Desserts",
          subtitle:
            "Fresh cakes, puddings, and warm desserts to pair with your coffee.",
          items: [
            {
              name: "Lotus Cup",
              description: "Creamy dessert layered with caramelized Lotus biscuit spread",
              price: "225 ₺",
              badge: "Favorite",
            },
            {
              name: "Chocolate Soufflé",
              description: "Warm oven-baked chocolate soufflé with a molten center",
              price: "200 ₺",
              badge: "Served Warm",
            },
            {
              name: "Dulce de Leche Dessert",
              description: "Signature milk-caramel cream dessert",
              price: "200 ₺",
            },
            {
              name: "Bella Vista",
              description: "Layered chocolate and pastry cream house dessert",
              price: "200 ₺",
            },
            {
              name: "Caramel Cube",
              description: "Soft sponge cake cube glazed with rich caramel",
              price: "200 ₺",
            },
            {
              name: "Supangle",
              description: "Traditional rich Turkish dark chocolate pudding",
              price: "150 ₺",
            },
          ],
        },
        {
          id: "atistirmalik",
          label: "Snacks",
          subtitle:
            "Hot pressed Turkish toasts and crispy sides.",
          items: [
            {
              name: "Kavurma Roast Toast",
              description: "Hot toasted sandwich with braised beef and melted kashar cheese",
              price: "180 ₺",
              badge: "Special",
            },
            {
              name: "Mixed Toast",
              description: "Classic toasted sandwich with Turkish sucuk and kashar cheese",
              price: "140 ₺",
            },
            {
              name: "Kashar Cheese Toast",
              description: "Crispy pressed toast filled with melted kashar cheese",
              price: "120 ₺",
            },
            {
              name: "French Fries",
              description: "Golden crispy potato fries",
              price: "60 ₺",
            },
          ],
        },
        {
          id: "hediyelik",
          label: "Gifts",
          subtitle:
            "Keepsakes from Mostar Books & Coffee.",
          items: [
            {
              name: "Keychain",
              description: "Mostar Books & Coffee souvenir keychain",
              price: "60 ₺",
              badge: "Souvenir",
            },
          ],
        },
      ],
    },
    story: {
      kicker: "Our Story",
      headingLine1: "Your second",
      headingAccent: "living room in Sahabiye.",
      imageAlt: "Mostar Books and Coffee reading tables and bookshelves",
      sealText: "Curated books",
      p1: "Named after the historic bridge that brings stories and people together, Mostar Books & Coffee was created as a calm sanctuary away from the city’s rush. Start a new chapter over morning filter coffee or linger into the afternoon with friends.",
      p2: "Every book on our shelves and every cup from our bar reflects the same care: a warm neighborhood stop where time slows down.",
      stats: [
        { value: "40", label: "Menu items", tone: "amber" },
        { value: "1,136", label: "Curated books", tone: "sage" },
        { value: "7/7", label: "Open every day", tone: "ink" },
      ],
    },
    gallery: {
      kicker: "Space & Atmosphere",
      headingLine1: "Designed for reading,",
      headingAccent: "focus, and rest.",
      intro:
        "Soft ambient lighting, comfortable seating, and bookshelves within arm’s reach—crafted to suit every hour of your day.",
      pillars: [
        {
          id: "books",
          title: "1,136 Books on Shelves",
          description:
            "Pick any title from our curated shelves spanning literature, history, philosophy, and contemporary fiction.",
        },
        {
          id: "tables",
          title: "Focus-Friendly Tables",
          description:
            "Sunlit wooden tables, fast reliable Wi-Fi, and power outlets at every corner so you can work or study in peace.",
        },
        {
          id: "coffee",
          title: "Fresh Roast & Brew",
          description:
            "Daily ground specialty beans brewed into filter coffee, V60, 18-hour Cold Brew, and espresso favorites.",
        },
      ],
    },
    reviews: {
      kicker: "Guest Notes",
      headingLine1: "Warm memories",
      headingAccent: "from our tables.",
      googleMaps: "Google Maps",
      googleCta: "Read reviews ↗",
      starsAria: "5 out of 5 stars",
      items: [
        {
          text: "One of the rare cafes that feels like home right away. Between the book corner and calm music, hours fly by effortlessly.",
          name: "Elif K.",
          role: "Book Reader · Google Review",
        },
        {
          text: "Calm, warm, and thoughtfully run. My favorite spot in Sahabiye to get work done or unwind with a quiet coffee.",
          name: "Mert A.",
          role: "Regular Guest · Google Review",
        },
        {
          text: "The Mostar Filter and Lotus Series are our go-to orders. Friendly hospitality and spacious tables make every visit great.",
          name: "Deniz Y.",
          role: "Coffee Lover · Google Review",
        },
      ],
    },
    location: {
      kicker: "Location & Contact",
      headingLine1: "Come join us",
      headingAccent: "for a coffee.",
      addressLabel: "Address",
      hoursLabel: "Opening Hours",
      daysLabel: "Open daily",
      contactLabel: "Contact",
      reservationTitle: "Meetings & Group Reservations",
      reservationDesc:
        "Reach us directly on WhatsApp to reserve tables for book clubs, meetings, or private gatherings.",
      whatsappBtn: "Message on WhatsApp",
      directionsBtn: "Get Directions",
      viewOnMapBtn: "View on Map",
      copyAddressBtn: "Copy Address",
      copiedAddressBtn: "Address Copied ✓",
      mapTitle: "Mostar Books & Coffee location map",
    },
    footer: {
      daysLabel: "Open daily",
      backToTop: "Top ↑",
      backToTopAria: "Back to top",
    },
    mobileBar: {
      ariaLabel: "Mobile quick access",
      menu: "Menu",
      library: "Library",
      reservation: "Reserve",
      location: "Location",
    },
    library: {
      kicker: "Mostar Library",
      headingLine1: "Books waiting",
      headingAccent: "on our shelves.",
      pageTitleLine1: "Mostar",
      pageTitleAccent: "Library Catalog.",
      backHome: "Back to Home",
      homeIntro: (titles, copies) =>
        `Search across ${titles} distinct titles and ${copies} total copies on our shelves by title, author, or ISBN.`,
      statTitles: "Distinct Titles",
      statCopies: "Total Copies",
      statAuthors: "Authors",
      searchPlaceholder: "Search by book title, author, or ISBN...",
      searchAria: "Search library catalog",
      allCategories: "All",
      copiesBadge: (n) => (n === 1 ? "1 Copy" : `${n} Copies`),
      askBookBtn: "Ask",
      emptyResult: (q) => `No books matched “${q}”.`,
      resetFilters: "Clear Filters",
      showingPreview: (shown, total) =>
        `Showing first ${shown} books · ${total} matching titles`,
      showingRange: (start, end, total) =>
        `Showing ${start} – ${end} of ${total} titles`,
      browseAllBtn: (titles) => `Explore Full Library (${titles} Books)`,
      sortLabel: "Sort:",
      sortFeatured: "Library Order",
      sortTitle: "Title (A-Z)",
      sortAuthor: "Author (A-Z)",
      sortCopies: "Most Copies",
      prevPage: "Previous",
      nextPage: "Next",
    },
    notFound: {
      badge: "404 · Page Not Found",
      title: "This page isn’t on our shelves.",
      description:
        "The link may have moved or been removed. Return to the home page to explore our menu and book corner.",
      backHome: "Back to Home",
    },
  },
};
