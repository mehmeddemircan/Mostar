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
  id: "sicak" | "soguk" | "tatli";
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
        { label: "Özel Reçete", value: "12+" },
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
      searchPlaceholder: "Menüde ara (ör. Lotus, V60, Çay)",
      searchAria: "Menüde ürün ara",
      tabsAria: "Menü kategorileri",
      emptyResult: (q) => `“${q}” için eşleşen ürün bulunamadı.`,
      showAllBtn: "Tüm Menüyü Göster",
      onlySectionBtn: "Sadece bu bölüm →",
      signatures: [
        {
          name: "Mostar Filtre",
          note: "Bölgesel seçki çekirdeklerden dengeli ve temiz içimli günlük demleme",
          price: "180 ₺",
          tag: "İmza Seçki",
          categoryId: "sicak",
          image:
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=88",
        },
        {
          name: "Cold Brew",
          note: "18 saat soğuk demleme ile kadifemsi gövde ve kakao notaları",
          price: "210 ₺",
          tag: "18 Saat Demleme",
          categoryId: "soguk",
          image:
            "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=88",
        },
        {
          name: "Lotus Serisi",
          note: "Karamelize Lotus kreması, vanilya ve çift shot espresso uyumu",
          price: "240 ₺",
          tag: "Çok Tercih Edilen",
          categoryId: "sicak",
          image:
            "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=88",
        },
      ],
      categories: [
        {
          id: "sicak",
          label: "Sıcak Kahveler",
          subtitle:
            "Taze kavrulmuş çekirdeklerle günlük hazırlanan espresso ve demlemeler.",
          items: [
            {
              name: "Mostar Filtre Kahve",
              description: "Orta kavrum, fındık ve sütlü çikolata notaları",
              price: "180 ₺",
              badge: "İmza",
            },
            {
              name: "Flat White",
              description: "Çift shot espresso üzerine ipeksi mikro süt köpüğü",
              price: "195 ₺",
            },
            {
              name: "Cortado",
              description: "Eşit oranda espresso ve sıcak süt dengesi",
              price: "185 ₺",
            },
            {
              name: "V60 Pour Over",
              description:
                "Tek köken çekirdekten berrak ve aromatik el demlemesi",
              price: "225 ₺",
              badge: "Özel Demleme",
            },
            {
              name: "Lotus Latte",
              description:
                "Karamelize bisküvi kreması, vanilya ve kadifemsi süt",
              price: "240 ₺",
              badge: "Favori",
            },
            {
              name: "Geleneksel Türk Kahvesi",
              description:
                "Köz tadında ağır ateşte, lokum ve su eşliğinde",
              price: "145 ₺",
            },
          ],
        },
        {
          id: "soguk",
          label: "Soğuk İçecekler",
          subtitle:
            "Yavaş demlenmiş kahveler ve ferahlatıcı mevsimlik tarifler.",
          items: [
            {
              name: "Cold Brew",
              description:
                "18 saat soğuk demleme, düşük asidite ve pürüzsüz bitiş",
              price: "210 ₺",
              badge: "18 Saat",
            },
            {
              name: "Iced Lotus Latte",
              description: "Buz üzerinde espresso, soğuk süt ve Lotus sosu",
              price: "245 ₺",
              badge: "Favori",
            },
            {
              name: "Iced Americano",
              description: "Çift shot espresso ve soğuk filtrelenmiş su",
              price: "180 ₺",
            },
            {
              name: "Espresso Tonic",
              description:
                "Narenciye dokunuşlu tonik üzerinde parlak espresso",
              price: "220 ₺",
            },
            {
              name: "Ev Yapımı Nane Limonata",
              description:
                "Taze sıkılmış limon, bahçe nanesi ve hafif bal dengesi",
              price: "175 ₺",
            },
            {
              name: "Orman Meyveli Cold Tea",
              description:
                "Soğuk demlenmiş hibiskus ve kırmızı meyve infüzyonu",
              price: "185 ₺",
            },
          ],
        },
        {
          id: "tatli",
          label: "Çay & Tatlılar",
          subtitle:
            "Kitabınıza eşlik eden seçkin bitki çayları ve günlük tatlılar.",
          items: [
            {
              name: "San Sebastian Cheesecake",
              description: "Sıcak Belçika çikolatası sosu ile günlük fırından",
              price: "250 ₺",
              badge: "Günlük",
            },
            {
              name: "Lotus Magnolia",
              description:
                "Hafif pastacı kreması, muz ve Lotus bisküvi katmanları",
              price: "220 ₺",
            },
            {
              name: "Tiramisu",
              description:
                "Espresso ile ıslatılmış kedi dili ve mascarpone kreması",
              price: "235 ₺",
            },
            {
              name: "Fincan Demleme Siyah Çay",
              description: "İlk hasat Karadeniz yapraklarından taze dem",
              price: "85 ₺",
            },
            {
              name: "Adaçayı & Ihlamur Karışımı",
              description: "Bal ve taze limon dilimi ile demlik sunum",
              price: "155 ₺",
            },
            {
              name: "Matcha Latte",
              description: "Seremoni sınıfı Japon yeşil çayı ve sıcak süt",
              price: "225 ₺",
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
        { value: "12+", label: "Özel kahve", tone: "amber" },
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
        { label: "House Recipes", value: "12+" },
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
      searchPlaceholder: "Search menu (e.g. Lotus, V60, Tea)",
      searchAria: "Search menu items",
      tabsAria: "Menu categories",
      emptyResult: (q) => `No menu items matched “${q}”.`,
      showAllBtn: "Show Full Menu",
      onlySectionBtn: "Only this section →",
      signatures: [
        {
          name: "Mostar Filter",
          note: "Balanced daily brew from curated single-origin and regional beans",
          price: "180 ₺",
          tag: "Signature",
          categoryId: "sicak",
          image:
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=88",
        },
        {
          name: "Cold Brew",
          note: "18-hour slow cold extraction with velvety body and cocoa notes",
          price: "210 ₺",
          tag: "18h Steep",
          categoryId: "soguk",
          image:
            "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=88",
        },
        {
          name: "Lotus Series",
          note: "Caramelized Lotus cream, vanilla, and double-shot espresso harmony",
          price: "240 ₺",
          tag: "Guest Favorite",
          categoryId: "sicak",
          image:
            "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=88",
        },
      ],
      categories: [
        {
          id: "sicak",
          label: "Hot Coffees",
          subtitle:
            "Freshly roasted beans crafted daily into espresso classics and pour-overs.",
          items: [
            {
              name: "Mostar Filter Coffee",
              description: "Medium roast with toasted hazelnut and milk chocolate notes",
              price: "180 ₺",
              badge: "Signature",
            },
            {
              name: "Flat White",
              description: "Double espresso layered with silky micro-foamed milk",
              price: "195 ₺",
            },
            {
              name: "Cortado",
              description: "Equal balance of rich espresso and warm textured milk",
              price: "185 ₺",
            },
            {
              name: "V60 Pour Over",
              description: "Clean, aromatic hand-brewed single-origin filter coffee",
              price: "225 ₺",
              badge: "Hand Brew",
            },
            {
              name: "Lotus Latte",
              description: "Caramelized Biscoff cream, vanilla, and velvety steamed milk",
              price: "240 ₺",
              badge: "Favorite",
            },
            {
              name: "Traditional Turkish Coffee",
              description: "Slow-simmered traditional roast, served with Turkish delight",
              price: "145 ₺",
            },
          ],
        },
        {
          id: "soguk",
          label: "Cold Drinks",
          subtitle:
            "Slow-steeped cold coffees and refreshing seasonal house infusions.",
          items: [
            {
              name: "Cold Brew",
              description: "18-hour cold steep with low acidity and smooth chocolate finish",
              price: "210 ₺",
              badge: "18 Hours",
            },
            {
              name: "Iced Lotus Latte",
              description: "Double espresso over ice with cold milk and Lotus cream",
              price: "245 ₺",
              badge: "Favorite",
            },
            {
              name: "Iced Americano",
              description: "Double-shot espresso poured over chilled filtered water",
              price: "180 ₺",
            },
            {
              name: "Espresso Tonic",
              description: "Bright espresso layered over citrus-infused tonic water",
              price: "220 ₺",
            },
            {
              name: "Homemade Mint Lemonade",
              description: "Freshly squeezed lemon, garden mint, and a hint of honey",
              price: "175 ₺",
            },
            {
              name: "Forest Berry Cold Tea",
              description: "Cold-infused hibiscus and red berry herbal blend",
              price: "185 ₺",
            },
          ],
        },
        {
          id: "tatli",
          label: "Tea & Desserts",
          subtitle:
            "Loose-leaf herbal teas and daily baked treats made to pair with a book.",
          items: [
            {
              name: "San Sebastian Cheesecake",
              description: "Fresh from the oven daily, served with warm Belgian chocolate",
              price: "250 ₺",
              badge: "Fresh Daily",
            },
            {
              name: "Lotus Magnolia",
              description: "Light pastry cream layered with fresh banana and Lotus biscuit",
              price: "220 ₺",
            },
            {
              name: "Tiramisu",
              description: "Espresso-soaked savoiardi with whipped mascarpone cream",
              price: "235 ₺",
            },
            {
              name: "Brewed Black Tea",
              description: "First-flush Black Sea loose-leaf tea served fresh",
              price: "85 ₺",
            },
            {
              name: "Sage & Linden Blossom Tea",
              description: "Pot-brewed herbal blend served with honey and fresh lemon",
              price: "155 ₺",
            },
            {
              name: "Matcha Latte",
              description: "Ceremonial-grade Japanese green tea whisked with warm milk",
              price: "225 ₺",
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
        { value: "12+", label: "House brews", tone: "amber" },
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
