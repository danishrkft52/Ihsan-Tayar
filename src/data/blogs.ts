export type BlogCategory = 'emergency' | 'tyre-care' | 'battery-auto' | 'driving-safety';

export interface BilingualText {
  ms: string;
  en: string;
}

export interface BlogSection {
  heading: BilingualText;
  paragraphs: {
    ms: string[];
    en: string[];
  };
}

export interface BlogPost {
  id: number;
  slug: string;
  category: BlogCategory;
  publishedAt: string;
  readMinutes: number;
  title: BilingualText;
  excerpt: BilingualText;
  takeaways: {
    ms: string[];
    en: string[];
  };
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: 'langkah-keselamatan-tayar-pancit-lebuh-raya',
    category: 'emergency',
    publishedAt: '2026-12-10',
    readMinutes: 5,
    title: {
      ms: '7 Langkah Keselamatan Wajib Jika Tayar Pancit Di Lebuh Raya',
      en: '7 Essential Safety Steps When Your Tyre Punctures On A Highway',
    },
    excerpt: {
      ms: 'Jangan panik atau membrek mengejut. Ketahui prosedur selamat memberhentikan kenderaan di bahu jalan lebuh raya Malaysia sebelum menghubungi bantuan 24 jam.',
      en: 'Never panic or slam the brakes. Learn the safe procedure for pulling onto Malaysian highway shoulders before calling 24-hour mobile tyre support.',
    },
    takeaways: {
      ms: [
        'Pegang stereng dengan kedua-dua belah tangan dan elakkan membrek secara mengejut.',
        'Nyalakan lampu kecemasan (hazard light) dan beransur ke lorong kecemasan kiri.',
        'Keluar dari kenderaan melalui pintu kiri dan berdiri di belakang penghadang besi.',
      ],
      en: [
        'Grip the steering wheel firmly with both hands and avoid sudden hard braking.',
        'Switch on hazard lights early and coast gradually onto the left emergency shoulder.',
        'Exit via the passenger-side door and wait behind the highway guardrail.',
      ],
    },
    sections: [
      {
        heading: {
          ms: '1. Kawal Stereng & Kurangkan Kelajuan Secara Berperingkat',
          en: '1. Stabilise Steering & Decelerate Gradually',
        },
        paragraphs: {
          ms: [
            'Apabila tayar tiba-tiba pancit atau pecah pada kelajuan 90–110 km/j di lebuh raya seperti NKVE atau PLUS, kenderaan akan menarik ke arah sisi tayar yang rosak. Membrek secara mengejut boleh menyebabkan kereta hilang kawalan.',
            'Lepaskan pedal minyak perlahan-lahan, nyalakan lampu isyarat kiri serta lampu kecemasan, dan biarkan rintangan jalan memperlahankan kereta sebelum menekan brek dengan lembut.',
          ],
          en: [
            'When a tyre suddenly loses pressure at 90–110 km/h on expressways like NKVE or PLUS, your vehicle pulls sharply toward the deflated side. Slamming the brakes shifts weight abruptly and risks a spin.',
            'Ease off the accelerator smoothly, engage your left indicator and hazard lights, and allow rolling resistance to slow the car before applying gentle braking.',
          ],
        },
      },
      {
        heading: {
          ms: '2. Pilih Tempat Berhenti Yang Rata & Jauh Dari Selekoh',
          en: '2. Stop On Level Ground Away From Blind Bends',
        },
        paragraphs: {
          ms: [
            'Elakkan berhenti di selekoh tajam atau kawasan gelap tanpa lampu jalan. Letakkan segi tiga kecemasan sekurang-kurangnya 30 hingga 45 meter di belakang kenderaan pada waktu malam.',
            'Kongsi pin lokasi WhatsApp serta nombor kilometer lebuh raya kepada pasukan bergerak Ihsan Tayar di talian 010-258 1615 untuk penghantaran pantas.',
          ],
          en: [
            'Avoid stopping near blind curves or unlit flyover merges. Place a reflective warning triangle 30 to 45 metres behind your vehicle at night.',
            'Share your live WhatsApp pin and highway kilometre marker with Ihsan Tayar dispatch at 010-258 1615 for rapid mobile assistance.',
          ],
        },
      },
    ],
  },
  {
    id: 2,
    slug: 'panduan-tekanan-angin-tayar-psi-kereta-malaysia',
    category: 'tyre-care',
    publishedAt: '2026-12-08',
    readMinutes: 4,
    title: {
      ms: 'Panduan Lengkap Tekanan Angin Tayar (PSI / kPa) Untuk Kereta Malaysia',
      en: 'Complete Tyre Pressure Guide (PSI / kPa) For Malaysian Cars',
    },
    excerpt: {
      ms: 'Tekanan angin yang tepat menjimatkan petrol, memanjangkan jangka hayat bunga tayar, dan mengurangkan risiko tayar pecah di jalan panas.',
      en: 'Proper tyre pressure lowers fuel consumption, prevents uneven shoulder wear, and reduces blowout risk on hot Malaysian asphalt.',
    },
    takeaways: {
      ms: [
        'Rujuk pelekat spesifikasi pada tiang pintu pemandu (bukan angka maksimum di dinding tayar).',
        'Periksa tekanan semasa tayar masih sejuk (sebelum memandu jauh).',
        'Kebanyakan kereta kompak & sedan menggunakan 210–230 kPa (30–33 PSI).',
      ],
      en: [
        'Always follow the door-jamb placard specification, not the maximum PSI stamped on the tyre sidewall.',
        'Measure pressure when tyres are cold, ideally before driving more than 2 km.',
        'Most compact hatchbacks and sedans run between 210–230 kPa (30–33 PSI).',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Cara Membaca Pelekat Pintu Dengan Tepat',
          en: 'How To Read Your Door-Jamb Placard Accurately',
        },
        paragraphs: {
          ms: [
            'Buka pintu pemandu dan perhatikan pelekat putih atau perak di tiang B. Anda akan melihat unit kPa dan PSI bagi beban biasa serta beban penuh bersama penumpang dan bagasi.',
            'Untuk kereta seperti Perodua Myvi, Bezza atau Honda City, julat biasa ialah 210–220 kPa (30–32 PSI). Bagi MPV dan SUV seperti Alza, X70 atau CR-V, naikkan kepada 230–250 kPa apabila membawa muatan penuh.',
          ],
          en: [
            'Open the driver door and inspect the specification sticker on the B-pillar. It lists recommended kPa and PSI values for normal and full-load highway travel.',
            'Popular models like Perodua Myvi, Bezza, or Honda City typically specify 210–220 kPa (30–32 PSI). Larger MPVs and SUVs like Alza, X70, or CR-V require 230–250 kPa when fully loaded.',
          ],
        },
      },
      {
        heading: {
          ms: 'Bahaya Tayar Terlebih Atau Terkurang Angin',
          en: 'Dangers Of Over-Inflation vs Under-Inflation',
        },
        paragraphs: {
          ms: [
            'Tayar kurang angin menyebabkan dinding sisi melentur berlebihan lalu menghasilkan haba melampau yang boleh mencetuskan tayar pecah di lebuh raya. Sebaliknya, tekanan berlebihan menghauskan bahagian tengah bunga tayar dengan cepat.',
          ],
          en: [
            'Under-inflated tyres flex excessively at highway speeds, generating dangerous internal heat that leads to blowouts. Over-inflation shrinks the contact patch, causing rapid centre tread wear and harsher braking.',
          ],
        },
      },
    ],
  },
  {
    id: 3,
    slug: 'cara-baca-kod-dot-tarikh-pembuatan-tayar',
    category: 'tyre-care',
    publishedAt: '2026-12-06',
    readMinutes: 4,
    title: {
      ms: 'Cara Membaca Kod DOT & Tarikh Pembuatan Tayar Kereta Anda',
      en: 'How To Read Tyre DOT Manufacturing Date Codes Before Buying',
    },
    excerpt: {
      ms: 'Elak tertipu membeli tayar stok lama. Fahami 4 digit kod DOT pada dinding sisi tayar untuk mengetahui minggu dan tahun ia dikilangkan.',
      en: 'Avoid buying aged rubber stock. Decode the 4-digit DOT stamp on every tyre sidewall to verify the exact week and year of manufacture.',
    },
    takeaways: {
      ms: [
        'Cari perkataan DOT diikuti 4 digit terakhir dalam bingkai bujur, contohnya 2425.',
        'Dua digit pertama ialah minggu (minggu ke-24) dan dua digit akhir ialah tahun (2025).',
        'Getah tayar mula mengeras selepas 5–6 tahun walaupun bunga masih kelihatan tebal.',
      ],
      en: [
        'Locate the oval 4-digit stamp after "DOT", such as "2425".',
        'First two digits indicate the production week (Week 24); last two indicate the year (2025).',
        'Rubber compound hardens and loses wet grip after 5–6 years regardless of tread depth.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Memahami Format Minggu & Tahun',
          en: 'Decoding Week & Year Format',
        },
        paragraphs: {
          ms: [
            'Jika tertera nombor 3824, bermaksud tayar tersebut dihasilkan pada minggu ke-38 tahun 2024 (sekitar bulan September 2024). Tayar yang disimpan dengan betul masih baik sehingga 2 tahun sebelum dipasang.',
            'Dalam iklim tropika Malaysia yang panas dan lembap, tayar yang berusia melebihi 5 tahun dari tarikh pembuatan wajar diperiksa oleh juruteknik bagi mengesan retakan halus (dry rot).',
          ],
          en: [
            'A stamp reading "3824" means the tyre left the factory during week 38 of 2024 (late September 2024). Properly stored tyres remain fresh for installation up to 24 months post-manufacture.',
            'In Malaysia’s tropical heat and monsoon cycle, tyres older than 5 years from their DOT date should be inspected regularly for hairline sidewall cracking or dry rot.',
          ],
        },
      },
    ],
  },
  {
    id: 4,
    slug: 'tampal-cacing-vs-tampal-cendawan-mana-lebih-selamat',
    category: 'tyre-care',
    publishedAt: '2026-12-04',
    readMinutes: 5,
    title: {
      ms: 'Tampal Cacing vs Tampal Cendawan: Mana Lebih Selamat Untuk Tayar?',
      en: 'String Plug vs Mushroom Patch: Which Tyre Repair Is Safer?',
    },
    excerpt: {
      ms: 'Ketahui perbezaan kaedah tampalan kecemasan tepi jalan dengan tampalan dalaman bengkel, serta bahagian tayar yang tidak boleh ditampal langsung.',
      en: 'Understand the difference between emergency roadside string plugs and internal mushroom patches, plus where punctures can never be repaired.',
    },
    takeaways: {
      ms: [
        'Tampal cacing amat berkesan untuk bantuan kecemasan pantas di tepi jalan tanpa membuka rim.',
        'Tampal cendawan (mushroom patch) menutup lapisan dalam dan lubang luar secara kekal.',
        'Kerosakan pada dinding sisi (sidewall) tidak selamat ditampal dan wajib diganti.',
      ],
      en: [
        'External string plugs provide rapid roadside sealing without dismounting the wheel.',
        'Internal mushroom patches seal both the inner liner and tread channel permanently.',
        'Any puncture on the tyre sidewall or shoulder curve cannot be safely repaired.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Zon Selamat Untuk Tampalan Tayar',
          en: 'The Safe Repair Zone On Your Tread',
        },
        paragraphs: {
          ms: [
            'Hanya bahagian tengah bunga tayar dengan diameter lubang di bawah 6mm sesuai ditampal. Apabila paku menusuk bahagian tepi atau dinding sisi, struktur dawai keluli di dalamnya telah terjejas dan berisiko meletup jika ditampal.',
          ],
          en: [
            'Only punctures within the central tread crown under 6mm in diameter can be repaired safely. Sidewall or shoulder punctures sever critical structural cords and require tyre replacement.',
          ],
        },
      },
    ],
  },
  {
    id: 5,
    slug: 'tanda-bateri-kereta-hampir-kong-dan-cara-jumpstart',
    category: 'battery-auto',
    publishedAt: '2026-12-02',
    readMinutes: 5,
    title: {
      ms: '6 Tanda Bateri Kereta Hampir Kong & Cara Jumpstart Yang Selamat',
      en: '6 Signs Your Car Battery Is Dying & How To Jumpstart Safely',
    },
    excerpt: {
      ms: 'Enjin lambat berputar waktu pagi atau lampu malap? Pelajari petanda awal bateri lemah dan langkah jumpstart tanpa merosakkan ECU kereta moden.',
      en: 'Slow morning cranking or dim interior lights? Learn early warning signs of a weak battery and safe jumpstart steps that protect modern car ECUs.',
    },
    takeaways: {
      ms: [
        'Voltan bateri sihat semasa enjin mati ialah 12.5V–12.8V.',
        'Sentiasa sambung kabel merah (+) dahulu, dan kabel hitam (-) ke logam casis (ground).',
        'Jangan biarkan klip positif dan negatif bersentuhan sepanjang proses.',
      ],
      en: [
        'A healthy resting battery reads 12.5V–12.8V with the engine off.',
        'Always attach the red (+) clamp first, and clamp black (-) to unpainted chassis metal.',
        'Never allow positive and negative clamps to touch at any point.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Petanda Awal Bateri Perlu Ditukar',
          en: 'Early Symptoms Of A Failing Battery',
        },
        paragraphs: {
          ms: [
            'Kereta moden di Malaysia kebiasaannya bertahan antara 18 hingga 24 bulan sebelum sel bateri melemah akibat suhu enjin tinggi dan kesesakan lalu lintas. Jika bunyi pemula (starter) kedengaran lesu atau jam papan pemuka terpadam setiap kali enjin dihidupkan, segera buat ujian voltan.',
          ],
          en: [
            'In Malaysia’s heat and stop-start traffic, standard car batteries typically last 18 to 24 months. Sluggish starter cranking, flickering instrument clusters, or a swollen battery casing mean replacement is due.',
          ],
        },
      },
    ],
  },
  {
    id: 6,
    slug: 'bahaya-aquaplaning-ketika-hujan-lebat-malaysia',
    category: 'driving-safety',
    publishedAt: '2026-11-29',
    readMinutes: 5,
    title: {
      ms: 'Bahaya Aquaplaning Ketika Hujan Lebat & Cara Mengawalnya',
      en: 'Understanding Aquaplaning In Heavy Rain & How To Recover',
    },
    excerpt: {
      ms: 'Lapisan air di atas jalan raya boleh menyebabkan tayar terapung dan hilang cengkaman stereng. Ketahui had laju selamat dan kedalaman bunga minimum.',
      en: 'Standing water lifts tyres off the tarmac, eliminating steering control. Learn safe monsoon speeds and why tread depth prevents hydroplaning.',
    },
    takeaways: {
      ms: [
        'Tayar yang haus di bawah 3mm kehilangan sehingga 60% keupayaan menyalur air hujan.',
        'Jika kereta terasa terapung, angkat kaki dari pedal minyak dan kekalkan stereng lurus.',
        'Elakkan guna cruise control ketika memandu dalam hujan lebat.',
      ],
      en: [
        'Tyres worn below 3mm lose over half their water-channeling capacity.',
        'If tyres hydroplane, lift off the throttle smoothly and hold the steering wheel straight.',
        'Never engage cruise control on flooded or heavily raining expressways.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Mengapa Bunga Tayar Menentukan Keselamatan Hujan',
          en: 'Why Tread Channels Determine Wet-Weather Safety',
        },
        paragraphs: {
          ms: [
            'Alur bunga tayar direka untuk menyingkirkan puluhan liter air sesaat dari bawah tayar. Apabila bunga menipis menghampiri had undang-undang 1.6mm, air tidak sempat ditolak keluar lalu membentuk baji air di bawah tayar.',
          ],
          en: [
            'Circumferential tread grooves evacuate dozens of litres of water every second. Once tread approaches the 1.6mm legal minimum, water builds a wedge beneath the rubber, causing total traction loss above 80 km/h.',
          ],
        },
      },
    ],
  },
  {
    id: 7,
    slug: 'cara-periksa-ketebalan-bunga-tayar-syiling',
    category: 'tyre-care',
    publishedAt: '2026-11-26',
    readMinutes: 3,
    title: {
      ms: 'Ujian 10 Saat: Cara Periksa Ketebalan Bunga Tayar Guna Penunjuk TWI',
      en: '10-Second Check: Measuring Tyre Tread Depth Using TWI Bars',
    },
    excerpt: {
      ms: 'Tidak perlu alat mahal untuk mengetahui bila tayar anda wajib ditukar. Gunakan bar penunjuk kehausan (TWI) yang terbina di dalam alur tayar.',
      en: 'You do not need special gauges to tell when tyres are worn out. Check the built-in Tread Wear Indicator (TWI) bars inside every groove.',
    },
    takeaways: {
      ms: [
        'Cari simbol segi tiga kecil atau tulisan TWI di bahu dinding sisi tayar.',
        'Jika permukaan bunga sudah sama paras dengan bonggol kecil dalam alur (1.6mm), tukar segera.',
        'Untuk hujan lebat Malaysia, disyorkan tukar apabila bunga mencecah 2.5mm–3.0mm.',
      ],
      en: [
        'Spot the small triangle or "TWI" mark on the outer shoulder to locate wear bars.',
        'When tread rubber sits flush with the 1.6mm raised bars, replacement is legally overdue.',
        'For Malaysia’s tropical rain, replacing around 2.5mm–3.0mm provides vital braking margin.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Memeriksa Kehausan Tidak Sekata',
          en: 'Spotting Uneven Tread Wear Early',
        },
        paragraphs: {
          ms: [
            'Periksa bahagian dalam, tengah dan luar bunga setiap tayar. Jika hanya bahagian tepi dalam yang botak, kemungkinan besar penjajaran (alignment) roda lari atau komponen penyerap hentak (absorber) sudah lemah.',
          ],
          en: [
            'Inspect inner, centre, and outer edges on all four corners. Rapid inner-edge wear usually points to misaligned camber/toe angles or worn suspension bushings.',
          ],
        },
      },
    ],
  },
  {
    id: 8,
    slug: 'jangan-abaikan-tayar-ganti-spare-tyre-dalam-but',
    category: 'emergency',
    publishedAt: '2026-11-23',
    readMinutes: 4,
    title: {
      ms: 'Jangan Abaikan Tayar Ganti Di Dalam But — Periksa Sebelum Balik Kampung',
      en: 'Do Not Neglect Your Spare Tyre — Essential Pre-Trip Checks',
    },
    excerpt: {
      ms: 'Ramai pemandu hanya sedar tayar ganti kempis apabila sudah tersadai di tepi jalan. Ketahui tekanan angin tepat bagi tayar ganti saiz penuh dan space-saver.',
      en: 'Many motorists discover a flat spare tyre only after suffering a roadside blowout. Learn correct PSI specs for full-size vs space-saver spares.',
    },
    takeaways: {
      ms: [
        'Tayar ganti jenis nipis (space-saver / donut) memerlukan tekanan tinggi sekitar 60 PSI (420 kPa).',
        'Had laju maksimum untuk tayar space-saver ialah 80 km/j.',
        'Pastikan jek, pembuka nat roda dan kunci nat keselamatan (lock nut) ada di dalam but.',
      ],
      en: [
        'Compact space-saver (donut) spares require high pressure—typically 60 PSI (420 kPa).',
        'Never exceed 80 km/h when driving on a temporary compact spare.',
        'Verify your jack, lug wrench, and wheel lock-nut adapter are present before long trips.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Senarai Semak Ruang Tayar Ganti',
          en: 'Spare Well Inspection Checklist',
        },
        paragraphs: {
          ms: [
            'Angkat alas but kereta setiap 2 bulan sekali untuk memeriksa tekanan tayar ganti kerana udara meresap keluar secara semula jadi walaupun tayar tidak digunakan. Pastikan juga ruang tayar ganti kering dan bebas daripada takungan air.',
          ],
          en: [
            'Lift the boot floor every two months to top up your spare tyre, as rubber naturally loses 1–2 PSI per month sitting unused. Keep the spare wheel well dry to prevent jack rust.',
          ],
        },
      },
    ],
  },
  {
    id: 9,
    slug: 'tayar-pancit-di-parkir-bawah-tanah-apa-perlu-buat',
    category: 'emergency',
    publishedAt: '2026-11-20',
    readMinutes: 4,
    title: {
      ms: 'Tayar Pancit Di Parkir Bawah Tanah (Basement)? Ini Tindakan Pantas Anda',
      en: 'Flat Tyre In A Basement Carpark? Here Is What To Do Next',
    },
    excerpt: {
      ms: 'Trak tunda besar tidak boleh memasuki parkir aras B2 atau B3 yang rendah. Ketahui mengapa servis tayar bergerak adalah pilihan terbaik di kondominium dan pusat beli-belah.',
      en: 'Large flatbed tow trucks cannot clear low B2 or B3 carpark ceilings. Learn why a compact mobile tyre unit solves basement flats safely.',
    },
    takeaways: {
      ms: [
        'Elakkan memandu keluar dari parkir bertingkat dengan tayar kempis kerana ia akan merosakkan rim.',
        'Catatkan aras parkir (cth: B2), zon warna, dan nombor tiang berdekatan.',
        'Hubungi pasukan bergerak yang menggunakan kenderaan muat had ketinggian 2.0m.',
      ],
      en: [
        'Avoid driving up steep basement ramps on a flat tyre—this bends alloy rims immediately.',
        'Note your exact floor level, colour zone, and pillar code before calling dispatch.',
        'Request a compact mobile tyre unit capable of clearing 2.0m basement height bars.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Mengapa Menukar Di Lokasi Lebih Murah Dari Menunda',
          en: 'Why On-Site Repair Beats Towing Out Of Basements',
        },
        paragraphs: {
          ms: [
            'Mengeluarkan kereta dari parkir bawah tanah yang sempit dan curam memerlukan kos tunda khas yang tinggi. Pasukan Ihsan Tayar membawa pemampat udara mudah alih, jek hidraulik profil rendah dan peralatan tampal terus ke petak parkir anda.',
          ],
          en: [
            'Extracting a disabled car up narrow spiral ramps requires expensive low-loader towing. Ihsan Tayar brings portable air compressors, low-profile hydraulic jacks, and repair kits straight to your parking bay.',
          ],
        },
      },
    ],
  },
  {
    id: 10,
    slug: 'bila-perlu-buat-alignment-dan-balancing-tayar',
    category: 'tyre-care',
    publishedAt: '2026-11-17',
    readMinutes: 4,
    title: {
      ms: 'Alignment vs Balancing: Perbezaan & Bila Anda Perlu Melakukannya',
      en: 'Wheel Alignment vs Balancing: Differences & Service Intervals',
    },
    excerpt: {
      ms: 'Stereng bergegar pada kelajuan 100 km/j atau kereta senget ke kiri? Fahami beza antara penjajaran roda dan pengimbangan tayar.',
      en: 'Steering wheel shaking at 100 km/h or car drifting left? Learn the exact difference between wheel alignment and tyre balancing.',
    },
    takeaways: {
      ms: [
        'Balancing mengatasi getaran stereng akibat agihan berat tayar dan rim yang tidak sekata.',
        'Alignment melaraskan sudut roda supaya kereta bergerak lurus dan bunga tayar haus sekata.',
        'Lakukan kedua-duanya setiap 10,000 km atau selepas melanggar lubang jalan yang dalam.',
      ],
      en: [
        'Balancing corrects wheel-weight unevenness that causes steering vibration at highway speeds.',
        'Alignment adjusts suspension angles (toe, camber, caster) so the car tracks straight.',
        'Schedule both every 10,000 km or immediately after hitting a severe pothole.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Petanda Jelas Kereta Perlukan Servis Roda',
          en: 'Clear Symptoms Your Wheels Need Attention',
        },
        paragraphs: {
          ms: [
            'Jika stereng bergetar antara kelajuan 80–110 km/j tetapi tenang pada kelajuan perlahan, imbangan timah pada rim mungkin terjatuh dan memerlukan balancing semula. Jika anda terpaksa memegang stereng senget untuk memandu lurus, anda memerlukan alignment.',
          ],
          en: [
            'If steering vibrates specifically between 80 and 110 km/h, a wheel balance weight has likely fallen off. If the car pulls persistently to one side on flat roads, book a four-wheel alignment.',
          ],
        },
      },
    ],
  },
  {
    id: 11,
    slug: 'kesan-langgar-lubang-jalan-pothole-kepada-tayar-dan-rim',
    category: 'tyre-care',
    publishedAt: '2026-11-14',
    readMinutes: 4,
    title: {
      ms: 'Apa Berlaku Selepas Kereta Melanggar Lubang Jalan (Pothole)?',
      en: 'Hidden Damage After Hitting A Pothole: What To Inspect',
    },
    excerpt: {
      ms: 'Lubang jalan selepas hujan di Lembah Klang boleh menyebabkan benjol pada dinding tayar atau rim retak secara senyap.',
      en: 'Monsoon potholes across Klang Valley can cause silent tyre sidewall bulges or hairline alloy rim bends.',
    },
    takeaways: {
      ms: [
        'Periksa dinding sisi tayar untuk mengesan benjolan ("tayar mengandung") selepas hentakan kuat.',
        'Tayar yang membenjol bermakna lapisan tali dalamannya telah putus dan berisiko pecah.',
        'Dengar bunyi berdengung baharu yang mungkin menandakan bearing roda rosak.',
      ],
      en: [
        'Inspect outer and inner sidewalls for rubber bulges right after a heavy impact.',
        'A sidewall bubble indicates torn internal ply cords and poses an imminent blowout risk.',
        'Listen for new humming noises that point to damaged wheel bearings.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Langkah Pemeriksaan Selepas Hentakan Kuat',
          en: 'Post-Impact Inspection Steps',
        },
        paragraphs: {
          ms: [
            'Berhenti di kawasan selamat dan suluh kedua-dua sisi tayar. Jika terdapat kebocoran angin perlahan selepas melanggar lubang, bibir rim aloi mungkin sedikit kemek dan memerlukan pemeriksaan juruteknik.',
          ],
          en: [
            'Pull over safely and inspect both sidewalls with a torchlight. Slow air loss after hitting a pothole often indicates a bent rim lip breaking the bead seal.',
          ],
        },
      },
    ],
  },
  {
    id: 12,
    slug: 'jadual-tukar-silang-tayar-tyre-rotation-yang-betul',
    category: 'tyre-care',
    publishedAt: '2026-11-11',
    readMinutes: 4,
    title: {
      ms: 'Jadual Tukar Silang Tayar (Tyre Rotation) Untuk Jangka Hayat Maksimum',
      en: 'Proper Tyre Rotation Patterns To Double Tread Longevity',
    },
    excerpt: {
      ms: 'Tayar hadapan kereta pacuan hadapan haus dua kali lebih cepat berbanding tayar belakang. Pelajari corak pusingan silang setiap 10,000 km.',
      en: 'Front tyres on FWD Malaysian sedans wear twice as fast as the rear pair. Learn the correct rotation patterns every 10,000 km.',
    },
    takeaways: {
      ms: [
        'Kereta pacuan hadapan (FWD): Alihkan tayar hadapan lurus ke belakang, dan belakang silang ke hadapan.',
        'Tayar bercorak arah (directional) hanya boleh dipindahkan depan ke belakang di sisi sama.',
        'Jangan lupa tetapkan semula tekanan angin selepas menukar kedudukan tayar.',
      ],
      en: [
        'Front-wheel drive: Move front tyres straight back, and cross rear tyres to the front.',
        'Directional tread tyres must stay on the same left/right side (front-to-back only).',
        'Recalibrate front and rear PSI specs whenever tyres change axles.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Mengapa Tayar Baharu Sebaiknya Dipasang Di Belakang',
          en: 'Why Fresh Tyres Belong On The Rear Axle',
        },
        paragraphs: {
          ms: [
            'Apabila hanya menukar sepasang tayar baharu, pasang tayar baharu tersebut pada gandar belakang bagi mengelakkan kereta tergelincir bahagian belakang (oversteer) ketika membrek di jalan basah.',
          ],
          en: [
            'When replacing only two tyres, mount the new pair on the rear axle. Stronger rear grip prevents unexpected fishtailing during emergency wet braking.',
          ],
        },
      },
    ],
  },
  {
    id: 13,
    slug: 'memahami-kod-saiz-tayar-cth-195-55-r15',
    category: 'tyre-care',
    publishedAt: '2026-11-08',
    readMinutes: 4,
    title: {
      ms: 'Maksud Sebenar Kod Saiz Tayar Seperti 195/55 R15 85V',
      en: 'Decoding Tyre Size Markings Like 195/55 R15 85V Explained',
    },
    excerpt: {
      ms: 'Sebelum memesan bantuan tayar atau membeli tayar ganti, ketahui maksud setiap angka dan huruf pada dinding sisi tayar kereta anda.',
      en: 'Before calling mobile tyre assistance or ordering replacements, know what every number and letter on your sidewall means.',
    },
    takeaways: {
      ms: [
        '195 ialah lebar tapak tayar dalam milimeter; 55 ialah nisbah ketinggian dinding sisi (%).',
        'R bermaksud binaan Radial dan 15 ialah diameter rim dalam inci.',
        '85V merujuk kepada indeks beban maksimum dan penarafan had kelajuan selamat.',
      ],
      en: [
        '195 is section width in mm; 55 is sidewall aspect ratio (%) relative to width.',
        'R stands for Radial construction and 15 is rim diameter in inches.',
        '85V represents load index capacity and maximum safe speed rating.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Mengapa Anda Perlu Tahu Saiz Tayar Sebelum Hubungi Dispatch',
          en: 'Why Knowing Your Tyre Size Speeds Up Rescue',
        },
        paragraphs: {
          ms: [
            'Apabila berlaku tayar pecah pada waktu malam, menghantar gambar kod saiz seperti 185/55 R15 atau 215/55 R17 kepada pasukan Ihsan Tayar membolehkan kami menyediakan penyelesaian ganti yang tepat dengan lebih cepat.',
          ],
          en: [
            'During a midnight blowout, sending a clear photo of markings like 185/55 R15 or 215/55 R17 helps Ihsan Tayar verify compatibility before arriving on scene.',
          ],
        },
      },
    ],
  },
  {
    id: 14,
    slug: 'tayar-run-flat-vs-tubeless-biasa-kebaikan-keburukan',
    category: 'tyre-care',
    publishedAt: '2026-11-05',
    readMinutes: 5,
    title: {
      ms: 'Tayar Run-Flat (RFT) vs Tubeless Biasa: Kelebihan & Had Sebenar',
      en: 'Run-Flat Tyres (RFT) vs Standard Tubeless: Pros & Real Limits',
    },
    excerpt: {
      ms: 'Kereta Continental moden sering menggunakan tayar Run-Flat tanpa tayar ganti. Ketahui sejauh mana ia boleh dipandu apabila bocor.',
      en: 'Modern European cars often ship with Run-Flat tyres and no spare wheel. Know exact distance and speed limits when punctured.',
    },
    takeaways: {
      ms: [
        'Tayar Run-Flat mampu bergerak sekitar 80 km pada kelajuan maksimum 80 km/j walaupun tanpa angin.',
        'Kebanyakan pengeluar tidak menggalakkan tampalan pada tayar Run-Flat yang dipandu kempis.',
        'Sentiasa pantau sistem amaran TPMS pada papan pemuka.',
      ],
      en: [
        'Run-Flats allow up to 80 km of travel at a strict maximum speed of 80 km/h at zero PSI.',
        'Most manufacturers prohibit patching an RFT after it has been driven flat.',
        'Never ignore dashboard TPMS low-pressure alerts.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Memandu Dengan Selamat Apabila Amaran TPMS Menyala',
          en: 'Driving Safely When TPMS Triggers',
        },
        paragraphs: {
          ms: [
            'Dinding sisi RFT diperkukuh untuk menampung berat kereta buat sementara waktu, namun haba yang tinggi boleh merosakkan struktur dalamannya jika dipandu terlalu laju atau terlalu jauh.',
          ],
          en: [
            'Reinforced RFT sidewalls temporarily support vehicle weight, but excessive speed or distance generates destructive heat that ruins the carcass permanently.',
          ],
        },
      },
    ],
  },
  {
    id: 15,
    slug: 'punca-injap-angin-tayar-valve-bocor-perlahan',
    category: 'tyre-care',
    publishedAt: '2026-11-02',
    readMinutes: 3,
    title: {
      ms: 'Tayar Kerap Kurang Angin Tanpa Paku? Punca Injap Valve & Bibir Rim',
      en: 'Slow Air Leak With No Nail? Checking Tyre Valves & Rim Beads',
    },
    excerpt: {
      ms: 'Jika angin tayar susut setiap beberapa hari tanpa kesan paku, puncanya mungkin injap getah merekah atau kotoran pada bibir rim aloi.',
      en: 'Losing PSI every few days without a visible puncture? A cracked rubber valve stem or corroded alloy rim bead is often the culprit.',
    },
    takeaways: {
      ms: [
        'Ganti injap getah baharu setiap kali menukar tayar baharu.',
        'Pastikan penutup injap (valve cap) sentiasa dipasang bagi menghalang habuk dan air.',
        'Ujian air sabun mudah mengesan gelembung halus di pangkal injap.',
      ],
      en: [
        'Replace rubber valve stems every time you mount new tyres.',
        'Keep valve dust caps screwed on tightly to protect the internal core.',
        'A quick soapy-water spray reveals slow leaks around the valve base.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Pemeriksaan Injap Ringan Di Lokasi',
          en: 'Quick On-Site Valve Core Service',
        },
        paragraphs: {
          ms: [
            'Kadangkala hanya pin teras di dalam injap (valve core) yang longgar. Ia boleh diketatkan atau diganti dalam beberapa minit oleh pasukan bergerak tanpa membuka tayar.',
          ],
          en: [
            'Often only the internal Schrader valve core has loosened. A mobile technician can tighten or swap the core in minutes without dismounting the wheel.',
          ],
        },
      },
    ],
  },
  {
    id: 16,
    slug: 'cara-tukar-tayar-kereta-sendiri-langkah-demi-langkah',
    category: 'emergency',
    publishedAt: '2026-10-30',
    readMinutes: 6,
    title: {
      ms: 'Panduan Langkah Demi Langkah Tukar Tayar Ganti Dengan Selamat',
      en: 'Step-By-Step Guide To Safely Installing Your Spare Tyre',
    },
    excerpt: {
      ms: 'Ketahui kedudukan titik jek (jack point) yang betul, susunan mengetatkan nat secara bersilang, dan keselamatan sebelum mengangkat kereta.',
      en: 'Learn proper chassis jack points, star-pattern lug nut tightening, and wheel-chocking precautions before lifting your vehicle.',
    },
    takeaways: {
      ms: [
        'Longgarkan nat roda separuh pusingan SEBELUM menaikkan jek kereta.',
        'Letakkan batu atau penghadang tayar pada roda yang bertentangan secara menyerong.',
        'Ketatkan nat mengikut corak bintang supaya rim duduk rata pada hab roda.',
      ],
      en: [
        'Loosen wheel lug nuts half a turn BEFORE jacking the car off the ground.',
        'Chock the diagonally opposite tyre to prevent rolling.',
        'Tighten lug nuts in a criss-cross star sequence so the wheel seats evenly.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Kesilapan Biasa Yang Membahayakan Ketika Menukar Tayar',
          en: 'Common Mistakes That Cause Jack Slips',
        },
        paragraphs: {
          ms: [
            'Jangan sekali-kali meletakkan jek di atas tanah lembut, berumput atau permukaan condong. Pastikan juga tangan atau kaki tidak berada di bawah casis kereta ketika jek sedang menampung beban. Jika ragu atau nat terlalu ketat, serahkan kepada pasukan Ihsan Tayar.',
          ],
          en: [
            'Never place a scissor jack on soft grass, gravel, or steep slopes. Keep limbs out from beneath the chassis while lifted. If lug nuts are seized or traffic is too close, call Ihsan Tayar immediately.',
          ],
        },
      },
    ],
  },
  {
    id: 17,
    slug: 'isi-angin-nitrogen-vs-udara-biasa-berbaloi-atau-tidak',
    category: 'tyre-care',
    publishedAt: '2026-10-27',
    readMinutes: 4,
    title: {
      ms: 'Angin Nitrogen vs Udara Biasa: Perlu Bayar Lebih Atau Tidak?',
      en: 'Nitrogen vs Compressed Air In Tyres: Is It Worth Paying Extra?',
    },
    excerpt: {
      ms: 'Bandingkan kestabilan tekanan antara angin nitrogen tulen dan udara mampat stesen minyak untuk pemanduan harian di Malaysia.',
      en: 'Compare pressure stability between nitrogen fills and standard petrol-station compressed air for daily Malaysian driving.',
    },
    takeaways: {
      ms: [
        'Udara biasa sudah mengandungi sekitar 78% gas nitrogen secara semula jadi.',
        'Nitrogen lebih lambat meresap keluar, namun pemeriksaan PSI bulanan tetap wajib.',
        'Anda selamat menambah udara biasa ke dalam tayar yang diisi nitrogen ketika kecemasan.',
      ],
      en: [
        'Regular ambient air already consists of 78% nitrogen naturally.',
        'Pure nitrogen leaks slightly slower, yet monthly PSI checks remain mandatory.',
        'You can safely top up a nitrogen-filled tyre with regular air anytime.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Apa Yang Lebih Penting Daripada Jenis Gas',
          en: 'What Matters More Than Gas Type',
        },
        paragraphs: {
          ms: [
            'Konsistensi memeriksa tekanan angin setiap dua hingga empat minggu jauh lebih penting daripada memilih nitrogen atau udara biasa. Tekanan yang betul menjimatkan petrol sehingga 3% dan melindungi tayar daripada panas melampau.',
          ],
          en: [
            'Checking your pressure consistently every 2 to 4 weeks matters far more than gas purity. Correct PSI improves fuel economy by up to 3% and prevents heat build-up.',
          ],
        },
      },
    ],
  },
  {
    id: 18,
    slug: 'senarai-barang-kecemasan-wajib-dalam-kereta',
    category: 'driving-safety',
    publishedAt: '2026-10-24',
    readMinutes: 4,
    title: {
      ms: '10 Peralatan Kecemasan Wajib Ada Di Dalam Kereta Pemandu Malaysia',
      en: '10 Must-Have Emergency Items Inside Every Malaysian Car Boot',
    },
    excerpt: {
      ms: 'Daripada lampu suluh LED hingga pam angin mudah alih 12V, pastikan kenderaan anda bersedia menghadapi kecemasan lewat malam.',
      en: 'From high-lumen LED torches to 12V portable inflators, equip your boot properly for unexpected night breakdowns.',
    },
    takeaways: {
      ms: [
        'Pam udara mudah alih 12V dan powerbank jumpstarter menyelamatkan keadaan di tempat sunyi.',
        'Jaket pantul cahaya dan segi tiga keselamatan melindungi anda pada waktu malam.',
        'Simpan nombor talian kecemasan 24 jam seperti Ihsan Tayar (010-258 1615) dalam telefon.',
      ],
      en: [
        'A 12V air inflator and lithium jumpstarter pack solve minor emergencies swiftly.',
        'High-visibility vests and reflective triangles protect you on unlit shoulders.',
        'Save 24/7 roadside numbers like Ihsan Tayar (010-258 1615) in favourites.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Kit Keselamatan Ringkas Yang Jimat Ruang',
          en: 'Compact Kit That Fits Any Hatchback',
        },
        paragraphs: {
          ms: [
            'Sebuah beg kanvas kecil di sudut but sudah memadai untuk menyimpan kabel jumper berkualiti, sarung tangan kerja, lampu suluh magnetik, baju hujan dan air minuman kecemasan.',
          ],
          en: [
            'One compact canvas organiser holds heavy-gauge jumper cables, work gloves, a magnetic torch, poncho, and bottled drinking water without eating into boot space.',
          ],
        },
      },
    ],
  },
  {
    id: 19,
    slug: 'cara-mengenal-pasti-alternator-rosak-vs-bateri-lemah',
    category: 'battery-auto',
    publishedAt: '2026-10-21',
    readMinutes: 5,
    title: {
      ms: 'Alternator Rosak vs Bateri Lemah: Cara Membezakan Kedua-duanya',
      en: 'Failing Alternator vs Weak Battery: How To Tell Them Apart',
    },
    excerpt: {
      ms: 'Kereta mati enjin semula selepas beberapa minit di-jumpstart? Masalah mungkin berpunca daripada alternator yang tidak mengecas.',
      en: 'Engine stalls minutes after a successful jumpstart? The root problem may be a failing alternator not recharging the battery.',
    },
    takeaways: {
      ms: [
        'Semasa enjin hidup, voltan pengecasan alternator yang sihat ialah antara 13.8V–14.4V.',
        'Simbol bateri merah menyala ketika memandu biasanya menandakan kegagalan alternator.',
        'Bau hangit getah atau bunyi berdecit boleh berpunca daripada tali sawat alternator longgar.',
      ],
      en: [
        'With the engine running, a healthy alternator charges at 13.8V–14.4V.',
        'A red battery dashboard light while driving points directly to charging failure.',
        'Burnt rubber smells or squealing belts often indicate a slipping alternator belt.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Ujian Multimeter Di Tepi Jalan',
          en: 'Roadside Multimeter Diagnostics',
        },
        paragraphs: {
          ms: [
            'Pasukan jumpstart Ihsan Tayar membawa penguji voltan digital supaya kami dapat memeriksa kesihatan bateri dan output pengecasan alternator anda serentak sebelum anda meneruskan perjalanan.',
          ],
          en: [
            'Ihsan Tayar technicians carry digital multimeters to verify both resting battery health and live alternator charging voltage before you drive away.',
          ],
        },
      },
    ],
  },
  {
    id: 20,
    slug: 'bateri-efb-agm-vs-bateri-biasa-untuk-kereta-start-stop',
    category: 'battery-auto',
    publishedAt: '2026-10-18',
    readMinutes: 4,
    title: {
      ms: 'Bateri EFB & AGM Untuk Kereta Eco Idle / Start-Stop: Jangan Salah Pilih',
      en: 'EFB & AGM Batteries For Start-Stop Cars: Avoid Wrong Replacements',
    },
    excerpt: {
      ms: 'Kereta moden seperti Myvi D-CVT, Axia atau X50 yang mempunyai sistem enjin berhenti automatik memerlukan bateri EFB yang tahan kitaran caj tinggi.',
      en: 'Modern cars with Eco Idle or Auto Start-Stop require EFB/AGM batteries designed for frequent cranking cycles.',
    },
    takeaways: {
      ms: [
        'Memasang bateri biasa pada kereta Start-Stop boleh menyebabkan bateri rosak dalam 4–6 bulan.',
        'EFB (Enhanced Flooded Battery) direka khas untuk kitaran henti-mula di trafik bandar.',
        'Semak kod bateri asal kereta seperti M42 atau Q85 sebelum membuat tempahan.',
      ],
      en: [
        'Installing a standard battery in a Start-Stop vehicle can cause premature failure in 4–6 months.',
        'EFB (Enhanced Flooded Battery) handles constant urban stop-start cranking cycles.',
        'Match your OEM size code such as M42 or Q85 before ordering replacement.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Penjagaan Sistem Pengurusan Bateri (BMS)',
          en: 'Protecting Vehicle Battery Management Systems',
        },
        paragraphs: {
          ms: [
            'Apabila menukar bateri kereta moden, penggunaan alat sokongan memori (memory saver) membantu mengekalkan tetapan radio, jam dan komputer enjin tanpa gangguan.',
          ],
          en: [
            'Using an OBD memory saver during battery swaps preserves ECU idle adaptations, radio presets, and clock memory cleanly.',
          ],
        },
      },
    ],
  },
  {
    id: 21,
    slug: 'kesan-cuaca-panas-malaysia-kepada-tekanan-dan-getah-tayar',
    category: 'tyre-care',
    publishedAt: '2026-10-15',
    readMinutes: 4,
    title: {
      ms: 'Bagaimana Cuaca Panas Terik Mempengaruhi Tayar Kereta Anda',
      en: 'How Extreme Tropical Heat Affects Tyre Pressure & Rubber',
    },
    excerpt: {
      ms: 'Suhu permukaan jalan tar di Malaysia boleh melebihi 55°C pada waktu tengah hari. Ketahui kesan pengembangan udara dan penuaan getah.',
      en: 'Malaysian asphalt surfaces can exceed 55°C at midday. Learn how thermal expansion and UV exposure affect rubber longevity.',
    },
    takeaways: {
      ms: [
        'Tekanan tayar meningkat sekitar 1–2 PSI bagi setiap kenaikan suhu 10°C.',
        'Jangan buang angin semasa tayar masih panas selepas memandu jauh.',
        'Parkir di tempat teduh membantu mengurangkan rekahan UV pada dinding sisi tayar.',
      ],
      en: [
        'Tyre pressure rises roughly 1–2 PSI for every 10°C increase in air temperature.',
        'Never bleed air out of hot tyres right after a long highway drive.',
        'Shaded parking slows UV oxidation and sidewall cracking.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Mengapa Mengurangkan Angin Ketika Panas Adalah Kesilapan',
          en: 'Why Bleeding Hot Tyres Is Dangerous',
        },
        paragraphs: {
          ms: [
            'Angka PSI panas memang lebih tinggi daripada bacaan sejuk. Jika anda melepaskan angin ketika panas supaya kembali ke 32 PSI, tayar akan menjadi terkurang angin apabila suhu kembali sejuk pada waktu malam.',
          ],
          en: [
            'Hot tyres naturally read 3–4 PSI higher. Bleeding air down while hot leaves your tyres dangerously under-inflated once they cool overnight.',
          ],
        },
      },
    ],
  },
  {
    id: 22,
    slug: 'panduan-memandu-selamat-waktu-malam-di-kuala-lumpur',
    category: 'driving-safety',
    publishedAt: '2026-10-12',
    readMinutes: 4,
    title: {
      ms: 'Tip Pemanduan Malam Yang Selamat Di Lebuh Raya Kuala Lumpur & Selangor',
      en: 'Safe Night Driving Tips For Kuala Lumpur & Selangor Expressways',
    },
    excerpt: {
      ms: 'Jarak penglihatan terhad pada waktu malam meningkatkan risiko melanggar serpihan besi atau lubang jalan. Amalkan tip pemanduan defensif ini.',
      en: 'Reduced night visibility makes road debris and potholes harder to spot. Practice these defensive night-driving habits.',
    },
    takeaways: {
      ms: [
        'Pastikan cermin hadapan dan bilah pengelap (wiper) bersih supaya tidak silau lampu kereta lain.',
        'Kekalkan jarak selamat 3–4 saat di belakang kenderaan berat supaya sempat mengelak serpihan tayar lori.',
        'Simpan nombor bantuan 24 jam sebelum memulakan perjalanan lewat malam.',
      ],
      en: [
        'Keep windscreens and wiper blades clean to minimise oncoming headlight glare.',
        'Maintain a 3–4 second following gap behind heavy lorries to spot tyre debris early.',
        'Keep 24/7 roadside assistance numbers saved before late-night drives.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Mengelak Serpihan Di Lorong Kiri',
          en: 'Watching For Debris On Outer Lanes',
        },
        paragraphs: {
          ms: [
            'Lorong paling kiri sering mempunyai serpihan kayu, skru atau pecahan tayar lori. Berhati-hati di susur masuk tapak pembinaan dan lampu jalan yang malap di sekitar MRR2 atau Federal Highway.',
          ],
          en: [
            'Left-most lanes collect construction nails, wooden blocks, and shredded truck tread. Stay alert near roadworks and dimly lit highway stretches.',
          ],
        },
      },
    ],
  },
  {
    id: 23,
    slug: 'punca-stereng-bergetar-ketika-memandu-atau-membrek',
    category: 'battery-auto',
    publishedAt: '2026-10-09',
    readMinutes: 5,
    title: {
      ms: '5 Punca Utama Stereng Kereta Bergegar Ketika Memandu Atau Membrek',
      en: '5 Main Causes Of Steering Wheel Vibration While Driving Or Braking',
    },
    excerpt: {
      ms: 'Stereng bergegar tidak semestinya berpunca daripada tayar semata-mata. Kenali perbezaan antara masalah balancing, cakera brek bengkok dan lower arm.',
      en: 'Steering wobble is not always just tyre balance. Differentiate between wheel imbalance, warped brake rotors, and worn lower-arm bushings.',
    },
    takeaways: {
      ms: [
        'Bergegar pada kelajuan tetap 90–110 km/j selalunya masalah balancing atau tayar benjol.',
        'Bergegar hanya semasa menekan brek menandakan cakera brek (brake disc) tidak rata.',
        'Bunyi ketukan semasa jalan tidak rata berpunca daripada tie-rod atau lower arm.',
      ],
      en: [
        'Shaking at steady 90–110 km/h usually signals wheel imbalance or an out-of-round tyre.',
        'Pulsation felt specifically under braking points to warped brake discs.',
        'Clunking over bumps suggests worn tie-rod ends or suspension ball joints.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Diagnosa Awal Melalui Rasa Stereng',
          en: 'Diagnosing By Speed & Braking Feel',
        },
        paragraphs: {
          ms: [
            'Perhatikan kelajuan tepat ketika getaran mula terasa. Jika gegaran berlaku walaupun pada kelajuan perlahan 20–40 km/j, periksa permukaan tayar segera kerana besar kemungkinan ada dawai dalaman tayar telah putus.',
          ],
          en: [
            'Note the exact speed when shaking starts. A rhythmic wobble even at 20–40 km/h often points to shifted internal tyre belts requiring immediate inspection.',
          ],
        },
      },
    ],
  },
  {
    id: 24,
    slug: 'memilih-saiz-dan-jenis-tayar-sesuai-kereta-harian',
    category: 'tyre-care',
    publishedAt: '2026-10-06',
    readMinutes: 5,
    title: {
      ms: 'Tayar Touring vs Performance vs All-Terrain: Mana Paling Sesuai?',
      en: 'Touring vs Performance vs All-Terrain Tyres: Choosing Right',
    },
    excerpt: {
      ms: 'Pemilihan corak tayar yang tepat bergantung pada gaya pemanduan anda — keselesaan senyap untuk keluarga atau cengkaman mantap di jalan basah.',
      en: 'Picking the right tyre category depends on your daily commute—quiet cabin comfort for families or crisp wet-cornering precision.',
    },
    takeaways: {
      ms: [
        'Tayar Comfort/Touring menawarkan bunyi kabin senyap dan jangka hayat bunga panjang.',
        'Tayar UHP (Ultra High Performance) memberi kawalan tajam tetapi bunga lebih cepat haus.',
        'Tayar All-Terrain (A/T) sesuai untuk pikap 4x4 yang kerap masuk tapak projek atau jalan kampung.',
      ],
      en: [
        'Comfort/Touring tyres prioritise low cabin road noise and high mileage.',
        'Ultra High Performance (UHP) tyres maximise grip with softer, faster-wearing rubber.',
        'All-Terrain (A/T) tread suits 4x4 pickups traversing mixed tarmac and gravel sites.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Utamakan Penarafan Cengkaman Basah (Wet Grip)',
          en: 'Prioritise Wet Grip Ratings In Malaysia',
        },
        paragraphs: {
          ms: [
            'Oleh sebab Malaysia mengalami hujan lebat hampir sepanjang tahun, utamakan tayar yang mempunyai alur saliran air luas dan penarafan cengkaman basah (Wet Grip) gred A atau B.',
          ],
          en: [
            'Given year-round tropical downpours across Malaysia, choose tyres with wide evacuation channels and Grade A or B wet-grip ratings.',
          ],
        },
      },
    ],
  },
  {
    id: 25,
    slug: 'penjagaan-kereta-yang-jarang-dipandu-atau-parkir-lama',
    category: 'battery-auto',
    publishedAt: '2026-10-03',
    readMinutes: 4,
    title: {
      ms: 'Tip Penjagaan Tayar & Bateri Untuk Kereta Yang Jarang Dipandu',
      en: 'Tyre & Battery Care For Cars Parked For Long Periods',
    },
    excerpt: {
      ms: 'Bekerja dari rumah atau bercuti panjang? Ketahui cara mengelakkan tayar leper (flat spot) dan bateri kong akibat kereta tersadai lama.',
      en: 'Working from home or travelling abroad? Prevent tyre flat-spotting and parasitic battery drain when a vehicle sits idle.',
    },
    takeaways: {
      ms: [
        'Gerakkan kereta ke hadapan atau ke belakang sedikit setiap seminggu bagi elak flat-spotting.',
        'Tambahkan tekanan angin 3–4 PSI lebih tinggi jika bercadang parkir melebihi 3 minggu.',
        'Hidupkan enjin selama 15 minit atau cabut terminal negatif jika ditinggalkan lebih sebulan.',
      ],
      en: [
        'Roll the car slightly forward or back weekly to change the tyre contact patch.',
        'Add 3–4 extra PSI before leaving a vehicle parked longer than three weeks.',
        'Run the engine for 15 minutes weekly or use a smart trickle charger.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Mengelakkan Bateri Mati Secara Senyap',
          en: 'Preventing Silent Parasitic Battery Drain',
        },
        paragraphs: {
          ms: [
            'Sistem penggera, dashcam dalam mod parkir dan penerima kunci pintar tetap menggunakan arus elektrik kecil setiap hari. Tanpa pengecasan, bateri boleh jatuh di bawah paras menghidupkan enjin dalam 2 hingga 3 minggu.',
          ],
          en: [
            'Alarm receivers, parking-mode dashcams, and keyless entry modules draw steady standby current, capable of draining a battery within 2 to 3 idle weeks.',
          ],
        },
      },
    ],
  },
  {
    id: 26,
    slug: 'senarai-semak-tayar-dan-bateri-sebelum-balik-kampung',
    category: 'driving-safety',
    publishedAt: '2026-09-30',
    readMinutes: 5,
    title: {
      ms: 'Senarai Semak 8 Perkara Wajib Sebelum Memandu Jauh Balik Kampung',
      en: '8-Point Pre-Trip Tyre & Battery Checklist Before Balik Kampung',
    },
    excerpt: {
      ms: 'Elak terkandas di lebuh raya musim perayaan bersama keluarga. Lakukan pemeriksaan ringkas ini tiga hari sebelum bertolak.',
      en: 'Avoid festive highway breakdowns with your family. Complete this simple 15-minute check three days before departure.',
    },
    takeaways: {
      ms: [
        'Periksa tekanan angin semua 5 tayar (termasuk tayar ganti) mengikut beban penuh.',
        'Pastikan baki bunga tayar melebihi 3mm dan bebas paku terbenam.',
        'Uji kekuatan bateri, air pengelap cermin, dan kesemua lampu brek.',
      ],
      en: [
        'Adjust PSI on all 5 tyres (including the spare) for full passenger and luggage weight.',
        'Verify at least 3mm tread depth and inspect visually for embedded screws.',
        'Test battery voltage, top up washer fluid, and check all brake bulbs.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Kenapa Periksa 3 Hari Awal Lebih Bijak',
          en: 'Why Checking 3 Days Early Saves Your Holiday',
        },
        paragraphs: {
          ms: [
            'Pemeriksaan tiga hari sebelum bertolak memberi masa secukupnya jika anda perlu menampal bocor halus, menukar bateri lemah atau melakukan balancing sebelum bengkel sesak menjelang cuti umum.',
          ],
          en: [
            'Inspecting three days early gives you breathing room to fix slow leaks or swap a weak battery before workshops become packed on festive eve.',
          ],
        },
      },
    ],
  },
  {
    id: 27,
    slug: 'bahaya-tayar-botak-dan-saman-jpj-pdrm',
    category: 'driving-safety',
    publishedAt: '2026-09-27',
    readMinutes: 3,
    title: {
      ms: 'Risiko Tayar Botak: Jarak Brek Berganda & Penguatkuasaan Jalan Raya',
      en: 'Dangers Of Bald Tyres: Doubled Braking Distance & Road Laws',
    },
    excerpt: {
      ms: 'Memandu dengan tayar botak bukan sahaja melanggar peraturan keselamatan jalan raya malah menggandakan jarak berhenti ketika kecemasan.',
      en: 'Driving on bald tyres violates road safety standards and nearly doubles stopping distance on wet Malaysian streets.',
    },
    takeaways: {
      ms: [
        'Had minimum sah bunga tayar di Malaysia ialah 1.6mm di seluruh lilitan utama.',
        'Pada kelajuan 90 km/j di jalan basah, jarak brek tayar botak boleh bertambah lebih 25 meter.',
        'Tayar botak turut menolak perlindungan tuntutan insurans tertentu jika berpunca daripada kecuaian.',
      ],
      en: [
        'The legal minimum tread depth in Malaysia is 1.6mm across primary grooves.',
        'At 90 km/h on wet tarmac, worn tyres add over 25 metres to emergency stopping distance.',
        'Visibly bald tyres can complicate accident liability assessments.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Keselamatan Penumpang Bernilai Lebih Tinggi',
          en: 'Passenger Safety Always Comes First',
        },
        paragraphs: {
          ms: [
            'Satu set tayar sihat adalah satu-satunya bahagian kereta yang menyentuh jalan raya seluas empat tapak tangan. Jangan bertangguh menggantikan tayar yang telah botak atau merekah.',
          ],
          en: [
            'Four palm-sized patches of rubber are your car’s only contact with the road. Never delay replacing tyres that have reached wear bars or cracked sidewalls.',
          ],
        },
      },
    ],
  },
  {
    id: 28,
    slug: 'tayar-kereta-elektrik-ev-apa-bezanya-dengan-biasa',
    category: 'tyre-care',
    publishedAt: '2026-09-24',
    readMinutes: 4,
    title: {
      ms: 'Penjagaan Tayar Kereta Elektrik (EV): Mengapa Ia Lebih Berat & Senyap',
      en: 'Electric Vehicle (EV) Tyre Care: Handling Instant Torque & Weight',
    },
    excerpt: {
      ms: 'Kenderaan elektrik semakin popular di Lembah Klang. Ketahui keperluan tayar bertanda XL, lapisan buih penyerap bunyi dan tekanan angin tepat.',
      en: 'EVs are surging across Klang Valley. Learn why Extra Load (XL) sidewalls, acoustic foam inserts, and strict PSI checks matter.',
    },
    takeaways: {
      ms: [
        'Pek bateri menjadikan EV 20–30% lebih berat dan memerlukan tayar spesifikasi XL (Extra Load).',
        'Tork segera motor elektrik menghauskan tayar lebih cepat jika tidak dibuat rotation berkala.',
        'Sesetengah tayar EV dilengkapi lapisan buih akustik di bahagian dalam yang memerlukan kaedah tampalan teliti.',
      ],
      en: [
        'Heavy battery packs make EVs 20–30% heavier, demanding XL (Extra Load) rated tyres.',
        'Instant electric torque wears drive tyres faster without 8,000–10,000 km rotations.',
        'Acoustic foam-lined EV tyres require careful internal patch preparation.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Apa Perlu Buat Jika Tayar EV Pancit',
          en: 'What To Do When An EV Suffers A Flat',
        },
        paragraphs: {
          ms: [
            'Kebanyakan EV tidak dibekalkan tayar ganti fizikal. Jangan terus memandu jika tekanan jatuh di bawah 15 PSI; hubungi bantuan bergerak Ihsan Tayar dengan menyatakan model EV anda supaya titik jek bateri dilindungi dengan pad getah khas.',
          ],
          en: [
            'Most EVs ship without a physical spare wheel. Never drive below 15 PSI; notify Ihsan Tayar of your EV model so lifting jacks are positioned safely on chassis puck points away from the battery tray.',
          ],
        },
      },
    ],
  },
  {
    id: 29,
    slug: 'cara-elak-nat-roda-karat-atau-terlalu-ketat-di-tepi-jalan',
    category: 'tyre-care',
    publishedAt: '2026-09-21',
    readMinutes: 4,
    title: {
      ms: 'Nat Roda Terlalu Ketat Atau Rosak Benang? Ini Punca & Pencegahannya',
      en: 'Seized Or Stripped Wheel Lug Nuts: Causes & Prevention',
    },
    excerpt: {
      ms: 'Ramai pemandu gagal menukar tayar sendiri kerana nat roda diketatkan melampau dengan pistol angin (impact gun). Ketahui penggunaan tork yang betul.',
      en: 'Many drivers get stuck roadside because workshops over-tightened lug nuts with air impact guns. Learn proper torque wrench practice.',
    },
    takeaways: {
      ms: [
        'Minta bengkel menggunakan kunci tork (torque wrench) sebagai sentuhan akhir, bukan impact gun semata-mata.',
        'Jangan sapukan gris atau minyak pelincir pada benang nat roda kerana ia mengubah bacaan tork.',
        'Pastikan pembuka nat gantian anda sepadan dengan saiz nat selepas menukar rim sukan (sport rim).',
      ],
      en: [
        'Request final tightening with a calibrated torque wrench rather than an impact wrench alone.',
        'Avoid greasing wheel stud threads, as lubrication skews clamping torque.',
        'Ensure your boot lug wrench actually fits aftermarket sport-rim tuner nuts.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Masalah Rim Sukan & Nat Kunci Khas',
          en: 'Aftermarket Rims & Missing Lock Keys',
        },
        paragraphs: {
          ms: [
            'Satu kesilapan paling kerap kami temui ketika menyelamatkan kereta ialah soket kunci nat rim sukan (lock nut key) hilang atau tertinggal di rumah. Simpan kunci tersebut di dalam kotak sarung tangan atau bersama jek kereta.',
          ],
          en: [
            'One of the most frequent roadside delays occurs when aftermarket wheel lock-nut adapters are left at home. Keep your spline key inside the glovebox or clipped to your lug wrench.',
          ],
        },
      },
    ],
  },
  {
    id: 30,
    slug: 'panduan-menghubungi-bantuan-tayar-24-jam-dengan-tepat',
    category: 'emergency',
    publishedAt: '2026-09-18',
    readMinutes: 4,
    title: {
      ms: 'Cara Menghubungi Bantuan Tayar 24 Jam Supaya Mekanik Tiba Lebih Pantas',
      en: 'How To Request 24-Hour Mobile Tyre Help For The Fastest Arrival',
    },
    excerpt: {
      ms: 'Lima maklumat ringkas yang anda boleh sediakan dalam satu mesej WhatsApp agar pasukan Ihsan Tayar dapat melancarkan bantuan tanpa kelewatan.',
      en: 'Five simple details to include in one WhatsApp message so Ihsan Tayar dispatch reaches your exact car without delay.',
    },
    takeaways: {
      ms: [
        'Hantar pin lokasi WhatsApp terkini (Share Live/Current Location).',
        'Sertakan 1 foto tayar yang bermasalah dan 1 foto persekitaran kereta.',
        'Nyatakan model kereta, arah laluan lebuh raya dan sama ada anda mempunyai tayar ganti.',
      ],
      en: [
        'Drop your exact WhatsApp Current Location pin.',
        'Snap one close-up of the damaged tyre and one wide shot of your surroundings.',
        'State car model, highway direction, and whether you have a usable spare tyre.',
      ],
    },
    sections: [
      {
        heading: {
          ms: 'Templat Mesej Pantas Kepada 010-258 1615',
          en: 'Quick Dispatch Message Checklist For 010-258 1615',
        },
        paragraphs: {
          ms: [
            'Dengan menghantar maklumat tepat sejak minit pertama, penyelaras kami dapat terus memberi sebut harga yang telus, memilih alatan tepat dan menghantar mekanik terdekat terus kepada anda — siang, malam, hujan atau cuti umum.',
          ],
          en: [
            'Sharing these details upfront lets our coordinator confirm transparent pricing immediately, pack the right tools, and dispatch the closest technician straight to your vehicle 24/7.',
          ],
        },
      },
    ],
  },
];
