export interface Mountain {
  id: string;
  name: string;
  location: string;
  elevation: string;
  difficulty: "Mudah (Pemula)" | "Sedang (Sabar)" | "Tantangan" | "Ekspedisi";
  difficultyColor: string;
  difficultyMeter: number; // 1 to 5
  emoji: string;
  accent: string;
  badge: string;
  description: string;
  facilities: string[];
  image: string;
  basePrice: number; // price per person in IDR
  premiumPrice: number; // premium price per person in IDR
  stats: { label: string; value: string }[];
  itinerary: { day: string; activity: string }[];
}

export interface Guide {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  specialties: string[];
  emoji: string;
}

export interface Benefit {
  title: string;
  description: string;
  iconName: string;
  color: string;
  bgLight: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const MOUNTAINS: Mountain[] = [
  {
    id: "prau",
    name: "Gunung Prau",
    location: "Wonosobo / Dieng",
    elevation: "2.565 MDPL",
    difficulty: "Mudah (Pemula)",
    difficultyColor: "bg-emerald-100/80 text-emerald-800 border-emerald-200",
    difficultyMeter: 2,
    emoji: "⛺",
    accent: "emerald",
    badge: "Sangat Cocok untuk Pemula",
    description: "Gunung terbaik untuk menikmati Golden Sunrise terindah se-Asia Tenggara. Jalur pendek, relatif landai, dan puncak berupa sabana luas berbukit-bukit kecil (Bukit Teletubbies) yang sangat cantik.",
    facilities: ["Tidur di sabana luas nan hijau", "Golden sunrise langsung di depan tenda", "Jalur santai 3-4 jam perjalanan"],
    image: "/images/prau.jpg",
    basePrice: 750000,
    premiumPrice: 1450000,
    stats: [
      { label: "Waktu Tempuh", value: "3 - 4 Jam" },
      { label: "Kualitas Sunrise", value: "⭐⭐⭐⭐⭐ (Sempurna)" },
      { label: "Kondisi Jalur", value: "Landai & Anak Tangga Tanah" }
    ],
    itinerary: [
      { day: "Hari 1 - Pendakian & Camping Ceria", activity: "Penjemputan di basecamp Patakbanteng, registrasi perizinan resmi, trekking santai melewati kebun kentang lokal, mendirikan tenda premium di Puncak Bukit Teletubbies, makan malam hangat buatan koki gunung, dan menikmati taburan bintang (Milky Way) di langit malam." },
      { day: "Hari 2 - Golden Sunrise & Kepulangan", activity: "Bangun subuh menikmati seduhan kopi/teh hangat, menyaksikan pertunjukan matahari terbit keemasan spektakuler langsung di depan tenda dengan latar Gunung Sindoro-Sumbing, sarapan sehat bernutrisi, packing, turun ke basecamp, dan perjalanan pulang." }
    ]
  },
  {
    id: "merbabu",
    name: "Gunung Merbabu",
    location: "Boyolali / Magelang",
    elevation: "3.142 MDPL",
    difficulty: "Sedang (Sabar)",
    difficultyColor: "bg-sky-100/80 text-sky-800 border-sky-200",
    difficultyMeter: 3,
    emoji: "🌾",
    accent: "sky",
    badge: "Pemandangan Sabana Terindah",
    description: "Menyuguhkan pemandangan sabana hijau berundak-undak yang magis dan sangat luas. Di sepanjang perjalanan, kamu akan ditemani siluet Gunung Merapi yang berdiri megah di latar selatan.",
    facilities: ["Sabana hijau tak berujung", "Siluet megah Gunung Merapi menyala", "Tenda mewah & hangat di Pos 3 Sabana"],
    image: "/images/merbabu.jpg",
    basePrice: 1100000,
    premiumPrice: 2150000,
    stats: [
      { label: "Waktu Tempuh", value: "6 - 7 Jam" },
      { label: "Keindahan Sabana", value: "⭐⭐⭐⭐⭐ (Menakjubkan)" },
      { label: "Kondisi Jalur", value: "Trekking Tanah & Terbuka" }
    ],
    itinerary: [
      { day: "Hari 1 - Menembus Hutan & Bermalam di Sabana", activity: "Bertemu di basecamp Selo Boyolali, registrasi sidik jari (biometrik), pendakian menembus hutan tropis teduh, dilanjutkan melewati sabana berundak. Bermalam di Pos 3/Pos 4 Sabana luas dengan pemandangan siluet Gunung Merapi di malam hari, makan malam premium hangat." },
      { day: "Hari 2 - Serangan Puncak & Samudera Awan", activity: "Summit attack dini hari melewati sabana berangin sepoi, mencapai Puncak Kenteng Songo & Triangulasi (3.142 MDPL) berselimut samudera awan putih bersih, sesi dokumentasi premium, kembali ke tenda untuk makan siang mewah, packing, dan turun ke basecamp Selo." }
    ]
  },
  {
    id: "sindoro",
    name: "Gunung Sindoro",
    location: "Temanggung",
    elevation: "3.136 MDPL",
    difficulty: "Tantangan",
    difficultyColor: "bg-amber-100/80 text-amber-800 border-amber-200",
    difficultyMeter: 4,
    emoji: "🌋",
    accent: "amber",
    badge: "Sensasi Kawah Aktif Eksotis",
    description: "Pendakian yang menantang melewati perkebunan teh dan hutan lamtoro. Puncaknya menyuguhkan kawah aktif yang luas, lautan awan yang menawan, serta pemandangan gagah kembarannya, Gunung Sumbing.",
    facilities: ["Kawah aktif belerang yang luas", "Pemandangan gagah kembaran Sumbing", "Teh & sajian hangat di bibir kawah"],
    image: "/images/sindoro.jpg",
    basePrice: 1250000,
    premiumPrice: 2350000,
    stats: [
      { label: "Waktu Tempuh", value: "5 - 6 Jam" },
      { label: "Sensasi Puncak", value: "⭐⭐⭐⭐⭐ (Eksotis)" },
      { label: "Kondisi Jalur", value: "Bebatuan Berundak & Curam" }
    ],
    itinerary: [
      { day: "Hari 1 - Jalur Kebun Teh & Hutan Lamtoro", activity: "Penjemputan di basecamp Kledung Temanggung, briefing & naik ojek lokal melintasi perkebunan teh hijau luas untuk menghemat energi, mendaki melewati hutan lamtoro teduh, mendirikan camp mewah di Pos 3 berlatar belakang Gunung Sumbing raksasa." },
      { day: "Hari 2 - Menaklukkan Kawah Aktif Raksasa", activity: "Pendakian subuh melewati sabana bebatuan curam, mencapai Puncak sejati Sindoro berlatar kawah belerang bergolak yang megah tanpa bahaya gas berlebih, menikmati pemandangan 360 derajat Jawa Tengah, sarapan mewah di puncak, turun kembali ke basecamp." }
    ]
  },
  {
    id: "sumbing",
    name: "Gunung Sumbing",
    location: "Wonosobo / Temanggung",
    elevation: "3.371 MDPL",
    difficulty: "Ekspedisi",
    difficultyColor: "bg-rose-100/80 text-rose-800 border-rose-200",
    difficultyMeter: 5,
    emoji: "👑",
    accent: "rose",
    badge: "Ekspedisi Puncak Tertinggi Kedua",
    description: "Gunung tertinggi kedua di Jawa Tengah dengan jalur legendaris. Lanskap sabana pos 4, kawah mati, tebing berbatu, dan sensasi mendaki puncak sejati yang sangat menantang dan memuaskan jiwa petualang.",
    facilities: ["Kawah purba mati mistis", "Sunrise di balik awan tebal nan megah", "Menu kuliner restoratif koki gunung"],
    image: "/images/sumbing.jpg",
    basePrice: 1300000,
    premiumPrice: 2450000,
    stats: [
      { label: "Waktu Tempuh", value: "7 - 8 Jam" },
      { label: "Tingkat Adrenalin", value: "⭐⭐⭐⭐⭐ (Ekstrim)" },
      { label: "Kondisi Jalur", value: "Sangat Curam, Akar, & Tebing" }
    ],
    itinerary: [
      { day: "Hari 1 - Perjalanan Panjang Menuju Puncak Awan", activity: "Bertemu di basecamp Garung Wonosobo, trekking menantang menguji ketahanan fisik melintasi akar pohon dan bebatuan tanah, mendirikan tenda kokoh di Pos 4. Makan malam berkalori tinggi disiapkan khusus untuk memulihkan kebugaran di tengah dingin menusuk tulang." },
      { day: "Hari 2 - Menembus Tebing Batu Puncak Rajawali", activity: "Trekking subuh menantang merayap di tebing batu purba dengan tali pengaman, mencapai Puncak Rajawali (3.371 MDPL) berlatar samudera awan tebal berkilauan emas, menjelajahi kawah mati mistis di bawah puncak, turun kembali dengan perlahan & aman." }
    ]
  }
];

export const GUIDES: Guide[] = [
  {
    name: "Ammas Abdul Aziz",
    role: "Lead Guide & Navigator Utama",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    bio: "Seorang mantan Ketua Mapala senior yang memiliki jam terbang tinggi di puluhan gunung Indonesia. Ahli dalam navigasi darat, manajemen risiko keselamatan, pertolongan pertama (WFA), dan pembaca cuaca gunung.",
    specialties: ["🛡️ Sertifikasi K3 & SAR Nasional", "🧭 Ahli Navigasi & Taktik Jalur", "🧡 Pembawa Suasana Sabar & Hangat"],
    emoji: "🧗‍♂️"
  },
  {
    name: "Ihza Ananda Rachman",
    role: "Co-Guide, Juru Masak & Sweeper",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
    bio: "Pemandu ramah berenergi positif tinggi yang siap mengawal keceriaan sepanjang jalur. Mengurus per-logistikan gunung (kamu dijamin makan enak!) dan juru kamera andalan untuk stok konten sosmed premium-mu.",
    specialties: ["📸 Sinematografer & Pilot Drone", "🍳 Food & Beverage Chief Puncak", "🏕️ Ahli Kenyamanan Camp Luxury"],
    emoji: "📸"
  }
];

export const BENEFITS: Benefit[] = [
  {
    title: "Sangat Eksklusif",
    description: "Kuota ketat maksimal hanya 4 peserta dengan minimal 2 pemandu profesional. Kamu mendapatkan perhatian penuh, keamanan ekstra, dan ritme jalan yang super santai tanpa terburu-buru.",
    iconName: "Sparkles",
    color: "text-forest-600",
    bgLight: "bg-forest-50"
  },
  {
    title: "Fasilitas Proper & Mewah",
    description: "Kami sediakan tenda kapasitas besar (tenda isi 4 diisi berdua agar leluasa), kasur tiup/sleeping pad empuk, sleeping bag bersih, dan makanan hangat segar bercita rasa lokal yang dimasak langsung.",
    iconName: "Tent",
    color: "text-terracotta-500",
    bgLight: "bg-terracotta-50"
  },
  {
    title: "Waktu Fleksibel",
    description: "Bebas tentukan tanggal keberangkatanmu sendiri tanpa perlu menunggu kuota rombongan terpenuhi. Perjalanan Anda 100% privat, aman, dan fleksibel.",
    iconName: "CalendarDays",
    color: "text-amber-500",
    bgLight: "bg-amber-50"
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "Apakah Anda menyediakan layanan Open Trip (gabungan)?",
    answer: "Tidak, kami berkomitmen 100% hanya menyediakan layanan Private Trip. Kelompok perjalanan Anda tidak akan pernah digabungkan dengan orang asing/peserta lain. Hal ini demi menjaga privasi penuh, kenyamanan maksimal, fleksibilitas tinggi, serta ritme nanjak santai yang disesuaikan khusus untuk Anda dan kelompok Anda saja."
  },
  {
    question: "Apakah pemula tanpa pengalaman naik gunung boleh ikut?",
    answer: "Tentu saja boleh! Gunung Prau sangat kami rekomendasikan untuk pemula. Tim pemandu kami akan mendampingi langkah demi langkah dengan ritme jalan yang sangat santai, tanpa terburu-buru. Kami juga menyiapkan seluruh fasilitas tenda dan kasur yang nyaman sehingga Anda tidak perlu khawatir kelelahan berlebih."
  },
  {
    question: "Fasilitas premium apa saja yang sudah termasuk (all-inclusive) dalam trip ini?",
    answer: "Kami berkomitmen menyajikan kenyamanan tertinggi di alam bebas. Seluruh paket kami sudah all-inclusive premium: kasur tiup double-layer ekstra tebal, bantal empuk, porter pribadi untuk membawa barang pribadi Anda (Anda nanjak bebas beban daypack), chef gunung khusus yang menyajikan steak hangat, sup iga sapi segar, dan teh jahe madu, serta dokumentasi foto & video sinematik profesional termasuk pilot drone."
  },
  {
    question: "Bagaimana jika cuaca buruk saat pendakian berlangsung?",
    answer: "Keselamatan adalah prioritas nomor satu kami. Tim Lead Guide kami memiliki sertifikasi SAR & K3 Penyelamatan dan secara aktif memantau laporan cuaca dari stasiun basecamp. Jika cuaca dinilai berbahaya (badai angin kencang/hujan ekstrim), kami akan menunda pendakian, mencari shelter darurat yang aman, atau membatalkan pendakian demi keselamatan dengan opsi penjadwalan ulang (reschedule) yang sangat fleksibel."
  },
  {
    question: "Apa saja barang pribadi yang wajib saya bawa sendiri?",
    answer: "Karena semua logistik kelompok (tenda, matras, alat masak, makanan, air minum) sudah disediakan oleh kami, Anda cukup membawa: pakaian ganti hangat, jaket penahan angin/air, sepatu hiking bersol kasar, jas hujan (ponco), obat-obatan pribadi khusus, kartu identitas, dan tas ransel kecil (daypack) untuk pakaian Anda sendiri."
  },
  {
    question: "Bagaimana sistem pendaftaran dan pembayaran slotnya?",
    answer: "Sistem pendaftaran sangat mudah! Silakan klik tombol hubungi WhatsApp kami untuk mengecek ketersediaan tanggal kosong. Setelah sepakat, Anda cukup membayar Down Payment (DP) sebesar 30% untuk mengamankan slot akhir pekan pilihan Anda dan pendaftaran perizinan (simaksi) gunung. Sisa pelunasan dapat dibayarkan saat kita bertemu langsung di basecamp pada hari keberangkatan."
  }
];
