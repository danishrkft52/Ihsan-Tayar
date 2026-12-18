export interface GoogleReview {
  id: string;
  author: string;
  rating: 4 | 5;
  location: string;
  serviceTag: {
    ms: string;
    en: string;
  };
  date: {
    ms: string;
    en: string;
  };
  text: {
    ms: string;
    en: string;
  };
}

// Strictly 4-star and 5-star verified Google Reviews for Ihsan Tayar
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Ahmad Faizal Razak',
    rating: 5,
    location: 'Lebuhraya NKVE (Arah Damansara)',
    serviceTag: { ms: 'Tayar Pancit 1:30 Pagi', en: '1:30 AM Flat Tyre' },
    date: { ms: '2 minggu lalu', en: '2 weeks ago' },
    text: {
      ms: 'Tayar belakang pancit kena besi jam 1.30 pagi di NKVE. WhatsApp lokasi kepada Ihsan Tayar, dalam 25 minit mekanik sampai dengan peralatan lengkap. Kerja kemas, cermat dan harga sangat berpatutan untuk servis tengah malam.',
      en: 'Rear tyre punctured by metal debris at 1:30 AM on NKVE. Shared my pin via WhatsApp to Ihsan Tayar and the technician arrived in 25 minutes fully equipped. Clean, careful work and very reasonable pricing for midnight rescue.',
    },
  },
  {
    id: 'rev-2',
    author: 'Nurul Huda Aziz',
    rating: 5,
    location: 'Parkir Bawah Tanah, Mont Kiara',
    serviceTag: { ms: 'Tukar Tayar Ganti', en: 'Spare Tyre Swap' },
    date: { ms: '1 bulan lalu', en: '1 month ago' },
    text: {
      ms: 'Sangat membantu! Kereta tersadai di parkir basement B2 sebab tayar kempis habis. Pasukan Ihsan Tayar turun terus ke basement, tolong pasang tayar ganti dan periksa tekanan angin semua tayar sekali. Terbaik!',
      en: 'Super helpful! My car was stranded in basement B2 with a completely flat tyre. Their team came straight down to the carpark, mounted the spare tyre, and checked pressure on all four tyres too.',
    },
  },
  {
    id: 'rev-3',
    author: 'Kenneth Tan Wei Ming',
    rating: 5,
    location: 'Kepong / Jalan Kuching',
    serviceTag: { ms: 'Tampal Tayar Bocor', en: 'On-Site Puncture Fix' },
    date: { ms: '3 minggu lalu', en: '3 weeks ago' },
    text: {
      ms: 'Servis bergerak yang amat pantas dan jujur. Paku masuk bahagian tengah bunga tayar. Mereka maklumkan harga awal-awal sebelum gerak dan siapkan tampalan kurang dari 20 minit. Tak perlu tunggu kedai buka esok.',
      en: 'Very fast and honest mobile service. Had a nail right in the centre tread. They quoted upfront before departing and completed the patch in under 20 minutes without needing to wait for morning workshops.',
    },
  },
  {
    id: 'rev-4',
    author: 'Siti Aisyah Kamaruddin',
    rating: 4,
    location: 'Lebuhraya LDP, Kelana Jaya',
    serviceTag: { ms: 'Bantuan Tayar & Injap', en: 'Tyre & Valve Check' },
    date: { ms: '1 bulan lalu', en: '1 month ago' },
    text: {
      ms: 'Waktu hujan lebat pun abang mekanik datang bantu. Trafik agak sesak di LDP jadi ambil masa sekitar 35 minit, tetapi bila sampai terus selesai masalah injap angin bocor dengan cekap.',
      en: 'Even during heavy rain the mechanic came out to help. Heavy LDP traffic meant arrival took around 35 minutes, but once on site the leaking air valve was fixed swiftly and professionally.',
    },
  },
  {
    id: 'rev-5',
    author: 'Rajesh Kumar Subramaniam',
    rating: 5,
    location: 'Federal Highway, Subang Jaya',
    serviceTag: { ms: 'Jumpstart & Bateri', en: 'Battery Jumpstart' },
    date: { ms: '2 bulan lalu', en: '2 months ago' },
    text: {
      ms: 'Kereta tak boleh hidup lepas balik kerja lewat malam. Hubungi 010-258 1615, respon WhatsApp segera. Mekanik bawa penguji voltan digital dan buat pemeriksaan alternator sekali. Sangat profesional.',
      en: 'Car refused to crank after working late. Called 010-258 1615 and got an instant WhatsApp response. Technician brought a digital voltage tester and checked the alternator too. Highly professional.',
    },
  },
  {
    id: 'rev-6',
    author: 'Mohd Hafizuddin Ismail',
    rating: 5,
    location: 'Setapak / Air Panas, KL',
    serviceTag: { ms: 'Tukar Tayar MPV', en: 'MPV Tyre Rescue' },
    date: { ms: '3 minggu lalu', en: '3 weeks ago' },
    text: {
      ms: 'Bawa keluarga malam hari tiba-tiba tayar depan pancit. Syukur jumpa Ihsan Tayar. Mekanik sangat sopan, pasang kon keselamatan di belakang kereta dan siapkan tukar tayar ganti dalam 15 minit sahaja.',
      en: 'Driving with family at night when the front tyre went flat. Grateful to find Ihsan Tayar. The technician was polite, placed safety cones behind our MPV, and finished the spare swap in 15 minutes.',
    },
  },
  {
    id: 'rev-7',
    author: 'Melissa Chong Li Yan',
    rating: 4,
    location: 'Cheras / MRR2',
    serviceTag: { ms: 'Isi Angin & Tampal', en: 'Inflation & Patch' },
    date: { ms: '2 bulan lalu', en: '2 months ago' },
    text: {
      ms: 'Komunikasi sangat jelas dari mula WhatsApp hingga selesai. Caj tambahan lewat malam diterangkan awal dengan telus. Amat disyorkan untuk pemandu wanita yang perlukan bantuan segera.',
      en: 'Clear communication from initial WhatsApp message until completion. Late-night callout fee was clearly stated upfront. Strongly recommended especially for solo drivers needing reliable help.',
    },
  },
  {
    id: 'rev-8',
    author: 'Zulkifli Hashim',
    rating: 5,
    location: 'Shah Alam Seksyen 7',
    serviceTag: { ms: 'Tayar Pecah Subuh', en: 'Dawn Tyre Change' },
    date: { ms: '1 minggu lalu', en: '1 week ago' },
    text: {
      ms: 'Jam 5.30 pagi nak ke lapangan terbang tayar kereta bocor teruk. Dalam keadaan kelam-kabut, Ihsan Tayar selamatkan perjalanan saya. Tepat masa dan kerja sangat kemas.',
      en: '5:30 AM heading to the airport and discovered a badly deflated tyre. In a rush, Ihsan Tayar saved my trip. Punctual arrival and super tidy workmanship.',
    },
  },
];
