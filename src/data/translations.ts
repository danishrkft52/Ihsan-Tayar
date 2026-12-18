export type Language = 'ms' | 'en';

export const CONTACT = {
  primaryPhoneDisplay: '010-258 1615',
  primaryPhoneTel: '+60102581615',
  whatsappBase: 'https://wa.me/60102581615',
  secondaryPhones: ['017-307 5473', '011-6214 9282'],
  googleReviewUrl:
    'https://www.google.com/search?client=safari&rls=en&q=ihsan+tayar&ie=UTF-8&oe=UTF-8&sei=F8kka4WxIIWZseMPg6KB6Ao&dlnr=1#',
};

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  summary: string;
  eta: string;
  highlight?: boolean;
}

export interface StepItem {
  num: string;
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TranslationContent {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    coverage: string;
    reviews: string;
    blog: string;
    faq: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    mascotCaption: string;
    stats: {
      value: string;
      label: string;
    }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
    dispatchCta: string;
  };
  dispatchPlanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    issueLabel: string;
    areaLabel: string;
    carLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitWhatsapp: string;
    callInstead: string;
    estimatePrefix: string;
    estimateSuffix: string;
    issues: { id: string; label: string }[];
    areas: string[];
    vehicles: string[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  coverage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    highwaysTitle: string;
    highways: string[];
    zonesTitle: string;
    zones: string[];
    basesLabel: string;
    basesValue: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ratingSummary: string;
    ratingCount: string;
    filterAll: string;
    filter5: string;
    filter4: string;
    verifyGoogle: string;
    verifiedTag: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    categories: {
      emergency: string;
      'tyre-care': string;
      'battery-auto': string;
      'driving-safety': string;
    };
    readMore: string;
    backToList: string;
    minRead: string;
    showingCount: string;
    showAll: string;
    showLess: string;
    noResults: string;
    resetSearch: string;
    takeawaysTitle: string;
    needHelpTitle: string;
    needHelpBody: string;
    needHelpBtn: string;
    relatedTitle: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    company: string;
    hoursLabel: string;
    hoursValue: string;
    hotlineLabel: string;
    secondaryLabel: string;
    quickLinksTitle: string;
    legal: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  ms: {
    seo: {
      title: 'Ihsan Tayar – Servis Tayar Pancit 24 Jam KL & Selangor',
      description:
        'Bantuan kecemasan tayar pancit, tukar tayar ganti, isi angin dan jumpstart bateri 24 jam terus ke lokasi anda di Kuala Lumpur & Selangor.',
    },
    nav: {
      services: 'Perkhidmatan',
      coverage: 'Liputan',
      reviews: 'Ulasan',
      blog: 'Blog',
      faq: 'Soalan Lazim',
      cta: 'Hubungi 24 Jam',
    },
    hero: {
      eyebrow: 'Bantuan Kecemasan Jalan Raya 24 Jam · Kuala Lumpur & Selangor',
      title: 'Servis Tayar Pancit & Bateri Terus Ke Lokasi Anda',
      subtitle:
        'Masalah tayar tengah malam atau selepas waktu bengkel tutup? Pasukan bergerak Ihsan Tayar sedia membantu anda di lebuh raya, kawasan perumahan, atau parkir bawah tanah — hanya satu panggilan atau WhatsApp.',
      primaryCta: 'WhatsApp Lokasi Sekarang',
      secondaryCta: 'Hubungi 010-258 1615',
      mascotCaption: 'Kapten Tayar sedia membantu 24/7',
      stats: [
        { value: '24/7', label: 'Operasi Setiap Hari' },
        { value: '20–35 min', label: 'Anggaran Tiba' },
        { value: '4.9 ★', label: 'Penilaian Google (418+)' },
        { value: 'KL & Selangor', label: 'Liputan Bergerak' },
      ],
    },
    services: {
      eyebrow: 'Skop Bantuan Kecemasan',
      title: 'Penyelesaian Pantas Tanpa Perlu Memandu Tayar Kempis',
      subtitle:
        'Kami membawa peralatan lengkap terus ke lokasi kereta anda supaya anda dan keluarga kekal selamat.',
      dispatchCta: 'Tempah Bantuan Ini',
      items: [
        {
          id: 'flat-tyre',
          num: '01',
          title: 'Bantuan Tayar Pancit & Tampal',
          summary:
            'Pembaikan dan tampalan tayar bocor akibat paku, skru atau objek tajam terus di lokasi dengan kaedah tampal cacing atau cendawan selamat.',
          eta: 'Purata siap 20 minit',
          highlight: true,
        },
        {
          id: 'spare-tyre',
          num: '02',
          title: 'Tukar Tayar Ganti (Spare Tyre)',
          summary:
            'Pemasangan tayar ganti kereta anda menggunakan jek hidraulik selamat dan pengetat tork tepat, termasuk pemeriksaan angin tayar ganti.',
          eta: 'Purata siap 15 minit',
        },
        {
          id: 'inflation',
          num: '03',
          title: 'Isi Angin & Periksa Tekanan PSI',
          summary:
            'Pengisian udara bertekanan tepat mengikut spesifikasi pengeluar kereta apabila tayar kekurangan angin atau selepas ditampal.',
          eta: 'Anggaran 10 minit',
        },
        {
          id: 'inspection',
          num: '04',
          title: 'Pemeriksaan Masalah Tayar Ringan',
          summary:
            'Pemeriksaan injap angin longgar (valve), kebocoran bibir rim, bengkok rim ringan atau rekahan dinding sisi tayar.',
          eta: 'Diagnosa di lokasi',
        },
        {
          id: 'battery',
          num: '05',
          title: 'Tukar & Jumpstart Bateri Kereta',
          summary:
            'Bantuan menghidupkan bateri lemah (jumpstart selamat tanpa merosakkan ECU) atau penukaran bateri baharu terus di parkir atau tepi jalan.',
          eta: 'Tiba 25–35 minit',
          highlight: true,
        },
        {
          id: 'consultation',
          num: '06',
          title: 'Nasihat Kecemasan & Panduan Telefon',
          summary:
            'Konsultasi percuma melalui panggilan atau WhatsApp jika anda ragu sama ada tayar masih selamat dipandu ke bengkel berdekatan.',
          eta: 'Respons serta-merta',
        },
      ],
    },
    dispatchPlanner: {
      eyebrow: 'Penghantaran Terus WhatsApp',
      title: 'Hantar Maklumat Lokasi Untuk Bantuan Segera',
      subtitle:
        'Pilih jenis masalah dan kawasan anda untuk menjana mesej kecemasan lengkap terus ke talian dispatch Ihsan Tayar.',
      issueLabel: 'Jenis Masalah',
      areaLabel: 'Kawasan / Lebuh Raya',
      carLabel: 'Jenis Kenderaan',
      notesLabel: 'Nota Tambahan (Pilihan)',
      notesPlaceholder: 'Contoh: Parkir aras B2, atau berhampiran Tol Kota Damansara',
      submitWhatsapp: 'Hantar ke WhatsApp Dispatch',
      callInstead: 'Atau Terus Hubungi 010-258 1615',
      estimatePrefix: 'Anggaran masa tiba pasukan bergerak:',
      estimateSuffix: 'minit (bergantung kepada trafik)',
      issues: [
        { id: 'puncture', label: 'Tayar Pancit / Bocor Paku' },
        { id: 'spare', label: 'Tukar Tayar Ganti (Spare)' },
        { id: 'burst', label: 'Tayar Pecah / Koyak Tepi' },
        { id: 'air', label: 'Isi Angin / Injap Bocor' },
        { id: 'battery', label: 'Bateri Kong / Jumpstart' },
      ],
      areas: [
        'Kepong / Jinjang / Segambut',
        'Kuala Lumpur Pusat / Setapak / Air Panas',
        'Damansara / Mont Kiara / Hartamas',
        'Petaling Jaya / LDP / SS2',
        'Subang Jaya / USJ / Sunway',
        'Shah Alam / NKVE / Federal Highway',
        'Cheras / Ampang / MRR2',
        'Puchong / Seri Kembangan / MEX',
      ],
      vehicles: ['Sedan / Hatchback (Myvi, Vios, City)', 'MPV / SUV (Alza, X50, CR-V)', '4x4 / Pikap (Hilux, Triton)', 'Kenderaan Komersial Ringan'],
    },
    howItWorks: {
      eyebrow: 'Proses Kerja Ringkas',
      title: 'Tiga Langkah Mudah Kembali Memandu Dengan Selamat',
      subtitle:
        'Dirangka khas supaya pemandu yang panik di tepi jalan dapat bantuan tepat tanpa kerenah rumit.',
      steps: [
        {
          num: '01',
          title: 'Kongsi Lokasi & Gambar Tayar',
          description:
            'Nyalakan lampu kecemasan, pastikan anda di tempat selamat, dan hantar pin lokasi WhatsApp serta gambar tayar ke 010-258 1615.',
        },
        {
          num: '02',
          title: 'Pengesahan Harga & Masa Tiba',
          description:
            'Pasukan kami mengesahkan anggaran caj yang telus serta menghantar unit mekanik bergerak terdekat ke lokasi anda.',
        },
        {
          num: '03',
          title: 'Pembaikan Pantas Di Tempat Anda',
          description:
            'Kerja tampalan, tukar tayar ganti atau jumpstart bateri diselesaikan terus di lokasi dalam tempoh sekitar 15–30 minit.',
        },
      ],
    },
    coverage: {
      eyebrow: 'Rangkaian Liputan Lembah Klang',
      title: 'Tiba Di Lebuh Raya, Kediaman & Parkir Bawah Tanah',
      subtitle:
        'Pasukan bergerak kami ditempatkan secara strategik di sekitar Kuala Lumpur dan Selangor bagi memastikan masa respons terpantas siang dan malam.',
      highwaysTitle: 'Lebuh Raya Utama Diliputi',
      highways: [
        'NKVE (New Klang Valley Expressway)',
        'LDP (Lebuhraya Damansara-Puchong)',
        'Federal Highway (Lebuhraya Persekutuan)',
        'DUKE & SUKE',
        'MRR2 & AKLEH',
        'MEX & Lebuhraya KESAS',
      ],
      zonesTitle: 'Zon Bandar & Perumahan',
      zones: [
        'Kepong, Segambut & Sentul',
        'Setapak & Kampung Baru Air Panas',
        'KLCC, Bukit Bintang & Bangsar',
        'Mont Kiara, Sri Hartamas & TTDI',
        'Petaling Jaya, Damansara & Kelana Jaya',
        'Subang Jaya, Sunway & Shah Alam',
        'Cheras, Pandan Indah & Ampang',
        'Puchong, Cyberjaya & Seri Kembangan',
      ],
      basesLabel: 'Pangkalan Dispatch Utama',
      basesValue: 'Kepong & Kampung Baru Air Panas, Kuala Lumpur',
    },
    reviews: {
      eyebrow: 'Ulasan Pelanggan Disahkan (4★ & 5★ Sahaja)',
      title: 'Dipercayai Pemandu Kuala Lumpur & Selangor',
      subtitle:
        'Hanya memaparkan ulasan bertaraf 4 dan 5 bintang daripada pelanggan sebenar yang pernah dibantu oleh Ihsan Tayar di Google Reviews.',
      ratingSummary: '4.9 / 5.0',
      ratingCount: 'Berdasarkan 418+ ulasan Google',
      filterAll: 'Semua (4★ & 5★)',
      filter5: '5 Bintang Sahaja',
      filter4: '4 Bintang Sahaja',
      verifyGoogle: 'Sahkan di Google Reviews',
      verifiedTag: 'Ulasan Google Disahkan',
    },
    blog: {
      eyebrow: 'Pusat Ilmu & Panduan Automotif',
      title: '30 Panduan Lengkap Penjagaan Tayar, Bateri & Keselamatan Jalan',
      subtitle:
        'Artikel dwibahasa (Bahasa Melayu & Inggeris) disusun oleh pasukan teknikal Ihsan Tayar untuk membantu pemandu Malaysia mencegah kerosakan di jalan raya.',
      searchPlaceholder: 'Cari artikel (cth: tekanan PSI, aquaplaning, kod DOT, bateri)...',
      allCategories: 'Semua Topik (30)',
      categories: {
        emergency: 'Kecemasan Jalan',
        'tyre-care': 'Penjagaan Tayar',
        'battery-auto': 'Bateri & Enjin',
        'driving-safety': 'Keselamatan Memandu',
      },
      readMore: 'Baca Panduan',
      backToList: 'Kembali Ke Senarai Artikel',
      minRead: 'minit bacaan',
      showingCount: 'Memaparkan',
      showAll: 'Papar Semua 30 Artikel',
      showLess: 'Ringkaskan Kepada 6 Artikel',
      noResults: 'Tiada artikel sepadan ditemui. Cuba kata kunci lain.',
      resetSearch: 'Set Semula Carian',
      takeawaysTitle: 'Ringkasan Utama',
      needHelpTitle: 'Perlukan Bantuan Tayar Sekarang?',
      needHelpBody:
        'Pasukan bergerak Ihsan Tayar beroperasi 24 jam di seluruh KL & Selangor. Hantar lokasi anda terus melalui WhatsApp.',
      needHelpBtn: 'WhatsApp 010-258 1615',
      relatedTitle: 'Artikel Berkaitan Lainnya',
    },
    faq: {
      eyebrow: 'Soalan Lazim Pelanggan',
      title: 'Jawapan Pantas Sebelum Anda Menghubungi Kami',
      subtitle:
        'Maklumat jelas mengenai waktu operasi, caj perkhidmatan, kawasan liputan dan keselamatan pembaikan di tepi jalan.',
      items: [
        {
          q: 'Adakah Ihsan Tayar benar-benar beroperasi 24 jam termasuk tengah malam dan cuti umum?',
          a: 'Ya. Kami beroperasi 24 jam sehari, 7 hari seminggu termasuk hujung minggu dan cuti umum — khusus untuk membantu pemandu ketika bengkel biasa telah tutup.',
        },
        {
          q: 'Berapa lama masa diambil untuk mekanik tiba ke lokasi saya?',
          a: 'Anggaran masa tiba adalah sekitar 20 hingga 35 minit di kawasan Kuala Lumpur dan Lembah Klang, bergantung kepada lokasi tepat serta keadaan trafik semasa.',
        },
        {
          q: 'Bolehkah anda membantu jika kereta tersadai di parkir bawah tanah (basement) kondominium atau pusat beli-belah?',
          a: 'Boleh. Kenderaan servis bergerak dan peralatan mudah alih kami muat masuk ke parkir bertingkat dan parkir bawah tanah bangunan di sekitar KL & Selangor.',
        },
        {
          q: 'Bagaimana jika saya tiada tayar ganti (spare tyre) atau tayar pecah teruk di dinding sisi?',
          a: 'Hubungi atau WhatsApp gambar tayar anda ke 010-258 1615 terlebih dahulu. Pasukan kami akan menasihati penyelesaian terbaik termasuk membawa saiz tayar ganti sementara atau bantuan lanjut di lokasi.',
        },
        {
          q: 'Adakah harga dimaklumkan sebelum mekanik bergerak?',
          a: 'Ya. Kami mengamalkan harga telus dan berpatutan. Anggaran caj berdasarkan lokasi dan jenis servis akan dipersetujui bersama sebelum pasukan kami bertolak.',
        },
      ],
    },
    footer: {
      tagline:
        'Bantuan kecemasan tayar pancit dan bateri kereta bergerak 24 jam di sekitar Kuala Lumpur & Selangor.',
      company: 'Ihsan Services Enterprises (Ihsan Tayar)',
      hoursLabel: 'Waktu Operasi',
      hoursValue: '24 Jam Setiap Hari (Isnin – Ahad)',
      hotlineLabel: 'Talian Utama & WhatsApp',
      secondaryLabel: 'Talian Dispatch Tambahan',
      quickLinksTitle: 'Pautan Pantas',
      legal: '© 2026 Ihsan Tayar · Ihsan Services Enterprises. Hak Cipta Terpelihara.',
    },
  },
  en: {
    seo: {
      title: 'Ihsan Tayar – 24-Hour Mobile Flat Tyre Service KL & Selangor',
      description:
        '24/7 emergency mobile flat tyre repair, spare tyre swap, air inflation & car battery jumpstart dispatched directly to your location in KL & Selangor.',
    },
    nav: {
      services: 'Services',
      coverage: 'Coverage',
      reviews: 'Reviews',
      blog: 'Blog',
      faq: 'FAQ',
      cta: 'Call 24 Hours',
    },
    hero: {
      eyebrow: '24-Hour Mobile Roadside Assistance · Kuala Lumpur & Selangor',
      title: '24/7 Flat Tyre & Battery Rescue Direct To Your Car',
      subtitle:
        'Stranded late at night or after regular tyre workshops have closed? Ihsan Tayar dispatches mobile technicians straight to highways, residential streets, or basement carparks — just one call or WhatsApp away.',
      primaryCta: 'WhatsApp Location Now',
      secondaryCta: 'Call 010-258 1615',
      mascotCaption: 'Captain Tyre is on standby 24/7',
      stats: [
        { value: '24/7', label: 'Always Open Daily' },
        { value: '20–35 min', label: 'Estimated Arrival' },
        { value: '4.9 ★', label: 'Google Rating (418+)' },
        { value: 'KL & Selangor', label: 'Mobile Coverage' },
      ],
    },
    services: {
      eyebrow: 'Emergency Roadside Scope',
      title: 'Fast On-Site Solutions Without Driving On A Flat Tyre',
      subtitle:
        'We bring commercial-grade tools straight to where your car is parked so you never risk rim damage or roadside hazards.',
      dispatchCta: 'Request This Service',
      items: [
        {
          id: 'flat-tyre',
          num: '01',
          title: '24/7 Flat Tyre & Puncture Repair',
          summary:
            'On-site puncture repair for nails, screws, or sharp road debris using reliable plug/mushroom sealing methods directly at your location.',
          eta: 'Avg. 20 mins on site',
          highlight: true,
        },
        {
          id: 'spare-tyre',
          num: '02',
          title: 'Spare Tyre Installation',
          summary:
            'Safe lifting with heavy-duty hydraulic jacks, precision wheel lug torqueing, and pressure verification for your spare tyre.',
          eta: 'Avg. 15 mins on site',
        },
        {
          id: 'inflation',
          num: '03',
          title: 'Mobile Tyre Inflation & PSI Check',
          summary:
            'Accurate air pressure inflation calibrated to your vehicle door-jamb specification whenever tyres lose pressure.',
          eta: 'Approx. 10 mins',
        },
        {
          id: 'inspection',
          num: '04',
          title: 'Minor Tyre & Rim Inspection',
          summary:
            'Immediate diagnostics for leaking valves, bead seal issues, minor rim bends, or unsafe sidewall tears.',
          eta: 'On-site check',
        },
        {
          id: 'battery',
          num: '05',
          title: 'Car Battery Jumpstart & Replacement',
          summary:
            'ECU-safe jumpstart service for weak batteries or full mobile battery replacement right in your driveway or roadside.',
          eta: '25–35 mins dispatch',
          highlight: true,
        },
        {
          id: 'consultation',
          num: '06',
          title: 'Instant Emergency Phone Guidance',
          summary:
            'Free immediate advice via call or WhatsApp when you are unsure whether your tyre is safe enough to roll.',
          eta: 'Instant response',
        },
      ],
    },
    dispatchPlanner: {
      eyebrow: 'Instant WhatsApp Dispatch',
      title: 'Send Your Breakdown Details For Immediate Help',
      subtitle:
        'Select your vehicle issue and location zone to generate a pre-filled emergency dispatch message directly to Ihsan Tayar.',
      issueLabel: 'Issue Type',
      areaLabel: 'Area / Highway',
      carLabel: 'Vehicle Type',
      notesLabel: 'Extra Landmark (Optional)',
      notesPlaceholder: 'E.g., Level B2 carpark, or near Kota Damansara Toll',
      submitWhatsapp: 'Send Via WhatsApp Dispatch',
      callInstead: 'Or Call 010-258 1615 Directly',
      estimatePrefix: 'Estimated mobile unit arrival:',
      estimateSuffix: 'mins (traffic dependent)',
      issues: [
        { id: 'puncture', label: 'Flat Tyre / Nail Puncture' },
        { id: 'spare', label: 'Swap To Spare Tyre' },
        { id: 'burst', label: 'Blowout / Sidewall Tear' },
        { id: 'air', label: 'Low Air / Leaking Valve' },
        { id: 'battery', label: 'Dead Battery / Jumpstart' },
      ],
      areas: [
        'Kepong / Jinjang / Segambut',
        'KL City Centre / Setapak / Air Panas',
        'Damansara / Mont Kiara / Hartamas',
        'Petaling Jaya / LDP / SS2',
        'Subang Jaya / USJ / Sunway',
        'Shah Alam / NKVE / Federal Highway',
        'Cheras / Ampang / MRR2',
        'Puchong / Seri Kembangan / MEX',
      ],
      vehicles: [
        'Sedan / Hatchback (Myvi, Vios, City)',
        'MPV / SUV (Alza, X50, CR-V)',
        '4x4 / Pickup (Hilux, Triton)',
        'Light Commercial Vehicle',
      ],
    },
    howItWorks: {
      eyebrow: 'Simple Rescue Workflow',
      title: 'Three Clear Steps Back Onto The Road Safely',
      subtitle:
        'Engineered so stressed drivers stranded at night get transparent pricing and fast help without guesswork.',
      steps: [
        {
          num: '01',
          title: 'Share Location Pin & Tyre Photo',
          description:
            'Turn on hazard lights, stay inside or safely behind guardrails, and send your WhatsApp location pin plus tyre photo to 010-258 1615.',
        },
        {
          num: '02',
          title: 'Confirm Transparent Quote & ETA',
          description:
            'Our coordinator confirms the upfront service fee and dispatches the closest mobile technician to your pinpoint location.',
        },
        {
          num: '03',
          title: 'Rapid On-Site Fix In Minutes',
          description:
            'Puncture sealing, spare tyre mounting, or battery jumpstart is completed right on the spot within 15–30 minutes.',
        },
      ],
    },
    coverage: {
      eyebrow: 'Klang Valley Mobile Network',
      title: 'Highways, Homes & Underground Carparks Covered',
      subtitle:
        'Strategically stationed dispatch teams across Kuala Lumpur and Selangor deliver reliable arrival times day and night.',
      highwaysTitle: 'Major Expressways Covered',
      highways: [
        'NKVE (New Klang Valley Expressway)',
        'LDP (Damansara-Puchong Expressway)',
        'Federal Highway',
        'DUKE & SUKE Highways',
        'MRR2 & AKLEH',
        'MEX & KESAS Expressways',
      ],
      zonesTitle: 'Townships & Urban Zones',
      zones: [
        'Kepong, Segambut & Sentul',
        'Setapak & Kampung Baru Air Panas',
        'KLCC, Bukit Bintang & Bangsar',
        'Mont Kiara, Sri Hartamas & TTDI',
        'Petaling Jaya, Damansara & Kelana Jaya',
        'Subang Jaya, Sunway & Shah Alam',
        'Cheras, Pandan Indah & Ampang',
        'Puchong, Cyberjaya & Seri Kembangan',
      ],
      basesLabel: 'Primary Dispatch Hubs',
      basesValue: 'Kepong & Kampung Baru Air Panas, Kuala Lumpur',
    },
    reviews: {
      eyebrow: 'Verified Customer Reviews (4★ & 5★ Only)',
      title: 'Trusted By Drivers Across Kuala Lumpur & Selangor',
      subtitle:
        'Curated 4-star and 5-star customer reviews from real drivers assisted on highways, homes, and late-night emergencies.',
      ratingSummary: '4.9 / 5.0',
      ratingCount: 'Based on 418+ Google reviews',
      filterAll: 'All (4★ & 5★)',
      filter5: '5 Stars Only',
      filter4: '4 Stars Only',
      verifyGoogle: 'Verify on Google Reviews',
      verifiedTag: 'Verified Google Review',
    },
    blog: {
      eyebrow: 'Automotive Knowledge & Care Hub',
      title: '30 Complete Guides On Tyres, Batteries & Safe Driving',
      subtitle:
        'Bilingual (Malay & English) technical guides written by the Ihsan Tayar team to help Malaysian drivers stay safe and prevent breakdowns.',
      searchPlaceholder: 'Search 30 guides (e.g., PSI pressure, aquaplaning, DOT code, battery)...',
      allCategories: 'All Topics (30)',
      categories: {
        emergency: 'Roadside Emergency',
        'tyre-care': 'Tyre Care',
        'battery-auto': 'Battery & Auto',
        'driving-safety': 'Driving Safety',
      },
      readMore: 'Read Guide',
      backToList: 'Back To All Articles',
      minRead: 'min read',
      showingCount: 'Showing',
      showAll: 'View All 30 Articles',
      showLess: 'Collapse To Top 6',
      noResults: 'No matching articles found. Try another keyword.',
      resetSearch: 'Reset Filter',
      takeawaysTitle: 'Key Takeaways',
      needHelpTitle: 'Need Tyre Assistance Right Now?',
      needHelpBody:
        'Ihsan Tayar mobile units operate 24/7 across KL & Selangor. Share your live location via WhatsApp for rapid dispatch.',
      needHelpBtn: 'WhatsApp 010-258 1615',
      relatedTitle: 'Related Maintenance Guides',
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Clear Answers Before You Call Dispatch',
      subtitle:
        'Everything you need to know about our 24/7 operating hours, pricing transparency, basement carpark access, and safety.',
      items: [
        {
          q: 'Does Ihsan Tayar truly operate 24 hours including midnight and public holidays?',
          a: 'Yes. We operate 24 hours a day, 7 days a week including weekends and public holidays — specifically serving drivers when regular workshops are closed.',
        },
        {
          q: 'How fast does a mobile technician arrive at my location?',
          a: 'Typical arrival is 20 to 35 minutes across Kuala Lumpur and Klang Valley, depending on exact pinpoint distance and highway traffic.',
        },
        {
          q: 'Can you reach cars stuck inside underground or multi-storey carparks?',
          a: 'Yes. Our compact mobile rescue units and portable hydraulic equipment fit standard height limits in condo and mall basement carparks.',
        },
        {
          q: 'What if I do not have a spare tyre or the sidewall is badly torn?',
          a: 'Send a photo of the tyre via WhatsApp to 010-258 1615 first. Our coordinator will advise the safest option immediately before dispatching.',
        },
        {
          q: 'Do you confirm the price before dispatching a technician?',
          a: 'Yes. We provide transparent upfront pricing based on your service type and location before our technician departs.',
        },
      ],
    },
    footer: {
      tagline:
        '24-hour mobile emergency flat tyre & car battery roadside assistance across Kuala Lumpur and Selangor.',
      company: 'Ihsan Services Enterprises (Ihsan Tayar)',
      hoursLabel: 'Operating Hours',
      hoursValue: '24 Hours Daily (Monday – Sunday)',
      hotlineLabel: 'Primary Hotline & WhatsApp',
      secondaryLabel: 'Secondary Dispatch Lines',
      quickLinksTitle: 'Quick Navigation',
      legal: '© 2026 Ihsan Tayar · Ihsan Services Enterprises. All Rights Reserved.',
    },
  },
};
