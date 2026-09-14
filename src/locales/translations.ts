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
    stats: {
      marketReach: { value: string; label: string };
      localization: { value: string; label: string };
      speed: { value: string; label: string };
    };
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
      badge: "Dijital Köprü & Oyun Yayıncılığı",
      titleLine1: "Dünyanın oyunları.",
      titleLine2: "Özbekistan'ın ekranları.",
      description: "xapp, dünyada geliştirilen eğitici, zeka geliştirici ve akıllı mobil oyunları Özbekistan pazarına taşır; tam lokalizasyon ve dağıtım sağlar.",
      ctaContact: "İletişime Geçin",
      ctaExplore: "Modelimizi İnceleyin",
      originName: "Dünya",
      destinationName: "Özbekistan",
      turkeyTag: "Global Geliştiriciler",
      originHub: "Global Studios",
      uzbekistanTag: "Özbekistan Pazarı",
      uzbekistanHub: "Tashkent Hub",
      transferLabel: "Kesintisiz Transfer",
      stats: {
        marketReach: { value: "37M+", label: "Özbekistan Nüfusu & Genç Pazar" },
        localization: { value: "%100", label: "Kültürel & Dil Adaptasyonu" },
        speed: { value: "3x", label: "Daha Hızlı Bölgesel Büyüme" },
      },
    },
    process: {
      badge: "İş Modelimiz",
      title: "Oyun transferi.",
      subtitle: "3 adımda dünyanın en başarılı oyunlarını Özbekistan'ın milyonlarca kullanıcısıyla buluşturuyoruz.",
      steps: [
        {
          step: "01",
          title: "Seçiyoruz",
          description: "Dünyada kendini kanıtlamış, yüksek kaliteli, eğitici ve zeka geliştiren oyunları analiz edip seçiyoruz.",
          features: ["Global Piyasa & Metrik Analizi", "Pedagojik & Kalite Filtresi", "Bölgesel Büyüme Potansiyeli"],
        },
        {
          step: "02",
          title: "Uyarlıyoruz",
          description: "Özbekistan'ın diline (Özbekçe), kültürel dinamiklerine, yerel ödeme sistemlerine ve kullanıcı alışkanlıklarına eksiksiz uyarlıyoruz.",
          features: ["Kusursuz Özbekçe Dublaj & Metin", "Yerel Ödeme Entegrasyonu", "Kültürel Hassasiyet Denetimi"],
        },
        {
          step: "03",
          title: "Ulaştırıyoruz",
          description: "Doğru pazarlama kanalları, yerel telekom iş birlikleri ve optimize edilmiş App Store/Play Store stratejisiyle kullanıcıya ulaştırıyoruz.",
          features: ["Bölgesel ASO & Reklam Kampanyaları", "Telekom & Dağıtım Ortaklıkları", "7/24 Yerel Topluluk Yönetimi"],
        },
      ],
      bannerTitle: "Oyununuzu Özbekistan pazarına taşımaya hazır mısınız?",
      bannerText: "Lokalizasyondan ödeme ve pazarlamaya kadar tüm süreci uçtan uca üstleniyoruz.",
      bannerCta: "İş Birliği Başvurusu",
    },
    contact: {
      badge: "İletişim & İş Birliği",
      title: "Birlikte çalışalım.",
      subtitle: "Oyununuzu Özbekistan pazarına taşımak veya yeni projeler geliştirmek için bize yazın.",
      infoHeading: "Doğrudan İletişim",
      addressLabel: "Adres",
      addressValue: "Taşkent, Özbekistan",
      emailLabel: "E-posta",
      phoneLabel: "Telefon",
      workHoursLabel: "Çalışma Saatleri",
      workHoursValue: "Pzt - Cuma: 09:00 - 18:00 (GMT+5)",
      form: {
        title: "Oyununuzu Bize Ulaştırın",
        subtitle: "Aşağıdaki formu doldurun, projenizi birlikte değerlendirelim.",
        nameLabel: "Adınız Soyadınız",
        namePlaceholder: "Örn: Ahmet Yılmaz",
        emailLabel: "E-posta Adresiniz",
        emailPlaceholder: "ahmet@studio.com",
        companyLabel: "Şirket / Stüdyo Adı",
        companyPlaceholder: "Örn: Pixel Games Studio",
        gameTypeLabel: "Oyun Türü / Proje",
        gameTypeOptions: {
          edutainment: "Eğitici & Zeka Oyunu",
          mobileGame: "Mobil Oyun (Casual/Midcore)",
          kidsApp: "Çocuk & Aile Uygulaması",
          other: "Diğer / Yeni Proje",
        },
        messageLabel: "Proje Detayları & Oyun Linki",
        messagePlaceholder: "Oyununuz, mevcut indirme sayıları veya Özbekistan hedefleriniz hakkında kısa bilgi verin...",
        submitButton: "Başvuruyu Gönder",
        submittingButton: "Gönderiliyor...",
        successMessage: "Talebiniz başarıyla alındı!",
        successSubtext: "En kısa sürede inceleyip e-posta adresiniz üzerinden geri dönüş yapacağız.",
        resetButton: "Yeni Mesaj Gönder",
      },
    },
    footer: {
      tagline: "Dünyadan Özbekistan'a kesintisiz oyun ve içerik köprüsü.",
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
      badge: "Raqamli Ko'prik & O'yin Nashriyoti",
      titleLine1: "Dunyoning o'yinlari.",
      titleLine2: "O'zbekistonning ekranlari.",
      description: "xapp — dunyo bo'ylab ishlab chiqilgan eng sara ta'limiy, aqliy va sifatli mobil o'yinlarni O'zbekiston bozoriga olib kiradi; to'liq mahalliylashtirish va tarqatishni ta'minlaydi.",
      ctaContact: "Bog'lanish",
      ctaExplore: "Modelimiz bilan tanishing",
      originName: "Dunyo",
      destinationName: "O'zbekiston",
      turkeyTag: "Global Dasturchilar",
      originHub: "Xalqaro Studiyalar",
      uzbekistanTag: "O'zbekiston Bozori",
      uzbekistanHub: "Toshkent Hub",
      transferLabel: "To'xtovsiz Kontent Oqimi",
      stats: {
        marketReach: { value: "37M+", label: "O'zbekiston Aholisi & Yosh Bozor" },
        localization: { value: "100%", label: "Madaniy & Til Moslashuvi" },
        speed: { value: "3x", label: "Tezroq Mintaqaviy O'sish" },
      },
    },
    process: {
      badge: "Ishlash Jarayoni",
      title: "O'yin transferi.",
      subtitle: "3 bosqichda dunyoning eng muvaffaqiyatli o'yinlarini O'zbekistonning millionlab foydalanuvchilariga yetkazamiz.",
      steps: [
        {
          step: "01",
          title: "Saralaymiz",
          description: "Dunyo bo'ylab o'zini oqlagan, yuqori sifatli, ta'limiy va intellektual salohiyatga ega o'yinlarni tahlil qilib tanlaymiz.",
          features: ["Global Bozor & Metrik Tahlili", "Pedagogik & Sifat Filtri", "Mintaqaviy O'sish Potensiali"],
        },
        {
          step: "02",
          title: "Moslashtiramiz",
          description: "O'zbekiston tili (o'zbek tili), madaniy qadriyatlari, mahalliy to'lov tizimlari va foydalanuvchi odatlariga to'liq moslaymiz.",
          features: ["Mukammal O'zbekcha Ovoz & Matn", "Mahalliy To'lov Integratsiyasi", "Madaniy Moslik Nazorati"],
        },
        {
          step: "03",
          title: "Yetkazamiz",
          description: "To'g'ri marketing kanallari, telekom operatorlar bilan hamkorlik va optimallashtirilgan App Store/Play Store strategiyasi orqali taqdim etamiz.",
          features: ["Mintaqaviy ASO & Reklama", "Telekom & Tarqatish Hamkorligi", "24/7 Mahalliy Hamjamiyat Boshqaruvi"],
        },
      ],
      bannerTitle: "O'yiningizni O'zbekiston bozoriga olib kirishga tayyormisiz?",
      bannerText: "Lokalizatsiyadan tortib to to'lov va marketinggacha bo'lgan barcha jarayonni biz to'liq o'z zimmamizga olamiz.",
      bannerCta: "Hamkorlik arizasi",
    },
    contact: {
      badge: "Aloqa & Hamkorlik",
      title: "Birgalikda ishlaylik.",
      subtitle: "O'yiningizni O'zbekiston bozoriga olib kirish yoki yangi loyihalar bo'yicha biz bilan bog'laning.",
      infoHeading: "To'g'ridan-to'g'ri Aloqa",
      addressLabel: "Manzil",
      addressValue: "Toshkent shahri, O'zbekiston",
      emailLabel: "Elektron pochta",
      phoneLabel: "Telefon",
      workHoursLabel: "Ish Vaqti",
      workHoursValue: "Dush - Juma: 09:00 - 18:00 (GMT+5)",
      form: {
        title: "O'yiningizni Bizga Yuboring",
        subtitle: "Quyidagi formani to'ldiring, loyihangizni birgalikda ko'rib chiqamiz.",
        nameLabel: "Ism Familiyangiz",
        namePlaceholder: "Masalan: Jasur Rahimov",
        emailLabel: "Elektron Pochta",
        emailPlaceholder: "jasur@studio.com",
        companyLabel: "Kompaniya / Studiya Nomi",
        companyPlaceholder: "Masalan: Pixel Games Studio",
        gameTypeLabel: "O'yin Yo'nalishi / Loyiha",
        gameTypeOptions: {
          edutainment: "Ta'limiy & Aqliy O'yin",
          mobileGame: "Mobil O'yin (Casual/Midcore)",
          kidsApp: "Bolalar & Oila Ilovasi",
          other: "Boshqa / Yangi Loyiha",
        },
        messageLabel: "Loyiha Haqida Qisqacha & O'yin Havolasi",
        messagePlaceholder: "O'yiningiz, yuklanishlar soni yoki O'zbekistondagi maqsadlaringiz haqida yozing...",
        submitButton: "Arizani Yuborish",
        submittingButton: "Yuborilmoqda...",
        successMessage: "Arizangiz muvaffaqiyatli qabul qilindi!",
        successSubtext: "Tez orada arizangizni ko'rib chiqib, ko'rsatilgan elektron pochta orqali bog'lanamiz.",
        resetButton: "Yana Xabar Yuborish",
      },
    },
    footer: {
      tagline: "Dunyodan O'zbekistonga ishonchli o'yin va kontent ko'prigi.",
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
      badge: "Digital Bridge & Game Publishing",
      titleLine1: "World's games.",
      titleLine2: "Uzbekistan's screens.",
      description: "xapp brings top-tier educational, brain, and smart mobile games from around the world to Uzbekistan with full localization, distribution, and local monetization.",
      ctaContact: "Get in Touch",
      ctaExplore: "Explore Our Model",
      originName: "World",
      destinationName: "Uzbekistan",
      turkeyTag: "Global Studios",
      originHub: "Worldwide",
      uzbekistanTag: "Uzbekistan Market",
      uzbekistanHub: "Tashkent Hub",
      transferLabel: "Seamless Content Transfer",
      stats: {
        marketReach: { value: "37M+", label: "Uzbekistan Population & Young Market" },
        localization: { value: "100%", label: "Cultural & Linguistic Adaptation" },
        speed: { value: "3x", label: "Faster Regional Growth" },
      },
    },
    process: {
      badge: "Our Model",
      title: "Game transfer.",
      subtitle: "Connecting the world's top-performing games with millions of users in Uzbekistan across 3 structured steps.",
      steps: [
        {
          step: "01",
          title: "Select",
          description: "We identify and select proven, high-quality, educational and brain-training games worldwide.",
          features: ["Global Market & Metric Analysis", "Pedagogical Quality Filter", "Regional Growth Potential"],
        },
        {
          step: "02",
          title: "Adapt",
          description: "We adapt everything to the Uzbek language, cultural nuances, local payment systems, and user behavior.",
          features: ["Flawless Uzbek Dubbing & Text", "Local Payment Integration", "Cultural Sensitivity Compliance"],
        },
        {
          step: "03",
          title: "Deliver",
          description: "We distribute through optimal marketing channels, telecom partnerships, and optimized App Store/Play Store regional campaigns.",
          features: ["Regional ASO & Ad Campaigns", "Telecom & Distribution Partnerships", "24/7 Local Community Support"],
        },
      ],
      bannerTitle: "Ready to launch your game in Uzbekistan?",
      bannerText: "We take care of the entire lifecycle from localization to payments and regional marketing.",
      bannerCta: "Partner With Us",
    },
    contact: {
      badge: "Contact & Partnership",
      title: "Let's work together.",
      subtitle: "Reach out to expand your games into Uzbekistan or build new regional projects.",
      infoHeading: "Direct Contact",
      addressLabel: "Address",
      addressValue: "Tashkent, Uzbekistan",
      emailLabel: "Email",
      phoneLabel: "Phone",
      workHoursLabel: "Working Hours",
      workHoursValue: "Mon - Fri: 09:00 - 18:00 (GMT+5)",
      form: {
        title: "Submit Your Game / Project",
        subtitle: "Fill out the form below to evaluate your project together.",
        nameLabel: "Your Name",
        namePlaceholder: "e.g. Alex Johnson",
        emailLabel: "Email Address",
        emailPlaceholder: "alex@studio.com",
        companyLabel: "Studio / Company Name",
        companyPlaceholder: "e.g. Pixel Games Studio",
        gameTypeLabel: "Game Genre / Project",
        gameTypeOptions: {
          edutainment: "Edutainment & Brain Game",
          mobileGame: "Mobile Game (Casual/Midcore)",
          kidsApp: "Kids & Family App",
          other: "Other / New Initiative",
        },
        messageLabel: "Project Overview & Game Link",
        messagePlaceholder: "Briefly tell us about your game, store links, download numbers, or goals for Uzbekistan...",
        submitButton: "Send Inquiry",
        submittingButton: "Sending...",
        successMessage: "Your inquiry has been submitted!",
        successSubtext: "We will review your project and get back to your email shortly.",
        resetButton: "Send Another Message",
      },
    },
    footer: {
      tagline: "The seamless game and content bridge from the world to Uzbekistan.",
      rights: "xapp. All rights reserved.",
      bridgeText: "From the World to Uzbekistan",
      locationNote: "Tashkent, Uzbekistan",
    },
  },
};
