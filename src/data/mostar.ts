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

export const SITE_INFO = {
  brand: "Mostar Kitap & Kahve",
  hours: "09:00 – 23:00",
  days: "Her gün açık",
  phone: "0507 725 94 91",
  phoneHref: "tel:+905077259491",
  email: "mostarkitapkahve@gmail.com",
  emailHref: "mailto:mostarkitapkahve@gmail.com",
  instagramHandle: "@mostarkitapvekahve",
  instagramUrl: "https://www.instagram.com/mostarkitapvekahve/",
  whatsappReservationUrl:
    "https://wa.me/905077259491?text=Merhaba%2C%20toplant%C4%B1%20ve%20etkinlik%20rezervasyonu%20i%C3%A7in%20ileti%C5%9Fime%20ge%C3%A7mek%20istiyorum.",
  addressLine1: "Sahabiye, Açık Sk. No:8/C",
  addressLine2: "38010 Kocasinan / Kayseri",
  fullAddress: "Mostar Kitap Kahve, Sahabiye, Açık Sk. No:8/C, 38010 Kocasinan / Kayseri",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Mostar+Kitap+Kahve,+Sahabiye,+A%C3%A7%C4%B1k+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Mostar+Kitap+Kahve,+Sahabiye,+A%C3%A7%C4%B1k+Sk.+No:8%2FC,+38010+Kocasinan%2FKayseri",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Mostar+Kitap+Kahve,+Sahabiye,+Açık+Sk.+No:8/C,+38010+Kocasinan/Kayseri&output=embed",
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/mostar-bar.jpg",
    alt: "Mostar Kitap ve Kahve barı ve sıcak ahşap iç mekânı",
    caption: "Ahşap dokular, yeşil bitkiler ve taze demlenen kahveler",
    tag: "Mostar İç Mekân",
  },
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=88",
    alt: "Özenle demlenen kahve barı",
    caption: "Her fincanda dengeli kavrum, her masada sakinlik",
    tag: "Nitelikli Kahve",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=88",
    alt: "Kitap okuma ve çalışma alanı",
    caption: "500’ü aşkın seçkin kitapla gün boyu keyifli bir mola",
    tag: "Kitap Arşivi",
  },
];

export const SIGNATURE_DRINKS: SignatureDrink[] = [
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
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "sicak",
    label: "Sıcak Kahveler",
    subtitle: "Taze kavrulmuş çekirdeklerle günlük hazırlanan espresso ve demlemeler.",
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
        description: "Tek köken çekirdekten berrak ve aromatik el demlemesi",
        price: "225 ₺",
        badge: "Özel Demleme",
      },
      {
        name: "Lotus Latte",
        description: "Karamelize bisküvi kreması, vanilya ve kadifemsi süt",
        price: "240 ₺",
        badge: "Favori",
      },
      {
        name: "Geleneksel Türk Kahvesi",
        description: "Köz tadında ağır ateşte, lokum ve su eşliğinde",
        price: "145 ₺",
      },
    ],
  },
  {
    id: "soguk",
    label: "Soğuk İçecekler",
    subtitle: "Yavaş demlenmiş kahveler ve ferahlatıcı mevsimlik tarifler.",
    items: [
      {
        name: "Cold Brew",
        description: "18 saat soğuk demleme, düşük asidite ve pürüzsüz bitiş",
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
        description: "Narenciye dokunuşlu tonik üzerinde parlak espresso",
        price: "220 ₺",
      },
      {
        name: "Ev Yapımı Nane Limonata",
        description: "Taze sıkılmış limon, bahçe nanesi ve hafif bal dengesi",
        price: "175 ₺",
      },
      {
        name: "Orman Meyveli Cold Tea",
        description: "Soğuk demlenmiş hibiskus ve kırmızı meyve infüzyonu",
        price: "185 ₺",
      },
    ],
  },
  {
    id: "tatli",
    label: "Çay & Tatlılar",
    subtitle: "Kitabınıza eşlik eden seçkin bitki çayları ve günlük tatlılar.",
    items: [
      {
        name: "San Sebastian Cheesecake",
        description: "Sıcak Belçika çikolatası sosu ile günlük fırından",
        price: "250 ₺",
        badge: "Günlük",
      },
      {
        name: "Lotus Magnolia",
        description: "Hafif pastacı kreması, muz ve Lotus bisküvi katmanları",
        price: "220 ₺",
      },
      {
        name: "Tiramisu",
        description: "Espresso ile ıslatılmış kedi dili ve mascarpone kreması",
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
];

export const GUEST_REVIEWS: GuestReview[] = [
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
];
