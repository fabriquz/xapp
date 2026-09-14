export type Language = 'uz' | 'tr' | 'en';

export interface GameItem {
  id: string;
  title: string;
  category: string;
  categoryKey: 'edutainment' | 'logic' | 'kids' | 'quiz';
  age: string;
  description: string;
  rating: string;
  badge: string;
  metrics: string;
  gradient: string;
  iconName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationContent {
  nav: {
    process: string;
    showcase: string;
    whyUs: string;
    about: string;
    faq: string;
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
    turkeyTag: string;
    uzbekistanTag: string;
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
  };
  showcase: {
    badge: string;
    title: string;
    subtitle: string;
    categories: {
      all: string;
      edutainment: string;
      logic: string;
      kids: string;
      quiz: string;
    };
    games: GameItem[];
    viewDetails: string;
    comingSoon: string;
  };
  whyUs: {
    badge: string;
    title: string;
    subtitle: string;
    features: Array<{
      title: string;
      description: string;
      highlight: string;
    }>;
  };
  about: {
    badge: string;
    headline: string;
    subheadline: string;
    description1: string;
    description2: string;
    stats: Array<{
      value: string;
      label: string;
      detail: string;
    }>;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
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
    navigationTitle: string;
    legalTitle: string;
    privacy: string;
    terms: string;
    cookiePolicy: string;
    locationNote: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  tr: {
    nav: {
      process: "Nasıl Çalışır",
      showcase: "Oyunlar",
      whyUs: "Neden xapp",
      about: "Hakkımızda",
      faq: "SSS",
      contact: "İletişim",
      ctaButton: "Ortak Olun",
    },
    hero: {
      badge: "Dijital Köprü & Oyun Yayıncılığı",
      titleLine1: "Türkiye'nin oyunları.",
      titleLine2: "Özbekistan'ın ekranları.",
      description: "xapp, Türkiye'de geliştirilen eğitici, zeka geliştirici ve akıllı mobil oyunları Özbekistan pazarına taşır; tam lokalizasyon ve dağıtım sağlar.",
      ctaContact: "İletişime Geçin",
      ctaExplore: "Modelimizi İnceleyin",
      turkeyTag: "Türkiye Geliştiricileri",
      uzbekistanTag: "Özbekistan Pazarı",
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
      subtitle: "3 adımda Türkiye'nin en başarılı oyunlarını Özbekistan'ın milyonlarca kullanıcısıyla buluşturuyoruz.",
      steps: [
        {
          step: "01",
          title: "Seçiyoruz",
          description: "Türkiye'de kendini kanıtlamış, yüksek kaliteli, eğitici ve zeka geliştiren oyunları analiz edip seçiyoruz.",
          features: ["Piyasa & Metrik Analizi", "Pedagojik & Kalite Filtresi", "Büyüme Potansiyeli"],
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
    },
    showcase: {
      badge: "Oyun Portföyü & Kategoriler",
      title: "Öne Çıkan Oyun Alanları",
      subtitle: "Hem eğlendiren hem öğreten zengin oyun ekosistemimiz.",
      categories: {
        all: "Tümü",
        edutainment: "Eğitici & Bilgi",
        logic: "Zeka & Bulmaca",
        kids: "Çocuk & Aile",
        quiz: "Yarışma & Sözcük",
      },
      games: [
        {
          id: "bilim-kasifi",
          title: "Bilim Kaşifi",
          category: "Eğitici Macera",
          categoryKey: "edutainment",
          age: "7-14 Yaş",
          description: "Çocuklar için interaktif deneyler, uzay ve doğa keşifleri sunan ödüllü eğitici simülasyon oyunu.",
          rating: "4.9",
          badge: "Çok Sevilen",
          metrics: "500K+ İndirme",
          gradient: "from-[#2BB3A6] to-[#1C2B5E]",
          iconName: "Compass",
        },
        {
          id: "zeka-labirenti",
          title: "Zeka Labirenti",
          category: "Mantık & Strateji",
          categoryKey: "logic",
          age: "Tüm Yaşlar",
          description: "Uzamsal zekayı ve analitik düşünmeyi geliştiren 300'den fazla benzersiz bulmaca aşaması.",
          rating: "4.8",
          badge: "Editörün Seçimi",
          metrics: "1M+ Çözülen Bulmaca",
          gradient: "from-[#3557C8] to-[#14204A]",
          iconName: "BrainCircuit",
        },
        {
          id: "minik-dunya",
          title: "Minik Dünya Masalları",
          category: "Okul Öncesi",
          categoryKey: "kids",
          age: "3-6 Yaş",
          description: "Özbekçe ve Türkçe seslendirmeli, değerler eğitimi içeren interaktif animasyon masal dünyası.",
          rating: "5.0",
          badge: "Pedagojik Onaylı",
          metrics: "100K+ Aktif Aile",
          gradient: "from-[#F59E0B] to-[#D97706]",
          iconName: "Sparkles",
        },
        {
          id: "sozluk-meydani",
          title: "Sözcük Meydanı",
          category: "Kelime & Bilgi",
          categoryKey: "quiz",
          age: "10+",
          description: "Kelimeleri keşfetme, genel kültür ve arkadaşlarınızla gerçek zamanlı kelime düelloları.",
          rating: "4.7",
          badge: "Turnuva Modlu",
          metrics: "250K+ Yarışmacı",
          gradient: "from-[#10B981] to-[#047857]",
          iconName: "Trophy",
        },
      ],
      viewDetails: "İncele",
      comingSoon: "Yakında Yayında",
    },
    whyUs: {
      badge: "Neden xapp?",
      title: "İki Pazar Arasındaki En Güçlü Köprü",
      subtitle: "Türkiye'nin oyun geliştirme gücünü Özbekistan'ın dev potansiyeliyle birleştiriyoruz.",
      features: [
        {
          title: "Çift Pazar & Kültür Hakimiyeti",
          description: "Hem Türkiye oyun ekosisteminin dinamiklerini hem de Özbekistan pazarının tüketici davranışlarını en ince ayrıntısına kadar biliyoruz.",
          highlight: "Taşkent & İstanbul Deneyimi",
        },
        {
          title: "Uçtan Uca Lokalizasyon",
          description: "Sadece metin çevirisi değil; arayüz, yerel mizah, kültürel kodlar, seslendirme ve görsel uyarlamayı kapsayan 360° dönüşüm.",
          highlight: "Doğal & Akıcı Özbekçe",
        },
        {
          title: "Yerel Ödeme & Monetizasyon",
          description: "Özbekistan'daki Payme, Click, Uzum ve operatör faturalandırma sistemlerine entegrasyon ile yüksek dönüşüm oranı.",
          highlight: "Maksimum Gelir Dönüşümü",
        },
        {
          title: "Pazarlama ve Dağıtım Gücü",
          description: "Yerel influencer ağları, okul & eğitim kurumları ve dijital kanallarla hedef kitleye doğrudan erişim.",
          highlight: "Yüksek Organik İndirme",
        },
      ],
    },
    about: {
      badge: "Biz Kimiz",
      headline: "Taşkent merkezli bir dijital içerik şirketiyiz.",
      subheadline: "İki pazarı, iki dili, iki kültürü biliyoruz.",
      description1: "xapp, Türk dünyasının iki kardeş coğrafyası arasında teknoloji ve oyun alanında kalıcı bir sinerji oluşturmak amacıyla kuruldu.",
      description2: "Türkiye'de doğan harika oyun fikirlerini, Özbekistan'ın genç ve teknolojiye aç yeni nesliyle buluşturarak her iki taraftaki geliştiricilere ve kullanıcılara değer katıyoruz.",
      stats: [
        { value: "Taşkent", label: "Merkez Ofis", detail: "Özbekistan operasyon üssümüz" },
        { value: "10M+", label: "Hedef Kitle", detail: "Genç ve dinamik oyuncu havuzu" },
        { value: "7/24", label: "Bölgesel Destek", detail: "Müşteri ve operasyon desteği" },
      ],
    },
    faq: {
      badge: "Merak Edilenler",
      title: "Sıkça Sorulan Sorular",
      subtitle: "xapp ile çalışmaya başlamadan önce bilmek isteyebileceğiniz detaylar.",
      items: [
        {
          question: "Türkiye'deki oyun geliştiriciler xapp ile nasıl çalışabilir?",
          answer: "Oyununuzu sitemizdeki iletişim formu üzerinden bize iletebilirsiniz. Ekibimiz oyununuzun Özbekistan pazarına uygunluğunu değerlendirip 48 saat içinde sizinle iletişime geçer.",
        },
        {
          question: "Lokalizasyon süreci neleri kapsar?",
          answer: "Metin çevirisi, profesyonel Özbekçe seslendirme, yerel kültürel adaptasyon, yerel ödeme sistemleri entegrasyonu (Payme, Click vb.) ve mağaza optimizasyonu (ASO) eksiksiz olarak yapılır.",
        },
        {
          question: "Gelir paylaşımı modeli nasıl işlemektedir?",
          answer: "Geliştirici dostu şeffaf bir gelir paylaşımı modeli (Rev-share) uyguluyoruz. Tüm kazançlar düzenli ve şeffaf raporlarla aylık olarak ödenir.",
        },
        {
          question: "Hangi tür oyunlar önceliklidir?",
          answer: "Eğitici (Edutainment), zeka & mantık oyunları, okul öncesi çocuk uygulamaları, kelime ve aile oyunları Özbekistan pazarında en yüksek talep gören kategorilerdir.",
        },
      ],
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
      tagline: "Türkiye'den Özbekistan'a kesintisiz oyun ve içerik köprüsü.",
      rights: "xapp. Tüm hakları saklıdır.",
      navigationTitle: "Navigasyon",
      legalTitle: "Yasal Bilgiler",
      privacy: "Gizlilik Politikası",
      terms: "Kullanım Şartları",
      cookiePolicy: "Çerez Politikası",
      locationNote: "Taşkent, Özbekistan",
    },
  },

  uz: {
    nav: {
      process: "Qanday Ishlaydi",
      showcase: "O'yinlar",
      whyUs: "Nega xapp",
      about: "Biz Haqimizda",
      faq: "Savol-Javob",
      contact: "Aloqa",
      ctaButton: "Hamkor Bo'ling",
    },
    hero: {
      badge: "Raqamli Ko'prik & O'yin Nashriyoti",
      titleLine1: "Turkiyaning o'yinlari.",
      titleLine2: "O'zbekistonning ekranlari.",
      description: "xapp — Turkiyada ishlab chiqilgan ta'limiy, aqliy va sifatli mobil o'yinlarni O'zbekiston bozoriga olib kiradi; to'liq mahalliylashtirish va tarqatishni ta'minlaydi.",
      ctaContact: "Bog'lanish",
      ctaExplore: "Modelimiz bilan tanishing",
      turkeyTag: "Turkiya Dasturchilari",
      uzbekistanTag: "O'zbekiston Bozori",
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
      subtitle: "3 bosqichda Turkiyaning eng muvaffaqiyatli o'yinlarini O'zbekistonning millionlab foydalanuvchilariga yetkazamiz.",
      steps: [
        {
          step: "01",
          title: "Saralaymiz",
          description: "Turkiyada o'zini oqlagan, yuqori sifatli, ta'limiy va intellektual salohiyatga ega o'yinlarni tahlil qilib tanlaymiz.",
          features: ["Bozor & Metrik Tahlili", "Pedagogik & Sifat Filtri", "O'sish Potensiali"],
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
    },
    showcase: {
      badge: "O'yinlar Portfeli & Yo'nalishlar",
      title: "Asosiy O'yin Yo'nalishlari",
      subtitle: "Ham o'rgatuvchi, ham qiziqarli boy o'yinlar ekotizimi.",
      categories: {
        all: "Barchasi",
        edutainment: "Ta'lim & Bilim",
        logic: "Mantiq & Boshqotirma",
        kids: "Bolalar & Oila",
        quiz: "Viktorina & So'z",
      },
      games: [
        {
          id: "bilim-kasifi",
          title: "Bilim Sayyohi",
          category: "Ta'limiy Sarguzasht",
          categoryKey: "edutainment",
          age: "7-14 Yosh",
          description: "Bolalar uchun interaktiv tajribalar, koinot va tabiat sirlarini o'rgatuvchi sovrindor o'yin.",
          rating: "4.9",
          badge: "Eng Sevimli",
          metrics: "500K+ Yuklanish",
          gradient: "from-[#2BB3A6] to-[#1C2B5E]",
          iconName: "Compass",
        },
        {
          id: "zeka-labirenti",
          title: "Mantiq Labirinti",
          category: "Mantiq & Strategiya",
          categoryKey: "logic",
          age: "Barcha Yoshlar",
          description: "Fazoviy fikrlash va analitik qobiliyatlarni rivojlantiruvchi 300+ noyob boshqotirmalar.",
          rating: "4.8",
          badge: "Muharrir Tanlovi",
          metrics: "1M+ Yechilgan Bosqich",
          gradient: "from-[#3557C8] to-[#14204A]",
          iconName: "BrainCircuit",
        },
        {
          id: "minik-dunya",
          title: "Sehrli Dunyo Ertaklari",
          category: "Maktabgacha Ta'lim",
          categoryKey: "kids",
          age: "3-6 Yosh",
          description: "O'zbek va turk tillarida professional ovoz berilgan, tarbiyaviy interaktiv animatsion ertaklar.",
          rating: "5.0",
          badge: "Pedagoglar Tasdiqlagan",
          metrics: "100K+ Faol Oila",
          gradient: "from-[#F59E0B] to-[#D97706]",
          iconName: "Sparkles",
        },
        {
          id: "sozluk-meydani",
          title: "So'z Maydoni",
          category: "So'z Boyligi & Bilim",
          categoryKey: "quiz",
          age: "10+",
          description: "Yangi so'zlarni kashf etish, umumiy dunyoqarash va do'stlar bilan jonli so'z duellari.",
          rating: "4.7",
          badge: "Turnir Rejimi",
          metrics: "250K+ Ishtirokchi",
          gradient: "from-[#10B981] to-[#047857]",
          iconName: "Trophy",
        },
      ],
      viewDetails: "Batafsil",
      comingSoon: "Tez Kunda",
    },
    whyUs: {
      badge: "Nega xapp?",
      title: "Ikki Bozor O'rtasidagi Eng Ishonchli Ko'prik",
      subtitle: "Turkiyaning o'yin ishlab chiqish salohiyatini O'zbekistonning ulkan imkoniyatlari bilan birlashtiramiz.",
      features: [
        {
          title: "Ikki Bozor & Madaniyatni Chuqur Bilish",
          description: "Biz ham Turkiya o'yin ekotizimini, ham O'zbekiston iste'molchilarining xulq-atvorini nozik jihatlarigacha bilamiz.",
          highlight: "Toshkent & Istanbul Tajribasi",
        },
        {
          title: "To'liq Siklli Mahalliylashtirish",
          description: "Oddiy tarjima emas; interfeys, mahalliy hazil, madaniy kodlar, ovoz berish va vizual adaptatsiyani o'z ichiga olgan 360° o'zgarish.",
          highlight: "Tabiiy & Ravon O'zbek Tili",
        },
        {
          title: "Mahalliy To'lov & Monetizatsiya",
          description: "O'zbekistondagi Payme, Click, Uzum va mobil operator to'lov tizimlariga to'g'ridan-to'g'ri integratsiya.",
          highlight: "Maksimal Daromad Konversiyasi",
        },
        {
          title: "Marketing va Tarqatish Quvvati",
          description: "Mahalliy influenserlar tarmog'i, ta'lim muassasalari va raqamli kanallar orqali maqsadli auditoriyaga to'g'ridan-to'g'ri chiqish.",
          highlight: "Yuqori Organik Yuklanishlar",
        },
      ],
    },
    about: {
      badge: "Biz Kimiz",
      headline: "Toshkent markazli raqamli kontent kompaniyasimiz.",
      subheadline: "Ikki bozorni, ikki tilni, ikki madaniyatni bilamiz.",
      description1: "xapp — ikki qardosh xalq o'rtasida texnologiya va o'yin sanoati yo'nalishida mustahkam va samarali ko'prik yaratish maqsadida tashkil etilgan.",
      description2: "Turkiyada yaratilgan ajoyib o'yin g'oyalarini O'zbekistonning yosh va texnologiyaga intiluvchan yangi avlodiga taqdim etib, har ikki tomon uchun ulkan qiymat yaratamiz.",
      stats: [
        { value: "Toshkent", label: "Bosh Ofis", detail: "O'zbekistondagi operatsion bazamiz" },
        { value: "10M+", label: "Maqsadli Auditoriya", detail: "Yosh va faol o'yinchilar qatlami" },
        { value: "24/7", label: "Mintaqaviy Qo'llab-quvvatlash", detail: "Mijozlar va hamkorlar uchun servis" },
      ],
    },
    faq: {
      badge: "Ko'p Beriladigan Savollar",
      title: "Savol-Javoblar",
      subtitle: "xapp bilan hamkorlikni boshlashdan oldin kerak bo'ladigan asosiy ma'lumotlar.",
      items: [
        {
          question: "Turkiyalik o'yin ishlab chiquvchilar xapp bilan qanday hamkorlik qiladi?",
          answer: "O'yiningiz havolasi va ma'lumotlarini saytimizdagi ariza formasi orqali yuborishingiz mumkin. Mutaxassislarimiz loyihani O'zbekiston bozori uchun tahlil qilib, 48 soat ichida javob berishadi.",
        },
        {
          question: "Mahalliylashtirish jarayoni nimalarni o'z ichiga oladi?",
          answer: "Matnlarni o'zbek tiliga tarjima qilish, professional aktyorlar ovozi, madaniy moslashtirish, mahalliy to'lov tizimlarini ulash (Payme, Click) va ASO optimizatsiyasi to'liq bajariladi.",
        },
        {
          question: "Daromadni taqsimlash (Rev-share) modeli qanday?",
          answer: "Dasturchilar uchun qulay va shaffof daromad taqsimoti modeliga egamiz. Har oy batafsil hisobotlar asosida to'lovlar o'z vaqtida amalga oshiriladi.",
        },
        {
          question: "Qaysi turdagi o'yinlar eng yuqori talabga ega?",
          answer: "Ta'limiy (Edutainment), mantiqiy boshqotirmalar, maktabgacha yoshdagi bolalar ilovalari va so'z o'yinlari O'zbekiston bozorida eng katta qiziqishga ega.",
        },
      ],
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
      tagline: "Turkiyadan O'zbekistonga ishonchli o'yin va kontent ko'prigi.",
      rights: "xapp. Barcha huquqlar himoyalangan.",
      navigationTitle: "Navigatsiya",
      legalTitle: "Huquqiy Ma'lumotlar",
      privacy: "Maxfiylik Siyosati",
      terms: "Foydalanish Qoidalari",
      cookiePolicy: "Cookie Siyosati",
      locationNote: "Toshkent, O'zbekiston",
    },
  },

  en: {
    nav: {
      process: "How It Works",
      showcase: "Games",
      whyUs: "Why xapp",
      about: "About Us",
      faq: "FAQ",
      contact: "Contact",
      ctaButton: "Partner With Us",
    },
    hero: {
      badge: "Digital Bridge & Game Publishing",
      titleLine1: "Turkey's games.",
      titleLine2: "Uzbekistan's screens.",
      description: "xapp brings top-tier educational, brain, and smart mobile games developed in Turkey to Uzbekistan with full localization, distribution, and local monetization.",
      ctaContact: "Get in Touch",
      ctaExplore: "Explore Our Model",
      turkeyTag: "Turkish Developers",
      uzbekistanTag: "Uzbekistan Market",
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
      subtitle: "Connecting Turkey's top-performing games with millions of users in Uzbekistan across 3 structured steps.",
      steps: [
        {
          step: "01",
          title: "Select",
          description: "We identify and select proven, high-quality, educational and brain-training games with high regional growth potential.",
          features: ["Market & Metric Analysis", "Pedagogical Quality Filter", "Growth & Retention Potential"],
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
    },
    showcase: {
      badge: "Game Portfolio & Verticals",
      title: "Featured Game Categories",
      subtitle: "A rich gaming ecosystem that both entertains and educates.",
      categories: {
        all: "All",
        edutainment: "Edutainment & Science",
        logic: "Logic & Puzzles",
        kids: "Kids & Family",
        quiz: "Quiz & Trivia",
      },
      games: [
        {
          id: "bilim-kasifi",
          title: "Science Explorer",
          category: "Educational Adventure",
          categoryKey: "edutainment",
          age: "Age 7-14",
          description: "An award-winning simulation game offering interactive science experiments, nature, and space exploration.",
          rating: "4.9",
          badge: "Top Rated",
          metrics: "500K+ Downloads",
          gradient: "from-[#2BB3A6] to-[#1C2B5E]",
          iconName: "Compass",
        },
        {
          id: "zeka-labirenti",
          title: "Logic Maze Quest",
          category: "Brain & Strategy",
          categoryKey: "logic",
          age: "All Ages",
          description: "Over 300 unique puzzle levels designed to boost spatial reasoning and sharp analytical thinking.",
          rating: "4.8",
          badge: "Editor's Choice",
          metrics: "1M+ Solved Puzzles",
          gradient: "from-[#3557C8] to-[#14204A]",
          iconName: "BrainCircuit",
        },
        {
          id: "minik-dunya",
          title: "Tiny World Tales",
          category: "Preschool Learning",
          categoryKey: "kids",
          age: "Age 3-6",
          description: "Interactive animated fairy tales with full Uzbek and Turkish voiceovers emphasizing moral values.",
          rating: "5.0",
          badge: "Pedagogy Approved",
          metrics: "100K+ Active Families",
          gradient: "from-[#F59E0B] to-[#D97706]",
          iconName: "Sparkles",
        },
        {
          id: "sozluk-meydani",
          title: "Word Arena Duel",
          category: "Vocabulary & Trivia",
          categoryKey: "quiz",
          age: "Age 10+",
          description: "Discover vocabulary, test general knowledge, and compete in real-time word duels with friends.",
          rating: "4.7",
          badge: "Tournament Mode",
          metrics: "250K+ Players",
          gradient: "from-[#10B981] to-[#047857]",
          iconName: "Trophy",
        },
      ],
      viewDetails: "Explore",
      comingSoon: "Coming Soon",
    },
    whyUs: {
      badge: "Why xapp?",
      title: "The Strongest Bridge Between Two Markets",
      subtitle: "Uniting Turkey's game development strength with Uzbekistan's massive digital potential.",
      features: [
        {
          title: "Dual Market & Culture Mastery",
          description: "Deep understanding of both Turkey's gaming industry dynamics and Uzbekistan's consumer habits.",
          highlight: "Tashkent & Istanbul Presence",
        },
        {
          title: "Full-Cycle Localization",
          description: "Beyond simple translation: UI overhaul, cultural humor, native dubbing, and visual adaptation for authentic engagement.",
          highlight: "Native & Fluent Uzbek Experience",
        },
        {
          title: "Local Payments & Monetization",
          description: "Seamless integration with Payme, Click, Uzum, and telecom carrier billing to maximize in-app revenue.",
          highlight: "Optimized Revenue Conversion",
        },
        {
          title: "Marketing & Distribution Reach",
          description: "Targeted influencer campaigns, educational network partnerships, and regional ad placements.",
          highlight: "High Organic User Growth",
        },
      ],
    },
    about: {
      badge: "Who We Are",
      headline: "A Tashkent-based digital content company.",
      subheadline: "We know the two markets, the two languages, the two cultures.",
      description1: "xapp was founded to establish a lasting technological and creative synergy between brother nations in the gaming and edutainment sectors.",
      description2: "We bring outstanding games crafted in Turkey to Uzbekistan's vibrant, tech-savvy younger generation, generating mutual value for developers and players alike.",
      stats: [
        { value: "Tashkent", label: "Headquarters", detail: "Our operational hub in Uzbekistan" },
        { value: "10M+", label: "Target Audience", detail: "Young and digital-first gamer population" },
        { value: "24/7", label: "Regional Support", detail: "Dedicated local support & operations" },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know before collaborating with xapp.",
      items: [
        {
          question: "How can game studios in Turkey collaborate with xapp?",
          answer: "Submit your game details through our online partner form. Our team will review market fit for Uzbekistan and get in touch within 48 hours.",
        },
        {
          question: "What does the localization process include?",
          answer: "Text translation, native Uzbek voice acting, cultural adjustments, local payment integration (Payme, Click), and regional ASO / Store listing optimization.",
        },
        {
          question: "How does the revenue-sharing model work?",
          answer: "We offer transparent, developer-friendly revenue share models with transparent monthly reporting and prompt payouts.",
        },
        {
          question: "Which game genres are prioritized?",
          answer: "Edutainment, logic & brain puzzles, early childhood learning apps, and casual word/trivia games see the highest demand in Uzbekistan.",
        },
      ],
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
      tagline: "The seamless game and content bridge from Turkey to Uzbekistan.",
      rights: "xapp. All rights reserved.",
      navigationTitle: "Navigation",
      legalTitle: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookiePolicy: "Cookie Policy",
      locationNote: "Tashkent, Uzbekistan",
    },
  },
};
