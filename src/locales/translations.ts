export type Language = 'uz' | 'tr' | 'en';

export interface TranslationContent {
  nav: {
    process: string;
    contact: string;
    ctaButton: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    ctaContact: string;
    ctaExplore: string;
    originName: string;
    destinationName: string;
    turkeyTag: string;
    originHub: string;
    uzbekistanTag: string;
    uzbekistanHub: string;
    transferLabel: string;
  };
  process: {
    badge: string;
    title: string;
    subtitle: string;
    steps: Array<{
      step: string;
      title: string;
      description: string;
      features: string[];
    }>;
    bannerTitle: string;
    bannerText: string;
    bannerCta: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    infoHeading: string;
    addressLabel: string;
    addressValue: string;
    emailLabel: string;
    phoneLabel: string;
    workHoursLabel: string;
    workHoursValue: string;
    form: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      gameTypeLabel: string;
      gameTypeOptions: {
        edutainment: string;
        mobileGame: string;
        kidsApp: string;
        other: string;
      };
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittingButton: string;
      successMessage: string;
      successSubtext: string;
      resetButton: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
    bridgeText: string;
    locationNote: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  tr: {
    nav: {
      process: "Nasıl Çalışır",
      contact: "İletişim",
      ctaButton: "Ortak Olun",
    },
    hero: {
      badge: "Dijital Köprü, Oyun & Eğitim Teknolojileri",
      titleLine1: "Dünyanın oyunları ve",
      titleLine2: "eğitim teknolojileri.",
      description: "xapp, dünyada geliştirilen eğitici mobil oyunları ve modern eğitim teknolojilerini Özbekistan pazarına taşır; tam lokalizasyon, entegrasyon ve dağıtım sağlar.",
      ctaContact: "İletişime Geçin",
      ctaExplore: "Modelimizi İnceleyin",
      originName: "Dünya",
      destinationName: "Özbekistan",
      turkeyTag: "Global Geliştiriciler",
      originHub: "Global Studios & EdTech",
      uzbekistanTag: "Özbekistan Pazarı",
      uzbekistanHub: "Tashkent Hub",
      transferLabel: "Kesintisiz Transfer",
    },
    process: {
      badge: "İş Modelimiz",
      title: "Oyun ve teknoloji transferi.",
      subtitle: "3 adımda dünyanın en başarılı oyunlarını ve eğitim teknolojilerini Özbekistan'ın milyonlarca kullanıcısıyla buluşturuyoruz.",
      steps: [
        {
          step: "01",
          title: "Seçiyoruz",
          description: "Dünyada kendini kanıtlamış yüksek kaliteli oyunları, eğitim platformlarını ve akıllı teknolojileri analiz edip seçiyoruz.",
          features: ["Global Piyasa & Metrik Analizi", "Pedagojik & Kalite Filtresi", "Bölgesel Büyüme Potansiyeli"],
        },
        {
          step: "02",
          title: "Uyarlıyoruz",
          description: "Özbekistan'ın diline (Özbekçe), eğitim standartlarına, kültürel dinamiklerine ve yerel ödeme sistemlerine eksiksiz uyarlıyoruz.",
          features: ["Kusursuz Özbekçe Dublaj & Metin", "Yerel Ödeme & Sistem Entegrasyonu", "Kültürel & Pedagojik Denetim"],
        },
        {
          step: "03",
          title: "Ulaştırıyoruz",
          description: "Doğru pazarlama kanalları, eğitim kurumları, telekom iş birlikleri ve optimize edilmiş mağaza stratejisiyle kullanıcıya ulaştırıyoruz.",
          features: ["Bölgesel ASO & Reklam Kampanyaları", "Telekom & Dağıtım Ortaklıkları", "7/24 Yerel Topluluk Yönetimi"],
        },
      ],
      bannerTitle: "Oyununuzu veya eğitim teknolojinizi Özbekistan pazarına taşımaya hazır mısınız?",
      bannerText: "Lokalizasyondan ödeme ve pazarlamaya kadar tüm süreci uçtan uca üstleniyoruz.",
      bannerCta: "İş Birliği Başvurusu",
    },
    contact: {
      badge: "İletişim & İş Birliği",
      title: "Birlikte çalışalım.",
      subtitle: "Oyununuzu veya eğitim teknolojinizi Özbekistan pazarına taşımak için bize yazın.",
      infoHeading: "Doğrudan İletişim",
      addressLabel: "Adres",
      addressValue: "Taşkent, Özbekistan",
      emailLabel: "E-posta",
      phoneLabel: "Telefon",
      workHoursLabel: "Çalışma Saatleri",
      workHoursValue: "Pzt - Cuma: 09:00 - 18:00 (GMT+5)",
      form: {
        title: "Projenizi Bize Ulaştırın",
        subtitle: "Aşağıdaki formu doldurun, projenizi birlikte değerlendirelim.",
        nameLabel: "Adınız Soyadınız",
        namePlaceholder: "Örn: Ahmet Yılmaz",
        emailLabel: "E-posta Adresiniz",
        emailPlaceholder: "ahmet@studio.com",
        companyLabel: "Şirket / Stüdyo Adı",
        companyPlaceholder: "Örn: Global EdTech & Games Studio",
        gameTypeLabel: "Proje / Çözüm Türü",
        gameTypeOptions: {
          edutainment: "Eğitici Oyun & Zeka Uygulaması",
          mobileGame: "Mobil Oyun (Casual/Midcore)",
          kidsApp: "Eğitim Teknolojisi (EdTech) / Çocuk",
          other: "Diğer / Yeni Proje",
        },
        messageLabel: "Proje Detayları & Bağlantılar",
        messagePlaceholder: "Oyununuz, eğitim teknolojiniz veya Özbekistan hedefleriniz hakkında kısa bilgi verin...",
        submitButton: "Başvuruyu Gönder",
        submittingButton: "Gönderiliyor...",
        successMessage: "Talebiniz başarıyla alındı!",
        successSubtext: "En kısa sürede inceleyip e-posta adresiniz üzerinden geri dönüş yapacağız.",
        resetButton: "Yeni Mesaj Gönder",
      },
    },
    footer: {
      tagline: "Dünyadan Özbekistan'a kesintisiz oyun ve eğitim teknolojileri köprüsü.",
      rights: "xapp. Tüm hakları saklıdır.",
      bridgeText: "Dünya'dan Özbekistan'a",
      locationNote: "Taşkent, Özbekistan",
    },
  },

  uz: {
    nav: {
      process: "Qanday Ishlaydi",
      contact: "Aloqa",
      ctaButton: "Hamkor Bo'ling",
    },
    hero: {
      badge: "Raqamli Ko'prik, O'yinlar & Ta'lim Texnologiyalari",
      titleLine1: "Dunyoning o'yinlari va",
      titleLine2: "ta'lim texnologiyalari.",
      description: "xapp — dunyo bo'ylab ishlab chiqilgan eng sara ta'lim texnologiyalari, aqliy va mobil o'yinlarni O'zbekiston bozoriga olib kiradi; to'liq mahalliylashtirish, integratsiya va tarqatishni ta'minlaydi.",
      ctaContact: "Bog'lanish",
      ctaExplore: "Modelimiz bilan tanishing",
      originName: "Dunyo",
      destinationName: "O'zbekiston",
      turkeyTag: "Global Dasturchilar",
      originHub: "Global Studios & EdTech",
      uzbekistanTag: "O'zbekiston Bozori",
      uzbekistanHub: "Toshkent Hub",
      transferLabel: "To'xtovsiz Kontent Oqimi",
    },
    process: {
      badge: "Ishlash Jarayoni",
      title: "Kontent & texnologiya transferi.",
      subtitle: "3 bosqichda dunyoning eng muvaffaqiyatli o'yinlari va ta'lim texnologiyalarini O'zbekistonning millionlab foydalanuvchilariga yetkazamiz.",
      steps: [
        {
          step: "01",
          title: "Saralaymiz",
          description: "Dunyo bo'ylab o'zini oqlagan yuqori sifatli o'yinlar, ta'lim platformalari va intellektual texnologiyalarni tahlil qilib tanlaymiz.",
          features: ["Global Bozor & Metrik Tahlili", "Pedagogik & Sifat Filtri", "Mintaqaviy O'sish Potensiali"],
        },
        {
          step: "02",
          title: "Moslashtiramiz",
          description: "O'zbekiston tili (o'zbek tili), ta'lim standartlari, madaniy qadriyatlari va mahalliy to'lov tizimlariga to'liq moslaymiz.",
          features: ["Mukammal O'zbekcha Ovoz & Matn", "Mahalliy To'lov & Tizim Integratsiyasi", "Madaniy & Pedagogik Nazorat"],
        },
        {
          step: "03",
          title: "Yetkazamiz",
          description: "To'g'ri marketing kanallari, ta'lim muassasalari, telekom operatorlar bilan hamkorlik va App Store/Play Store strategiyasi orqali taqdim etamiz.",
          features: ["Mintaqaviy ASO & Reklama", "Telekom & Tarqatish Hamkorligi", "24/7 Mahalliy Hamjamiyat Boshqaruvi"],
        },
      ],
      bannerTitle: "O'yiningiz yoki ta'lim texnologiyangizni O'zbekiston bozoriga olib kirishga tayyormisiz?",
      bannerText: "Lokalizatsiyadan tortib to to'lov va marketinggacha bo'lgan barcha jarayonni biz to'liq o'z zimmamizga olamiz.",
      bannerCta: "Hamkorlik arizasi",
    },
    contact: {
      badge: "Aloqa & Hamkorlik",
      title: "Birgalikda ishlaylik.",
      subtitle: "O'yiningiz yoki ta'lim texnologiyangizni O'zbekiston bozoriga olib kirish uchun biz bilan bog'laning.",
      infoHeading: "To'g'ridan-to'g'ri Aloqa",
      addressLabel: "Manzil",
      addressValue: "Toshkent shahri, O'zbekiston",
      emailLabel: "Elektron pochta",
      phoneLabel: "Telefon",
      workHoursLabel: "Ish Vaqti",
      workHoursValue: "Dush - Juma: 09:00 - 18:00 (GMT+5)",
      form: {
        title: "Loyihangizni Bizga Yuboring",
        subtitle: "Quyidagi formani to'ldiring, loyihangizni birgalikda ko'rib chiqamiz.",
        nameLabel: "Ism Familiyangiz",
        namePlaceholder: "Masalan: Jasur Rahimov",
        emailLabel: "Elektron Pochta",
        emailPlaceholder: "jasur@studio.com",
        companyLabel: "Kompaniya / Studiya Nomi",
        companyPlaceholder: "Masalan: Global EdTech & Games Studio",
        gameTypeLabel: "Loyiha / Yechim Yo'nalishi",
        gameTypeOptions: {
          edutainment: "Ta'limiy & Aqliy O'yin",
          mobileGame: "Mobil O'yin (Casual/Midcore)",
          kidsApp: "Ta'lim Texnologiyasi (EdTech) / Bolalar",
          other: "Boshqa / Yangi Loyiha",
        },
        messageLabel: "Loyiha Haqida Qisqacha & Havolalar",
        messagePlaceholder: "O'yiningiz, ta'lim platformangiz yoki O'zbekistondagi maqsadlaringiz haqida yozing...",
        submitButton: "Arizani Yuborish",
        submittingButton: "Yuborilmoqda...",
        successMessage: "Arizangiz muvaffaqiyatli qabul qilindi!",
        successSubtext: "Tez orada arizangizni ko'rib chiqib, ko'rsatilgan elektron pochta orqali bog'lanamiz.",
        resetButton: "Yana Xabar Yuborish",
      },
    },
    footer: {
      tagline: "Dunyodan O'zbekistonga ishonchli o'yinlar va ta'lim texnologiyalari ko'prigi.",
      rights: "xapp. Barcha huquqlar himoyalangan.",
      bridgeText: "Dunyodan O'zbekistonga",
      locationNote: "Toshkent, O'zbekiston",
    },
  },

  en: {
    nav: {
      process: "How It Works",
      contact: "Contact",
      ctaButton: "Partner With Us",
    },
    hero: {
      badge: "Digital Bridge, Games & EdTech",
      titleLine1: "World's games &",
      titleLine2: "educational technologies.",
      description: "xapp brings top-tier mobile games and modern educational technologies from around the world to Uzbekistan with full localization, distribution, and local monetization.",
      ctaContact: "Get in Touch",
      ctaExplore: "Explore Our Model",
      originName: "World",
      destinationName: "Uzbekistan",
      turkeyTag: "Global Studios",
      originHub: "Global Studios & EdTech",
      uzbekistanTag: "Uzbekistan Market",
      uzbekistanHub: "Tashkent Hub",
      transferLabel: "Seamless Content Transfer",
    },
    process: {
      badge: "Our Model",
      title: "Games & edtech transfer.",
      subtitle: "Connecting the world's leading games and educational technologies with millions of users in Uzbekistan across 3 structured steps.",
      steps: [
        {
          step: "01",
          title: "Select",
          description: "We identify and select proven, high-quality games, learning platforms, and educational technologies worldwide.",
          features: ["Global Market & Metric Analysis", "Pedagogical Quality Filter", "Regional Growth Potential"],
        },
        {
          step: "02",
          title: "Adapt",
          description: "We adapt everything to the Uzbek language, educational standards, cultural nuances, and local payment systems.",
          features: ["Flawless Uzbek Dubbing & Text", "Local Payment & System Integration", "Cultural & Pedagogical Compliance"],
        },
        {
          step: "03",
          title: "Deliver",
          description: "We distribute through optimal marketing channels, educational institutions, telecom partnerships, and App Store/Play Store regional campaigns.",
          features: ["Regional ASO & Ad Campaigns", "Telecom & Distribution Partnerships", "24/7 Local Community Support"],
        },
      ],
      bannerTitle: "Ready to bring your games or edtech to Uzbekistan?",
      bannerText: "We take care of the entire lifecycle from localization to payments and regional marketing.",
      bannerCta: "Partner With Us",
    },
    contact: {
      badge: "Contact & Partnership",
      title: "Let's work together.",
      subtitle: "Reach out to expand your games or educational technologies into Uzbekistan.",
      infoHeading: "Direct Contact",
      addressLabel: "Address",
      addressValue: "Tashkent, Uzbekistan",
      emailLabel: "Email",
      phoneLabel: "Phone",
      workHoursLabel: "Working Hours",
      workHoursValue: "Mon - Fri: 09:00 - 18:00 (GMT+5)",
      form: {
        title: "Submit Your Game / EdTech Solution",
        subtitle: "Fill out the form below to evaluate your project together.",
        nameLabel: "Your Name",
        namePlaceholder: "e.g. Alex Johnson",
        emailLabel: "Email Address",
        emailPlaceholder: "alex@studio.com",
        companyLabel: "Studio / Company Name",
        companyPlaceholder: "e.g. Global EdTech & Games Studio",
        gameTypeLabel: "Project / Solution Type",
        gameTypeOptions: {
          edutainment: "Edutainment & Brain App",
          mobileGame: "Mobile Game (Casual/Midcore)",
          kidsApp: "Educational Technology (EdTech) / Kids",
          other: "Other / New Initiative",
        },
        messageLabel: "Project Overview & Links",
        messagePlaceholder: "Briefly tell us about your game, learning platform, or goals for Uzbekistan...",
        submitButton: "Send Inquiry",
        submittingButton: "Sending...",
        successMessage: "Your inquiry has been submitted!",
        successSubtext: "We will review your project and get back to your email shortly.",
        resetButton: "Send Another Message",
      },
    },
    footer: {
      tagline: "The seamless game and educational technology bridge from the world to Uzbekistan.",
      rights: "xapp. All rights reserved.",
      bridgeText: "From the World to Uzbekistan",
      locationNote: "Tashkent, Uzbekistan",
    },
  },
};
