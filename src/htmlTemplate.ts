export function generateHtmlLandingPage(whatsappNum: string, whatsappMsg: string): string {
  const encMsg = encodeURIComponent(whatsappMsg);
  const waUrl = `https://wa.me/${whatsappNum}?text=${encMsg}`;

  return `<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>badung gunung Private - Jasa Private Trip Naik Gunung Jawa Tengah</title>
    <!-- Favicon / Emoji Icon -->
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⛺</text></svg>">
    
    <!-- Google Fonts: Plus Jakarta Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Tailwind CSS Custom Configuration -->
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                    },
                    colors: {
                        forest: {
                            50: '#f2f7f3',
                            100: '#e2ede5',
                            200: '#c6dbc9',
                            300: '#9ebea3',
                            400: '#719b78',
                            500: '#4e7655',
                            600: '#3b5c41',
                            700: '#304a35',
                            800: '#283c2c',
                            900: '#12331d',
                            950: '#0a1d10',
                        },
                        terracotta: {
                            50: '#fffaf7',
                            100: '#feece3',
                            200: '#fcd5c3',
                            300: '#f9b494',
                            400: '#f48555',
                            500: '#ea580c',
                            655: '#d97706',
                            600: '#ca3e07',
                            700: '#a72f05',
                            800: '#852608',
                            900: '#6b2009',
                        },
                        canvas: {
                            DEFAULT: '#fcfaf5',
                            light: '#fefdfc',
                            dark: '#f4f1e9',
                        }
                    },
                    keyframes: {
                        shimmer: {
                            '100%': { transform: 'translateX(100%)' }
                        }
                    }
                }
            }
        }
    </script>
    
    <style>
        /* Custom scrollbar and smooth scroll */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #fcfaf5;
        }
        ::-webkit-scrollbar-thumb {
            background: #cbd3cb;
            border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #aab6aa;
        }
        
        /* Shimmer loading effect utility */
        .shimmer-btn::after {
            content: '';
            position: absolute;
            top: 0; right: 0; bottom: 0; left: 0;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.25), transparent);
            transform: translateX(-100%);
            animation: shimmer-anim 2.5s infinite;
        }
        @keyframes shimmer-anim {
            100% { transform: translateX(100%); }
        }

        /* Glassmorphism panel styling */
        .glass-panel {
            background: rgba(254, 253, 252, 0.75);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.5);
        }

        .glass-panel-dark {
            background: rgba(18, 51, 29, 0.85);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
    </style>
</head>
<body class="bg-canvas text-zinc-800 antialiased font-sans">

    <!-- 1. NAVBAR SECTION -->
    <nav class="sticky top-0 z-40 bg-canvas/80 backdrop-blur-md border-b border-forest-100/40 shadow-sm transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                
                <!-- Logo -->
                <a href="#" class="flex items-center gap-3 group">
                    <div class="w-12 h-12 bg-forest-900 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-forest-900/10 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                        ⛺
                    </div>
                    <span class="text-xl font-extrabold tracking-tight text-forest-900 group-hover:text-forest-700 transition-colors">
                        badung gunung<span class="text-terracotta-500 font-bold">.private</span>
                    </span>
                </a>

                <!-- Desktop Menu -->
                <div class="hidden md:flex items-center gap-8">
                    <a href="#kenapa" class="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">Mengapa Kami</a>
                    <a href="#destinasi" class="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">Pilihan Puncak</a>
                    <a href="#kalkulator" class="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">Kalkulator Biaya</a>
                    <a href="#pemandu" class="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">Pemandu Kita</a>
                    <a href="#faq" class="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">Tanya Jawab</a>
                    
                    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" 
                       class="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-forest-950 font-extrabold px-6 h-12 rounded-2xl shadow-lg border border-amber-400/35 relative overflow-hidden group">
                        <span class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                        <!-- Icon WA SVG -->
                        <svg class="w-4 h-4 fill-current stroke-none" viewBox="0 0 24 24">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.66.983 3.483 1.502 5.35 1.503 5.489.004 9.954-4.46 9.958-9.954.002-2.661-1.034-5.163-2.919-7.05-1.884-1.889-4.387-2.93-7.051-2.932-5.492 0-9.958 4.464-9.962 9.957-.001 1.933.502 3.82 1.458 5.49L1.879 21.08l4.768-1.926z" />
                        </svg>
                        Hubungi WhatsApp
                    </a>
                </div>

                <!-- Mobile Menu Button -->
                <div class="md:hidden flex items-center gap-2">
                    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" 
                       class="inline-flex items-center gap-1 bg-[#FACC15] hover:bg-[#FDE047] text-forest-950 text-xs font-extrabold px-4 py-2.5 rounded-xl border border-amber-400/20 shadow-md">
                        <span>WhatsApp</span>
                    </a>
                    <button id="mobile-menu-btn" class="p-2.5 rounded-xl bg-forest-50 text-forest-700 hover:bg-forest-100 transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    </button>
                </div>

            </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="mobile-drawer" class="hidden md:hidden bg-canvas border-t border-forest-100/30 px-4 pt-4 pb-6 space-y-2.5 shadow-inner">
            <a href="#kenapa" class="mobile-link block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all">🏔️ Mengapa Harus Private Trip?</a>
            <a href="#destinasi" class="mobile-link block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all">⛺ 4 Pilihan Gunung Indah</a>
            <a href="#kalkulator" class="mobile-link block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all">🧮 Kalkulator Estimasi Harga</a>
            <a href="#pemandu" class="mobile-link block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all">🧗‍♂️ Temukan Pemandu Handal</a>
            <a href="#faq" class="mobile-link block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all">❓ Tanya Jawab FAQ</a>
            
            <div class="pt-2">
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" 
                   class="w-full flex items-center justify-center gap-2 bg-[#FACC15] text-forest-955 font-extrabold py-4 rounded-2xl text-center shadow border border-amber-400/20">
                    <!-- Icon WA SVG -->
                    <svg class="w-4 h-4 fill-current stroke-none" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.66.983 3.483 1.502 5.35 1.503 5.489.004 9.954-4.46 9.958-9.954.002-2.661-1.034-5.163-2.919-7.05-1.884-1.889-4.387-2.93-7.051-2.932-5.492 0-9.958 4.464-9.962 9.957-.001 1.933.502 3.82 1.458 5.49L1.879 21.08l4.768-1.926z" />
                    </svg>
                    Hubungi via WhatsApp
                </a>
            </div>
        </div>
    </nav>

    <!-- 2. HERO SECTION -->
    <header class="relative overflow-hidden py-16 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div class="absolute top-1/4 -left-48 w-[400px] h-[400px] bg-forest-100/50 rounded-full blur-3xl -z-10"></div>
        <div class="absolute bottom-10 -right-48 w-[400px] h-[400px] bg-terracotta-100/40 rounded-full blur-3xl -z-10"></div>
        
        <div class="max-w-7xl mx-auto">
            <div class="grid lg:grid-cols-12 gap-12 items-center">
                
                <!-- Left Column -->
                <div class="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
                    <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
                        <span class="inline-flex items-center gap-1 bg-terracotta-50 text-terracotta-600 font-extrabold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-xl shadow-sm border border-terracotta-100">
                            ⭐ 4.9/5 RATING TERBAIK
                        </span>
                        <span class="inline-flex items-center gap-1 bg-forest-50 text-forest-700 font-extrabold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-xl shadow-sm border border-forest-100">
                            💯 100+ PRIVATE TRIP
                        </span>
                        <span class="inline-flex items-center gap-1 bg-amber-50 text-amber-700 font-extrabold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-xl shadow-sm border border-amber-200">
                            🛡️ LISENSI K3 & SAR
                        </span>
                    </div>

                    <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-forest-900 leading-[1.08] mb-6">
                        Petualangan Privat Mewah di <span class="bg-gradient-to-r from-forest-900 via-forest-600 to-terracotta-500 bg-clip-text text-transparent">Jawa Tengah</span> yang Menakjubkan!
                    </h1>

                    <p class="text-base sm:text-lg md:text-xl font-medium text-forest-800/90 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
                        <strong class="text-terracotta-600 font-bold bg-amber-100 px-2 py-0.5 rounded-lg shadow-sm border border-amber-200/40">100% Khusus Private Trip (1-4 Peserta)</strong> Pendakian super santai dengan tenda lapang mewah, kasur tiup empuk, serta masakan hangat segar di puncak. Naik gunung tanpa capek memikirkan logistik ribet.
                    </p>

                    <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" 
                           class="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-forest-950 font-extrabold text-lg px-8 py-4.5 rounded-2xl shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all">
                            <span class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                            <svg class="w-5 h-5 fill-current stroke-none" viewBox="0 0 24 24">
                                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.66.983 3.483 1.502 5.35 1.503 5.489.004 9.954-4.46 9.958-9.954.002-2.661-1.034-5.163-2.919-7.05-1.884-1.889-4.387-2.93-7.051-2.932-5.492 0-9.958 4.464-9.962 9.957-.001 1.933.502 3.82 1.458 5.49L1.879 21.08l4.768-1.926z" />
                            </svg>
                            Tanya Jadwal Kosong
                        </a>
                        <a href="#destinasi" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest-100 hover:bg-forest-200 text-forest-900 font-extrabold text-lg px-8 py-4.5 rounded-2xl shadow-sm hover:shadow transition-all">Pilih Gunung 🏔</a>
                    </div>

                    <div class="mt-12 flex flex-wrap justify-center lg:justify-start items-center gap-y-3.5 gap-x-6 text-xs font-bold text-forest-800">
                        <div class="flex items-center gap-2 bg-forest-50 px-3.5 py-2 rounded-full border border-forest-100/50">🟢 Keluarga / Kelompok Kecil</div>
                        <div class="flex items-center gap-2 bg-forest-50 px-3.5 py-2 rounded-full border border-forest-100/50">🏕️ Kasur Tiup proper & Tenda Lapang</div>
                        <div class="flex items-center gap-2 bg-forest-50 px-3.5 py-2 rounded-full border border-forest-100/50">🎒 Bawa Badan Saja (Tangan Kosong)</div>
                    </div>
                </div>

                <!-- Right Column -->
                <div class="lg:col-span-5 relative mt-8 lg:mt-0">
                    <div class="absolute inset-0 bg-gradient-to-tr from-forest-900/10 to-transparent rounded-[40px] -rotate-3 scale-105 -z-10"></div>
                    <div class="relative bg-white rounded-[32px] border-4 border-white shadow-2xl p-4 overflow-hidden transform hover:rotate-1 hover:scale-[1.01] transition-all duration-500">
                        <img src="images/gunung-gunung-indonesia.jpg" 
                             alt="Private trip di gunung Jawa Tengah" 
                             class="w-full h-80 sm:h-[450px] object-cover rounded-2xl"
                             referrerpolicy="no-referrer">
                        <div class="absolute bottom-8 left-6 right-6 glass-panel rounded-2xl p-5 shadow-2xl border border-white/60">
                            <div class="flex items-start gap-4">
                                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-forest-900 to-forest-750 text-white flex items-center justify-center text-xl shrink-0 font-bold shadow-md">🏕️</div>
                                <div>
                                    <h4 class="text-sm font-extrabold text-forest-950">Asyik, Hangat & Nyaman</h4>
                                    <p class="text-xs font-semibold text-forest-850 mt-1 leading-relaxed">Tenda isi 4 diisi berdua, matras tebal empuk, bantal tiup, dan sajian kuliner restoratif koki gunung siap menunggumu.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </header>

    <!-- 3. MENGAPA MEMILIH KAMI SECTION -->
    <section id="kenapa" class="py-24 bg-white border-y border-forest-100/40 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-20">
                <span class="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100/60">Kenyamanan & Keistimewaan</span>
                <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">Mengapa Harus Private Trip Bersama Kami?</h2>
                <p class="text-base sm:text-lg text-forest-800/85 font-medium leading-relaxed">Kami mendesain pendakian yang santai dengan pelayanan premium, mengutamakan keselamatan dan pengalaman gembira tanpa pusing memikirkan logistik ribet.</p>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Card 1 -->
                <div class="bg-canvas/50 p-8 rounded-[32px] border border-forest-100/40 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group hover:-translate-y-1.5 relative overflow-hidden">
                    <div class="absolute top-0 left-0 w-2 h-full bg-forest-500 group-hover:w-3 transition-all"></div>
                    <div class="w-16 h-16 bg-white text-zinc-900 rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all">✨</div>
                    <h3 class="text-2xl font-extrabold text-forest-900 mb-4">Sangat Eksklusif</h3>
                    <p class="text-forest-800 leading-relaxed text-sm font-semibold">Kuota ketat maksimal hanya 4 peserta dengan minimal 2 pemandu profesional. Kamu mendapatkan perhatian penuh, keamanan ekstra, dan ritme jalan yang super santai tanpa terburu-buru.</p>
                </div>
                <!-- Card 2 -->
                <div class="bg-canvas/50 p-8 rounded-[32px] border border-forest-100/40 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group hover:-translate-y-1.5 relative overflow-hidden">
                    <div class="absolute top-0 left-0 w-2 h-full bg-terracotta-500 group-hover:w-3 transition-all"></div>
                    <div class="w-16 h-16 bg-white text-zinc-900 rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all">⛺</div>
                    <h3 class="text-2xl font-extrabold text-forest-900 mb-4">Fasilitas Proper & Mewah</h3>
                    <p class="text-forest-800 leading-relaxed text-sm font-semibold">Kami sediakan tenda kapasitas besar (tenda isi 4 diisi berdua agar leluasa), kasur tiup/sleeping pad empuk, sleeping bag bersih, dan makanan hangat segar bercita rasa lokal yang dimasak langsung.</p>
                </div>
                <!-- Card 3 -->
                <div class="bg-canvas/50 p-8 rounded-[32px] border border-forest-100/40 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group hover:-translate-y-1.5 relative overflow-hidden">
                    <div class="absolute top-0 left-0 w-2 h-full bg-amber-500 group-hover:w-3 transition-all"></div>
                    <div class="w-16 h-16 bg-white text-zinc-900 rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all">🗓️</div>
                    <h3 class="text-2xl font-extrabold text-forest-900 mb-4">Waktu Fleksibel</h3>
                    <p class="text-forest-800 leading-relaxed text-sm font-semibold">Bebas tentukan tanggal keberangkatanmu sendiri tanpa perlu menunggu kuota rombongan terpenuhi. Perjalanan Anda 100% privat, aman, dan fleksibel.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. DESTINASI & INTERACTIVE EXPLORER -->
    <section id="destinasi" class="py-24 bg-forest-50/20 border-b border-forest-100/40 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="text-center max-w-3xl mx-auto mb-16">
                <span class="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">Pilihan Puncak Jawa Tengah</span>
                <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">4 Destinasi Gunung Terindah & Eksotis</h2>
                <p class="text-base sm:text-lg text-forest-800/85 font-medium leading-relaxed">Tinggal pilih gunung impianmu! Dari jalur santai ramah pemula hingga petualangan kawah purba spektakuler.</p>
            </div>

            <!-- Destinations Card Grid -->
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12" id="mountain-cards-container">
                <!-- Javascript will render active border based on selection, but initially we place static HTML structure for SSR -->
                <!-- Card Prau -->
                <div onclick="selectMountain('prau')" id="card-prau" class="bg-white rounded-3xl overflow-hidden border border-forest-600 ring-4 ring-forest-500/10 shadow-lg transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 group cursor-pointer">
                    <div>
                        <div class="h-48 overflow-hidden relative">
                            <img src="images/prau.jpg" alt="Prau" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div class="absolute top-4 left-4 bg-forest-900 text-white font-extrabold text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-md">Ramah Pemula</div>
                        </div>
                        <div class="p-6">
                            <div class="flex items-center justify-between text-[11px] text-zinc-500 font-bold mb-2">
                                <span>📍 Wonosobo</span>
                                <span class="bg-forest-50 text-forest-700 font-extrabold px-2.5 py-0.5 rounded-lg border border-forest-100">2.565 MDPL</span>
                            </div>
                            <h3 class="text-2xl font-extrabold text-forest-900 flex items-center gap-2">Gunung Prau ⛺</h3>
                            <p class="text-forest-800 text-xs font-semibold leading-relaxed mt-3">Golden Sunrise terindah se-Asia Tenggara dengan Bukit Teletubbies.</p>
                        </div>
                    </div>
                    <div class="p-6 pt-0">
                        <div class="w-full text-center bg-forest-50 text-forest-800 text-xs font-extrabold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 group-hover:bg-forest-900 group-hover:text-white transition-all">
                            <span>Lihat Rute</span> &rarr;
                        </div>
                    </div>
                </div>

                <!-- Card Merbabu -->
                <div onclick="selectMountain('merbabu')" id="card-merbabu" class="bg-white rounded-3xl overflow-hidden border border-forest-100/60 shadow-sm transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 group cursor-pointer">
                    <div>
                        <div class="h-48 overflow-hidden relative">
                            <img src="images/merbabu.jpg" alt="Merbabu" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div class="absolute top-4 left-4 bg-forest-900 text-white font-extrabold text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-md">Pemandangan Sabana</div>
                        </div>
                        <div class="p-6">
                            <div class="flex items-center justify-between text-[11px] text-zinc-500 font-bold mb-2">
                                <span>📍 Boyolali</span>
                                <span class="bg-forest-50 text-forest-700 font-extrabold px-2.5 py-0.5 rounded-lg border border-forest-100">3.142 MDPL</span>
                            </div>
                            <h3 class="text-2xl font-extrabold text-forest-900 flex items-center gap-2">Gunung Merbabu 🌾</h3>
                            <p class="text-forest-800 text-xs font-semibold leading-relaxed mt-3">Sabana hijau megah dengan pemandangan langsung Gunung Merapi.</p>
                        </div>
                    </div>
                    <div class="p-6 pt-0">
                        <div class="w-full text-center bg-forest-50 text-forest-800 text-xs font-extrabold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 group-hover:bg-forest-900 group-hover:text-white transition-all">
                            <span>Lihat Rute</span> &rarr;
                        </div>
                    </div>
                </div>

                <!-- Card Sindoro -->
                <div onclick="selectMountain('sindoro')" id="card-sindoro" class="bg-white rounded-3xl overflow-hidden border border-forest-100/60 shadow-sm transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 group cursor-pointer">
                    <div>
                        <div class="h-48 overflow-hidden relative">
                            <img src="images/sindoro.jpg" alt="Sindoro" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div class="absolute top-4 left-4 bg-forest-900 text-white font-extrabold text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-md">Tantangan Seru</div>
                        </div>
                        <div class="p-6">
                            <div class="flex items-center justify-between text-[11px] text-zinc-500 font-bold mb-2">
                                <span>📍 Temanggung</span>
                                <span class="bg-forest-50 text-forest-700 font-extrabold px-2.5 py-0.5 rounded-lg border border-forest-100">3.136 MDPL</span>
                            </div>
                            <h3 class="text-2xl font-extrabold text-forest-900 flex items-center gap-2">Gunung Sindoro 🌋</h3>
                            <p class="text-forest-800 text-xs font-semibold leading-relaxed mt-3">Pesona kawah aktif belerang yang luas dengan bentangan lautan awan.</p>
                        </div>
                    </div>
                    <div class="p-6 pt-0">
                        <div class="w-full text-center bg-forest-50 text-forest-800 text-xs font-extrabold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 group-hover:bg-forest-900 group-hover:text-white transition-all">
                            <span>Lihat Rute</span> &rarr;
                        </div>
                    </div>
                </div>

                <!-- Card Sumbing -->
                <div onclick="selectMountain('sumbing')" id="card-sumbing" class="bg-white rounded-3xl overflow-hidden border border-forest-100/60 shadow-sm transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 group cursor-pointer">
                    <div>
                        <div class="h-48 overflow-hidden relative">
                            <img src="images/sumbing.jpg" alt="Sumbing" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div class="absolute top-4 left-4 bg-forest-900 text-white font-extrabold text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-md">Ekspedisi Epic</div>
                        </div>
                        <div class="p-6">
                            <div class="flex items-center justify-between text-[11px] text-zinc-500 font-bold mb-2">
                                <span>📍 Wonosobo</span>
                                <span class="bg-forest-50 text-forest-700 font-extrabold px-2.5 py-0.5 rounded-lg border border-forest-100">3.371 MDPL</span>
                            </div>
                            <h3 class="text-2xl font-extrabold text-forest-900 flex items-center gap-2">Gunung Sumbing 👑</h3>
                            <p class="text-forest-800 text-xs font-semibold leading-relaxed mt-3">Ekspedisi puncak tertinggi kedua Jawa Tengah melintasi kawah purba mati.</p>
                        </div>
                    </div>
                    <div class="p-6 pt-0">
                        <div class="w-full text-center bg-forest-50 text-forest-800 text-xs font-extrabold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 group-hover:bg-forest-900 group-hover:text-white transition-all">
                            <span>Lihat Rute</span> &rarr;
                        </div>
                    </div>
                </div>
            </div>

            <!-- Showcase Explorer Panel (Updated dynamically by JS) -->
            <div id="showcase-panel" class="bg-white rounded-[32px] border border-forest-100/60 p-6 sm:p-10 shadow-xl overflow-hidden relative transition-all duration-300">
                <div class="absolute top-0 right-0 w-32 h-32 bg-forest-50 rounded-full blur-3xl -z-10"></div>
                
                <div class="grid lg:grid-cols-12 gap-10 items-center">
                    
                    <!-- Showcase details -->
                    <div class="lg:col-span-7">
                        <div class="flex items-center gap-2 mb-4">
                            <span id="showcase-badge" class="bg-forest-900 text-white font-extrabold text-[10px] tracking-wider uppercase px-3 py-1 rounded-xl shadow-sm">Sangat Cocok untuk Pemula</span>
                            <span id="showcase-diff" class="text-[10px] font-bold px-3 py-1 rounded-xl bg-emerald-100/80 text-emerald-800 border border-emerald-200">Mudah (Pemula)</span>
                        </div>

                        <h3 id="showcase-title" class="text-3xl sm:text-4xl font-extrabold text-forest-900 flex items-center gap-2 mb-3">
                            Detail Itinerary Gunung Prau ⛺
                        </h3>
                        
                        <p id="showcase-desc" class="text-sm font-semibold text-forest-800 leading-relaxed mb-6">
                            Gunung terbaik untuk menikmati Golden Sunrise terindah se-Asia Tenggara. Jalur pendek, relatif landai, dan puncak berupa sabana luas berbukit Bukit Teletubbies.
                        </p>

                        <!-- Difficulty Meter -->
                        <div class="mb-6 bg-forest-50/60 p-4 rounded-2xl border border-forest-100">
                          <div class="flex justify-between items-center text-xs font-bold text-forest-900 mb-2">
                            <span>Tingkat Kesulitan Jalur</span>
                            <span id="showcase-diff-meter" class="text-terracotta-600">2 / 5</span>
                          </div>
                          <div class="w-full bg-forest-100 h-2.5 rounded-full overflow-hidden">
                            <div id="showcase-bar" class="bg-gradient-to-r from-forest-500 to-terracotta-500 h-full rounded-full transition-all duration-500" style="width: 40%"></div>
                          </div>
                        </div>

                        <!-- Stats Grid -->
                        <div class="grid sm:grid-cols-3 gap-4 mb-8" id="showcase-stats">
                            <div class="bg-canvas p-4 rounded-2xl border border-forest-100/50 shadow-sm text-center">
                                <span class="block text-[10px] font-bold text-forest-600 uppercase tracking-wider mb-1">Waktu Tempuh</span>
                                <span class="text-sm font-extrabold text-forest-950">3 - 4 Jam</span>
                            </div>
                            <div class="bg-canvas p-4 rounded-2xl border border-forest-100/50 shadow-sm text-center">
                                <span class="block text-[10px] font-bold text-forest-600 uppercase tracking-wider mb-1">Kualitas Sunrise</span>
                                <span class="text-sm font-extrabold text-forest-950">⭐⭐⭐⭐⭐ (Sempurna)</span>
                            </div>
                            <div class="bg-canvas p-4 rounded-2xl border border-forest-100/50 shadow-sm text-center">
                                <span class="block text-[10px] font-bold text-forest-600 uppercase tracking-wider mb-1">Kondisi Jalur</span>
                                <span class="text-sm font-extrabold text-forest-950">Landai & Anak Tangga</span>
                            </div>
                        </div>

                        <!-- Timeline Itinerary -->
                        <h4 class="text-base font-extrabold text-forest-950 mb-4 flex items-center gap-2"><span>🗓</span> Susunan Agenda Pendakian (Itinerary)</h4>
                        <div class="relative border-l border-forest-200/80 ml-3.5 pl-6 space-y-6 mb-8" id="showcase-timeline">
                            <div class="relative">
                                <span class="absolute -left-[31px] top-1 bg-forest-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold border-4 border-white shadow">1</span>
                                <h5 class="text-sm font-extrabold text-forest-950">Hari 1 - Pendakian & Camping Ceria</h5>
                                <p class="text-xs text-forest-850 font-semibold mt-1 leading-relaxed">
                                    Penjemputan di basecamp Patakbanteng, registrasi perizinan resmi, trekking santai melewati kebun kentang lokal, mendirikan tenda premium di Puncak Bukit Teletubbies, makan malam hangat buatan koki gunung, dan menikmati taburan bintang (Milky Way).
                                </p>
                            </div>
                            <div class="relative">
                                <span class="absolute -left-[31px] top-1 bg-forest-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold border-4 border-white shadow">2</span>
                                <h5 class="text-sm font-extrabold text-forest-950">Hari 2 - Golden Sunrise & Kepulangan</h5>
                                <p class="text-xs text-forest-850 font-semibold mt-1 leading-relaxed">
                                    Bangun subuh menikmati kopi/teh hangat, menyaksikan pertunjukan matahari terbit keemasan spektakuler langsung di depan tenda dengan latar Gunung Sindoro-Sumbing, sarapan sehat, packing, turun ke basecamp.
                                </p>
                            </div>
                        </div>

                        <!-- Actions -->
                        <div class="flex flex-col sm:flex-row items-center gap-4">
                            <a id="showcase-cta" href="${waUrl}" target="_blank" rel="noopener noreferrer" 
                               class="w-full sm:w-auto text-center bg-forest-900 hover:bg-forest-800 text-white text-sm font-extrabold px-8 py-4.5 rounded-2xl shadow-lg flex items-center justify-center gap-2 group hover:scale-[1.02] transition-all">
                                <svg class="w-4 h-4 fill-current stroke-none" viewBox="0 0 24 24">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.66.983 3.483 1.502 5.35 1.503 5.489.004 9.954-4.46 9.958-9.954.002-2.661-1.034-5.163-2.919-7.05-1.884-1.889-4.387-2.93-7.051-2.932-5.492 0-9.958 4.464-9.962 9.957-.001 1.933.502 3.82 1.458 5.49L1.879 21.08l4.768-1.926z" />
                                </svg>
                                <span id="showcase-cta-text">Pesan Trip Gunung Prau Sekarang</span>
                            </a>
                            <a href="#kalkulator" class="w-full sm:w-auto text-center bg-forest-50 hover:bg-forest-100 text-forest-800 text-sm font-bold px-8 py-4.5 rounded-2xl border border-forest-200 transition-all">Hitung Biaya Group 🧮</a>
                        </div>
                    </div>

                    <!-- Showcase Image -->
                    <div class="lg:col-span-5">
                        <div class="relative rounded-[28px] overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] sm:aspect-square lg:aspect-[3/4]">
                            <img id="showcase-img" src="images/prau.jpg" alt="Prau" class="w-full h-full object-cover" />
                            <div class="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent flex flex-col justify-end p-6">
                                <span class="text-white/80 font-bold text-xs uppercase tracking-wider mb-0.5">ESTIMASI KETINGGIAN</span>
                                <h4 id="showcase-elevation" class="text-3xl font-extrabold text-white leading-tight flex items-baseline gap-2">2.565 <span class="text-xs font-semibold text-[#FACC15]">MDPL</span></h4>
                                <p class="text-xs text-forest-100 font-semibold mt-2">"Setiap puncak memiliki cerita dan keindahannya masing-masing. Siapkan dirimu bersama Badung Gunung."</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    </section>

    <!-- 5. TRIP PRICE & PACKAGE CALCULATOR SECTION -->
    <section id="kalkulator" class="py-24 bg-white border-b border-forest-100/40 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <span class="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">Widget Kalkulator Cerdas</span>
                <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">Kalkulator Private Trip Mandiri</h2>
                <p class="text-base sm:text-lg text-forest-800/85 font-medium">Transparan dan instan! Kami 100% khusus menyediakan layanan Private Trip (tidak digabung dengan rombongan asing). Tentukan destinasi gunung, tingkat kenyamanan, dan kuota kelompok privat Anda.</p>
            </div>

            <div class="max-w-5xl mx-auto bg-canvas rounded-[36px] border border-forest-100/60 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
                <div class="absolute top-0 right-0 w-48 h-48 bg-terracotta-50 rounded-full blur-3xl -z-10"></div>
                
                <div class="grid lg:grid-cols-12 gap-10 items-stretch">
                    <!-- Left Side: Controls -->
                    <div class="lg:col-span-6 flex flex-col justify-between">
                        <div>
                            <h3 class="text-2xl font-extrabold text-forest-900 mb-6 flex items-center gap-2">
                                🧮 Pilih Kustomisasi Trip Anda
                            </h3>

                            <!-- Mountain Select -->
                            <div class="mb-6">
                                <label class="block text-xs uppercase font-extrabold text-forest-650 tracking-wider mb-2.5">1. Pilih Destinasi Gunung</label>
                                <div class="grid grid-cols-2 gap-2" id="calc-mountain-select">
                                    <button onclick="setCalcMountain('prau')" id="btn-calc-prau" class="bg-forest-900 text-white border border-forest-900 px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all shadow-md">
                                        <span class="block text-[9px] opacity-70 mb-0.5">Wonosobo</span>
                                        <span class="text-sm font-extrabold">⛺ Gunung Prau</span>
                                    </button>
                                    <button onclick="setCalcMountain('merbabu')" id="btn-calc-merbabu" class="bg-white text-forest-800 border border-forest-100 px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all hover:bg-forest-50">
                                        <span class="block text-[9px] opacity-70 mb-0.5">Boyolali</span>
                                        <span class="text-sm font-extrabold">🌾 G. Merbabu</span>
                                    </button>
                                    <button onclick="setCalcMountain('sindoro')" id="btn-calc-sindoro" class="bg-white text-forest-800 border border-forest-100 px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all hover:bg-forest-50 mt-2">
                                        <span class="block text-[9px] opacity-70 mb-0.5">Temanggung</span>
                                        <span class="text-sm font-extrabold">🌋 G. Sindoro</span>
                                    </button>
                                    <button onclick="setCalcMountain('sumbing')" id="btn-calc-sumbing" class="bg-white text-forest-800 border border-forest-100 px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all hover:bg-forest-50 mt-2">
                                        <span class="block text-[9px] opacity-70 mb-0.5">Wonosobo</span>
                                        <span class="text-sm font-extrabold">👑 G. Sumbing</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Package Select -->
                            <div class="mb-6">
                                <label class="block text-xs uppercase font-extrabold text-forest-650 tracking-wider mb-2.5">2. Layanan Terpasang (Strictly Private)</label>
                                <div class="bg-forest-900 text-white p-5 rounded-2xl border border-forest-950/20 shadow-md">
                                    <span class="flex items-center gap-1.5 font-extrabold text-sm mb-1 text-amber-300">👑 Premium Private Adventure</span>
                                    <span class="block text-[10.5px] font-semibold opacity-90 leading-relaxed">
                                        Layanan mewah & all-inclusive: Kasur tiup empuk, bantal, koki khusus puncak (sajian steak & hidangan hangat), dokumentasi kamera & drone, serta porter yang membawa semua barang pribadi Anda.
                                    </span>
                                </div>
                            </div>

                            <!-- Participants Select -->
                            <div class="mb-6">
                                <div class="flex justify-between items-center mb-2.5">
                                    <label class="text-xs uppercase font-extrabold text-forest-650 tracking-wider">3. Jumlah Peserta Kelompok Privat</label>
                                    <span class="text-[10px] font-bold text-terracotta-600 bg-terracotta-50 border border-terracotta-100 px-2 py-0.5 rounded-lg">Maksimal 4 Orang</span>
                                </div>
                                <div class="flex gap-2" id="calc-participants-container">
                                    <button onclick="setCalcParticipants(1)" id="btn-part-1" class="flex-1 py-3 bg-white text-forest-850 border border-forest-100 rounded-2xl text-sm font-extrabold transition-all hover:bg-forest-50">1 Orang</button>
                                    <button onclick="setCalcParticipants(2)" id="btn-part-2" class="flex-1 py-3 bg-forest-900 text-white border border-forest-900 rounded-2xl text-sm font-extrabold transition-all shadow-md">2 Orang</button>
                                    <button onclick="setCalcParticipants(3)" id="btn-part-3" class="flex-1 py-3 bg-white text-forest-850 border border-forest-100 rounded-2xl text-sm font-extrabold transition-all hover:bg-forest-50">3 Orang <span class="text-[9px] block text-emerald-500">Diskon</span></button>
                                    <button onclick="setCalcParticipants(4)" id="btn-part-4" class="flex-1 py-3 bg-white text-forest-850 border border-forest-100 rounded-2xl text-sm font-extrabold transition-all hover:bg-forest-50">4 Orang <span class="text-[9px] block text-emerald-500">Diskon</span></button>
                                </div>
                            </div>
                        </div>

                        <div class="bg-forest-100/50 p-4 rounded-2xl border border-forest-150 text-[11px] font-bold text-forest-900 leading-relaxed flex gap-2">
                            <span>ℹ</span>
                            <span>Sifat pendakian strictly PRIVATE. Kelompok Anda tidak akan dicampur dengan kelompok asing demi kenyamanan maksimal.</span>
                        </div>
                    </div>

                    <!-- Right Side: Cost Display -->
                    <div class="lg:col-span-6 bg-white rounded-3xl border border-forest-100/60 p-6 sm:p-8 flex flex-col justify-between shadow-lg">
                        <div>
                            <span class="text-[10px] font-extrabold tracking-widest text-zinc-400 uppercase block mb-1">Estimasi Per Orang (100% Private Trip)</span>
                            <div class="flex items-baseline gap-1.5 mb-6">
                                <span id="calc-price-display" class="text-4xl sm:text-5xl font-extrabold text-forest-900 tracking-tight">Rp 750.000</span>
                                <span class="text-xs font-bold text-zinc-500">/ Orang</span>
                            </div>

                            <h4 class="text-xs uppercase font-extrabold text-forest-655 tracking-wider mb-4 border-b border-forest-50 pb-2">Fasilitas Istimewa Yang Didapatkan:</h4>
                            
                            <ul class="space-y-3 mb-8" id="calc-benefits-list">
                                <li class="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                                    <span class="text-emerald-600 shrink-0">🛡️</span>
                                    <div>Pemandu Eksklusif bersertifikat K3 & SAR<span class="block text-[10px] text-zinc-400 font-semibold mt-0.5">Minimal 2 pemandu profesional di setiap trip</span></div>
                                </li>
                                <li class="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                                    <span class="text-emerald-600 shrink-0">⛺</span>
                                    <div id="calc-tent-facility">Camp Kenyamanan Tinggi<span class="block text-[10px] text-zinc-400 font-semibold mt-0.5">Tenda besar isi 4 diisi berdua, Kasur tiup double-layer + bantal</span></div>
                                </li>
                                <li class="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                                    <span class="text-emerald-600 shrink-0">🍳</span>
                                    <div id="calc-food-facility">Sajian Kuliner Gunung Istimewa<span class="block text-[10px] text-zinc-400 font-semibold mt-0.5">Kuliner premium steak hangat, sup iga sapi, buah segar di puncak</span></div>
                                </li>
                                <li class="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                                    <span class="text-emerald-600 shrink-0">📸</span>
                                    <div>Dokumentasi Sinematik Premium<span class="block text-[10px] text-zinc-400 font-semibold mt-0.5">Pilot Drone profesional & Kamera Mirrorless premium (stok konten sosial media)</span></div>
                                </li>
                                <li class="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                                    <span class="text-emerald-600 shrink-0">🎒</span>
                                    <div>Bawa Badan Saja (Tangan Kosong)<span class="block text-[10px] text-zinc-400 font-semibold mt-0.5">Peralatan pribadi Anda dibawakan oleh Porter khusus (anti capek)</span></div>
                                </li>
                            </ul>
                        </div>

                        <a id="calc-wa-cta" href="${waUrl}" target="_blank" rel="noopener noreferrer" 
                           class="block text-center w-full bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-forest-950 text-sm font-extrabold py-4 px-6 rounded-2xl shadow-xl border border-amber-400/25 relative overflow-hidden group hover:scale-[1.01] transition-all">
                            <span class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                            Amankan Slot & Booking via WhatsApp 🚀
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 6. PROFIL PEMANDU SECTION -->
    <section id="pemandu" class="py-24 relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-20">
                <span class="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">Teman Seperjalanan</span>
                <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">Kenalan Dengan Teman Nanjak-mu!</h2>
                <p class="text-base sm:text-lg text-forest-800/85 font-medium leading-relaxed">Dua pemandu bersertifikasi yang ceria, humoris, dan berdedikasi tinggi untuk menjaga keselamatan serta kebahagiaan kamu di gunung.</p>
            </div>

            <div class="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                <!-- Guide 1 -->
                <div class="bg-white rounded-[32px] border border-forest-100/60 p-6 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left relative overflow-hidden group">
                    <div class="absolute top-0 left-0 w-2 h-full bg-terracotta-500"></div>
                    <div class="relative shrink-0">
                        <div class="absolute -inset-1.5 bg-gradient-to-tr from-forest-700 to-terracotta-500 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" alt="Ammas" class="relative w-28 h-28 object-cover rounded-full border-4 border-canvas shadow-md" />
                        <span class="absolute bottom-1 right-1 bg-[#FACC15] w-7 h-7 flex items-center justify-center rounded-full border border-white text-sm shadow">🧗‍♂️</span>
                    </div>
                    <div>
                        <span class="text-[10px] tracking-wider uppercase font-extrabold px-3.5 py-1.5 rounded-xl border bg-terracotta-50 text-terracotta-600 border-terracotta-100">Lead Guide</span>
                        <h3 class="text-2xl font-extrabold text-forest-900 mt-4">Ammas Abdul Aziz</h3>
                        <p class="text-xs font-bold text-forest-600 uppercase mt-0.5 tracking-wide">Lead Guide & Navigator Utama</p>
                        <p class="text-forest-800 text-xs font-semibold leading-relaxed mt-4">Seorang mantan Ketua Mapala senior yang memiliki jam terbang tinggi di puluhan gunung Indonesia. Ahli dalam navigasi darat, manajemen risiko keselamatan, pertolongan pertama (WFA), dan pembaca cuaca gunung.</p>
                        <div class="mt-5 flex flex-wrap gap-2 justify-center sm:justify-start">
                            <span class="bg-canvas text-forest-900 font-bold text-[10px] sm:text-[11px] px-3.5 py-1.5 rounded-xl border border-forest-100/40 shadow-sm">🛡️ Sertifikasi K3 & SAR Nasional</span>
                            <span class="bg-canvas text-forest-900 font-bold text-[10px] sm:text-[11px] px-3.5 py-1.5 rounded-xl border border-forest-100/40 shadow-sm">🧭 Ahli Navigasi & Taktik</span>
                            <span class="bg-canvas text-forest-900 font-bold text-[10px] sm:text-[11px] px-3.5 py-1.5 rounded-xl border border-forest-100/40 shadow-sm">🧡 Pembawa Suasana Sabar & Hangat</span>
                        </div>
                    </div>
                </div>

                <!-- Guide 2 -->
                <div class="bg-white rounded-[32px] border border-forest-100/60 p-6 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left relative overflow-hidden group">
                    <div class="absolute top-0 left-0 w-2 h-full bg-forest-500"></div>
                    <div class="relative shrink-0">
                        <div class="absolute -inset-1.5 bg-gradient-to-tr from-forest-700 to-terracotta-500 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                        <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400" alt="Ihza" class="relative w-28 h-28 object-cover rounded-full border-4 border-canvas shadow-md" />
                        <span class="absolute bottom-1 right-1 bg-[#FACC15] w-7 h-7 flex items-center justify-center rounded-full border border-white text-sm shadow">📸</span>
                    </div>
                    <div>
                        <span class="text-[10px] tracking-wider uppercase font-extrabold px-3.5 py-1.5 rounded-xl border bg-forest-50 text-forest-700 border-forest-100">Co-Guide & Chief Logistik</span>
                        <h3 class="text-2xl font-extrabold text-forest-900 mt-4">Ihza Ananda Rachman</h3>
                        <p class="text-xs font-bold text-forest-600 uppercase mt-0.5 tracking-wide">Co-Guide, Juru Masak & Sweeper</p>
                        <p class="text-forest-800 text-xs font-semibold leading-relaxed mt-4">Pemandu ramah berenergi positif tinggi yang siap mengawal keceriaan sepanjang jalur. Mengurus per-logistikan gunung (kamu dijamin makan enak!) dan juru kamera andalan untuk stok konten sosmed premium-mu.</p>
                        <div class="mt-5 flex flex-wrap gap-2 justify-center sm:justify-start">
                            <span class="bg-canvas text-forest-900 font-bold text-[10px] sm:text-[11px] px-3.5 py-1.5 rounded-xl border border-forest-100/40 shadow-sm">📸 Sinematografer & Drone</span>
                            <span class="bg-canvas text-forest-900 font-bold text-[10px] sm:text-[11px] px-3.5 py-1.5 rounded-xl border border-forest-100/40 shadow-sm">🍳 Food Chief Puncak</span>
                            <span class="bg-canvas text-forest-900 font-bold text-[10px] sm:text-[11px] px-3.5 py-1.5 rounded-xl border border-forest-100/40 shadow-sm">🏕️ Kenyamanan Camp Luxury</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 7. GALLERY & TESTIMONIALS -->
    <section class="py-24 bg-forest-50/20 border-y border-forest-100/40 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <span class="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">Dokumentasi & Kenangan Indah</span>
                <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">Galeri Senyuman di Puncak Tinggi</h2>
                <p class="text-base sm:text-lg text-forest-800/85 font-medium">Setiap senyuman, tawa, dan kepuasan pelanggan adalah motivasi terbesar kami untuk terus menyajikan layanan kenyamanan terbaik di alam bebas.</p>
            </div>

            <!-- Masonry Gallery -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                <div class="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                    <img src="images/prau.jpg" class="w-full h-full object-cover" alt="Gallery Prau" />
                    <div class="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-forest-900">⛺ Bukit Teletubbies</div>
                </div>
                <div class="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 md:translate-y-6">
                    <img src="images/merbabu.jpg" class="w-full h-full object-cover" alt="Gallery Merbabu" />
                    <div class="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-forest-900">🌾 Sabana Merbabu</div>
                </div>
                <div class="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                    <img src="images/sindoro.jpg" class="w-full h-full object-cover" alt="Gallery Sindoro" />
                    <div class="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-forest-900">🌋 Kawah Aktif Sindoro</div>
                </div>
                <div class="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 md:translate-y-6">
                    <img src="images/sumbing.jpg" class="w-full h-full object-cover" alt="Gallery Sumbing" />
                    <div class="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-forest-900">👑 Tebing Puncak Sumbing</div>
                </div>
            </div>

            <!-- Testimonials -->
            <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-8">
                <div class="bg-white p-8 rounded-3xl border border-forest-100 shadow-sm relative">
                    <span class="text-6xl text-forest-200 absolute top-2 right-4 font-serif leading-none">“</span>
                    <p class="text-xs font-semibold text-forest-800 leading-relaxed relative z-10">"Pengalaman mendaki Gunung Merbabu yang luar biasa nyaman. Saya tadinya ragu karena belum pernah naik gunung di atas 3000m, tapi ritme jalan yang disiapkan Mas Ammas sangat santai dan tidak melelahkan. Makan malam di tenda mewah Pos 3 terasa seperti makan di restoran mewah. Sangat direkomendasikan!"</p>
                    <div class="mt-5 flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full bg-forest-100 flex items-center justify-center font-extrabold text-xs text-forest-700">AN</div>
                        <div>
                            <h5 class="text-xs font-extrabold text-forest-950">Adit Nugroho</h5>
                            <p class="text-[10px] text-zinc-400 font-semibold">Private Trip Merbabu - Jakarta</p>
                        </div>
                    </div>
                </div>

                <div class="bg-white p-8 rounded-3xl border border-forest-100 shadow-sm relative">
                    <span class="text-6xl text-forest-200 absolute top-2 right-4 font-serif leading-none">“</span>
                    <p class="text-xs font-semibold text-forest-800 leading-relaxed relative z-10">"Terima kasih Badung Gunung! Anak dan istri saya sangat senang saat camping di Gunung Prau. Tenda besar diisi bertiga sangat leluasa, kasur tiupnya tebal dan empuk sekali sehingga kami tidur dengan hangat. Mas Ihza juga sibuk mengambilkan stok foto dan video drone kami untuk sosmed. Best trip ever!"</p>
                    <div class="mt-5 flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full bg-forest-100 flex items-center justify-center font-extrabold text-xs text-forest-700">FP</div>
                        <div>
                            <h5 class="text-xs font-extrabold text-forest-950">Fandy Pratama</h5>
                            <p class="text-[10px] text-zinc-400 font-semibold">Private Family Trip Prau - Solo</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 8. FAQ ACCORDION SECTION -->
    <section id="faq" class="py-24 bg-white relative">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <span class="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">Pertanyaan Sering Diajukan</span>
                <h2 class="text-3xl sm:text-4xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">Tanya Jawab Seputar Pendakian (FAQ)</h2>
                <p class="text-sm font-semibold text-forest-800">Kami merangkum beberapa hal penting yang sering ditanyakan calon pendaki untuk memudahkan pemahaman persiapan petualangan Anda.</p>
            </div>

            <div class="space-y-4" id="faq-container">
                <!-- FAQ items rendered dynamically via Javascript for easy management -->
            </div>
        </div>
    </section>

    <!-- 9. FLOATING ACTION BUTTON (FAB) -->
    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" 
       class="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-extrabold p-3 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:scale-[1.03] transition-all duration-200 group border border-white/20"
       title="Tanya kami langsung di WhatsApp">
        <svg class="w-7 h-7 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.66.983 3.483 1.502 5.35 1.503 5.489.004 9.954-4.46 9.958-9.954.002-2.661-1.034-5.163-2.919-7.05-1.884-1.889-4.387-2.93-7.051-2.932-5.492 0-9.958 4.464-9.962 9.957-.001 1.933.502 3.82 1.458 5.49L1.879 21.08l4.768-1.926z" />
        </svg>
        <span class="hidden sm:inline text-sm font-extrabold">Online Chat</span>
    </a>

    <!-- 10. FINAL CALL TO ACTION BLOCK -->
    <section class="py-16 px-4 bg-white relative">
        <div class="max-w-6xl mx-auto bg-gradient-to-tr from-forest-900 to-forest-800 rounded-[40px] p-8 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl border border-forest-950/10">
          <div class="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div class="relative z-10 max-w-3xl mx-auto">
            <span class="inline-block bg-terracotta-500 text-white font-extrabold text-[10px] tracking-widest uppercase px-4 py-2 rounded-full mb-6 shadow-sm border border-terracotta-600/30">EXCLUSIVE & FLEXIBLE SCHEDULE</span>
            <h3 class="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 tracking-tight leading-tight">Yuk Amankan Jadwal Private Trip-mu Sekarang!</h3>
            <p class="text-sm sm:text-base font-medium text-forest-100/90 mb-8 leading-relaxed">
              Karena kami mengutamakan kenyamanan maksimal dengan perhatian penuh, pemandu kami hanya melayani <strong>maksimal 1 kelompok pendaftaran saja di setiap akhir pekan</strong>. Jangan tunda kebahagiaanmu bersama keluarga atau sahabat terdekat!
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" 
                 class="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-forest-950 text-lg font-extrabold px-10 py-5 rounded-2xl shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all">
                <span class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                <svg class="w-5 h-5 fill-current stroke-none" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.66.983 3.483 1.502 5.35 1.503 5.489.004 9.954-4.46 9.958-9.954.002-2.661-1.034-5.163-2.919-7.05-1.884-1.889-4.387-2.93-7.051-2.932-5.492 0-9.958 4.464-9.962 9.957-.001 1.933.502 3.82 1.458 5.49L1.879 21.08l4.768-1.926z" /></svg>
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </div>
    </section>

    <!-- 11. FOOTER SECTION -->
    <footer class="bg-forest-950 text-white pt-16 pb-24 md:pb-16 text-center relative border-t border-forest-900">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-4xl mb-4 text-center animate-bounce">🏕️</div>
          <h3 class="text-2xl font-extrabold tracking-tight text-white">badung gunung Private Trip</h3>
          <p class="text-xs sm:text-sm text-forest-200/90 font-medium max-w-lg mx-auto mt-3 leading-relaxed">
            Penyedia Jasa Pendakian Gunung Khusus Privat Terpercaya di Jawa Tengah. Kenyamanan, tawa kebersamaan, dan kepulangan dengan selamat adalah prioritas tertinggi kami.
          </p>
          <div class="my-10 border-t border-forest-800/30 max-w-xs mx-auto"></div>
          <div class="inline-flex items-center gap-2.5 bg-zinc-950/60 text-emerald-350 text-xs font-bold px-6 py-3 rounded-full border border-forest-900/60 max-w-lg mx-auto shadow-inner">
            <span>🍃</span>
            <span>"Bawa pulang sampahmu, tinggalkan hanya jejak kaki terbaikmu di puncak tinggi."</span>
          </div>
          <p class="text-[10px] text-forest-400 font-bold mt-12">
            &copy; 2026 badung gunung Private. Semua Hak Cipta Dilindungi. <br class="sm:hidden" /> Dirancang khusus dengan penuh kebahagiaan untuk petualanganmu.
          </p>
        </div>
    </footer>

    <!-- ========================================================= -->
    <!-- DATABASE & VANILLA JS INTERACTION CODE                     -->
    <!-- ========================================================= -->
    <script>
        // WhatsApp Configuration passed from Builder Panel
        const WHATSAPP_NUMBER = "${whatsappNum}";
        
        // Mountain Database
        const MOUNTAINS = {
            prau: {
                id: "prau",
                name: "Gunung Prau",
                location: "Wonosobo / Dieng",
                elevation: "2.565",
                difficulty: "Mudah (Pemula)",
                difficultyColorClass: "bg-emerald-100/80 text-emerald-800 border-emerald-200",
                difficultyMeter: 2,
                emoji: "⛺",
                badge: "Sangat Cocok untuk Pemula",
                description: "Gunung terbaik untuk menikmati Golden Sunrise terindah se-Asia Tenggara. Jalur pendek, relatif landai, dan puncak berupa sabana luas berbukit-bukit kecil (Bukit Teletubbies) yang sangat cantik.",
                image: "images/prau.jpg",
                basePrice: 750000,
                premiumPrice: 1450000,
                stats: [
                    { label: "Waktu Tempuh", value: "3 - 4 Jam" },
                    { label: "Kualitas Sunrise", value: "⭐⭐⭐⭐⭐ (Sempurna)" },
                    { label: "Kondisi Jalur", value: "Landai & Anak Tangga" }
                ],
                itinerary: [
                    { day: "Hari 1 - Pendakian & Camping Ceria", activity: "Penjemputan di basecamp Patakbanteng, registrasi perizinan resmi, trekking santai melewati kebun kentang lokal, mendirikan tenda premium di Puncak Bukit Teletubbies, makan malam hangat buatan koki gunung, dan menikmati taburan bintang (Milky Way) di langit malam." },
                    { day: "Hari 2 - Golden Sunrise & Kepulangan", activity: "Bangun subuh menikmati seduhan kopi/teh hangat, menyaksikan pertunjukan matahari terbit keemasan spektakuler langsung di depan tenda dengan latar Gunung Sindoro-Sumbing, sarapan sehat bernutrisi, packing, turun ke basecamp, dan perjalanan pulang." }
                ]
            },
            merbabu: {
                id: "merbabu",
                name: "Gunung Merbabu",
                location: "Boyolali",
                elevation: "3.142",
                difficulty: "Sedang (Sabar)",
                difficultyColorClass: "bg-sky-100/80 text-sky-800 border-sky-200",
                difficultyMeter: 3,
                emoji: "🌾",
                badge: "Pemandangan Sabana Terindah",
                description: "Menyuguhkan pemandangan sabana hijau berundak-undak yang magis dan sangat luas. Di sepanjang perjalanan, kamu akan ditemani siluet Gunung Merapi yang berdiri megah di latar selatan.",
                image: "images/merbabu.jpg",
                basePrice: 1100000,
                premiumPrice: 2150000,
                stats: [
                    { label: "Waktu Tempuh", value: "6 - 7 Jam" },
                    { label: "Keindahan Sabana", value: "⭐⭐⭐⭐⭐ (Menakjubkan)" },
                    { label: "Kondisi Jalur", value: "Trekking Tanah & Terbuka" }
                ],
                itinerary: [
                    { day: "Hari 1 - Menembus Hutan & Bermalam", activity: "Bertemu di basecamp Selo Boyolali, registrasi sidik jari (biometrik), pendakian menembus hutan tropis teduh, dilanjutkan melewati sabana berundak. Bermalam di Pos 3/Pos 4 Sabana luas dengan pemandangan siluet Gunung Merapi di malam hari." },
                    { day: "Hari 2 - Serangan Puncak & Samudera Awan", activity: "Summit attack dini hari melewati sabana berangin sepoi, mencapai Puncak Kenteng Songo & Triangulasi (3.142 MDPL) berselimut samudera awan putih bersih, sesi dokumentasi premium, kembali ke tenda untuk makan siang mewah, packing, dan turun." }
                ]
            },
            sindoro: {
                id: "sindoro",
                name: "Gunung Sindoro",
                location: "Temanggung",
                elevation: "3.136",
                difficulty: "Tantangan",
                difficultyColorClass: "bg-amber-100/80 text-amber-800 border-amber-200",
                difficultyMeter: 4,
                emoji: "🌋",
                badge: "Sensasi Kawah Aktif Eksotis",
                description: "Pendakian yang menantang melewati perkebunan teh dan hutan lamtoro. Puncaknya menyuguhkan kawah aktif yang luas, lautan awan yang menawan, serta pemandangan gagah kembarannya, Gunung Sumbing.",
                image: "images/sindoro.jpg",
                basePrice: 1250000,
                premiumPrice: 2350000,
                stats: [
                    { label: "Waktu Tempuh", value: "5 - 6 Jam" },
                    { label: "Sensasi Puncak", value: "⭐⭐⭐⭐⭐ (Eksotis)" },
                    { label: "Kondisi Jalur", value: "Bebatuan Berundak & Curam" }
                ],
                itinerary: [
                    { day: "Hari 1 - Jalur Kebun Teh & Hutan Lamtoro", activity: "Penjemputan di basecamp Kledung Temanggung, briefing & naik ojek lokal melintasi perkebunan teh hijau luas untuk menghemat energi, mendaki melewati hutan lamtoro teduh, mendirikan camp mewah di Pos 3 berlatar belakang Gunung Sumbing raksasa." },
                    { day: "Hari 2 - Menaklukkan Kawah Aktif Raksasa", activity: "Pendakian subuh melewati sabana bebatuan curam, mencapai Puncak sejati Sindoro berlatar kawah belerang bergolak yang megah tanpa bahaya gas berlebih, menikmati pemandangan 360 derajat Jawa Tengah, sarapan mewah di puncak." }
                ]
            },
            sumbing: {
                id: "sumbing",
                name: "Gunung Sumbing",
                location: "Wonosobo",
                elevation: "3.371",
                difficulty: "Ekspedisi",
                difficultyColorClass: "bg-rose-100/80 text-rose-800 border-rose-200",
                difficultyMeter: 5,
                emoji: "👑",
                badge: "Ekspedisi Puncak Tertinggi Kedua",
                description: "Gunung tertinggi kedua di Jawa Tengah degan jalur legendaris. Lanskap sabana pos 4, kawah mati, tebing berbatu, dan sensasi mendaki puncak sejati yang sangat menantang dan memuaskan jiwa petualang.",
                image: "images/sumbing.jpg",
                basePrice: 1300000,
                premiumPrice: 2450000,
                stats: [
                    { label: "Waktu Tempuh", value: "7 - 8 Jam" },
                    { label: "Tingkat Adrenalin", value: "⭐⭐⭐⭐⭐ (Ekstrim)" },
                    { label: "Kondisi Jalur", value: "Sangat Curam, Akar & Tebing" }
                ],
                itinerary: [
                    { day: "Hari 1 - Perjalanan Panjang Menuju Puncak Awan", activity: "Bertemu di basecamp Garung Wonosobo, trekking menantang menguji ketahanan fisik melintasi akar pohon dan bebatuan tanah, mendirikan tenda kokoh di Pos 4. Makan malam berkalori tinggi disiapkan khusus untuk memulihkan kebugaran." },
                    { day: "Hari 2 - Menembus Tebing Batu Puncak Rajawali", activity: "Trekking subuh menantang merayap di tebing batu purba dengan tali pengaman, mencapai Puncak Rajawali (3.371 MDPL) berlatar samudera awan tebal berkilauan emas, menjelajahi kawah mati mistis di bawah puncak." }
                ]
            }
        };

        // FAQ Database
        const FAQ_DATA = [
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

        // 1. Navbar Mobile toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileDrawer = document.getElementById('mobile-drawer');
        mobileMenuBtn.addEventListener('click', () => {
            mobileDrawer.classList.toggle('hidden');
        });

        // Close mobile drawer when link clicked
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.add('hidden');
            });
        });

        // 2. MOUNTAIN EXPLORER SELECTION LOGIC
        let selectedMountainId = "prau";
        function selectMountain(mountainId) {
            selectedMountainId = mountainId;
            const mountain = MOUNTAINS[mountainId];
            
            // Update active cards border
            ['prau', 'merbabu', 'sindoro', 'sumbing'].forEach(id => {
                const card = document.getElementById('card-' + id);
                if (id === mountainId) {
                    card.className = "bg-white rounded-3xl overflow-hidden border border-forest-600 ring-4 ring-forest-500/10 shadow-lg transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 group cursor-pointer";
                } else {
                    card.className = "bg-white rounded-3xl overflow-hidden border border-forest-100/60 shadow-sm transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 group cursor-pointer";
                }
            });

            // Update showcase content with transition opacity
            const showcase = document.getElementById('showcase-panel');
            showcase.style.opacity = '0.3';
            showcase.style.transform = 'translateY(10px)';

            setTimeout(() => {
                document.getElementById('showcase-badge').innerText = mountain.badge;
                
                const diffBadge = document.getElementById('showcase-diff');
                diffBadge.innerText = mountain.difficulty;
                diffBadge.className = "text-[10px] font-bold px-3 py-1 rounded-xl " + mountain.difficultyColorClass;

                document.getElementById('showcase-title').innerHTML = "Detail Itinerary " + mountain.name + " " + mountain.emoji;
                document.getElementById('showcase-desc').innerText = mountain.description;
                document.getElementById('showcase-diff-meter').innerText = mountain.difficultyMeter + " / 5";
                document.getElementById('showcase-bar').style.width = (mountain.difficultyMeter / 5 * 100) + "%";

                // Stats
                let statsHtml = '';
                mountain.stats.forEach(st => {
                    statsHtml += \`<div class="bg-canvas p-4 rounded-2xl border border-forest-100/50 shadow-sm text-center">
                        <span class="block text-[10px] font-bold text-forest-600 uppercase tracking-wider mb-1">\${st.label}</span>
                        <span class="text-sm font-extrabold text-forest-950">\${st.value}</span>
                    </div>\`;
                });
                document.getElementById('showcase-stats').innerHTML = statsHtml;

                // Timeline Itinerary
                let timelineHtml = '';
                mountain.itinerary.forEach((iti, index) => {
                    timelineHtml += \`<div class="relative">
                        <span class="absolute -left-[31px] top-1 bg-forest-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold border-4 border-white shadow">\${index + 1}</span>
                        <h5 class="text-sm font-extrabold text-forest-950">\${iti.day}</h5>
                        <p class="text-xs text-forest-850 font-semibold mt-1 leading-relaxed">\${iti.activity}</p>
                    </div>\`;
                });
                document.getElementById('showcase-timeline').innerHTML = timelineHtml;

                // CTA Link
                const rawMsg = \`Halo badung gunung! Saya mau booking slot Private Trip untuk Gunung \${mountain.name}. Mohon info jadwal kosongnya.\`;
                document.getElementById('showcase-cta').href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(rawMsg);
                document.getElementById('showcase-cta-text').innerText = "Pesan Trip " + mountain.name + " Sekarang";

                // Showcase Image
                document.getElementById('showcase-img').src = mountain.image;
                document.getElementById('showcase-elevation').innerHTML = mountain.elevation + ' <span class="text-xs font-semibold text-[#FACC15]">MDPL</span>';

                // Fade back in
                showcase.style.opacity = '1';
                showcase.style.transform = 'translateY(0)';
            }, 300);
        }

        // 3. TRIP PRICE CALCULATOR LOGIC
        let calcMountainId = "prau";
        let calcParticipants = 2;

        function setCalcMountain(id) {
            calcMountainId = id;
            ['prau', 'merbabu', 'sindoro', 'sumbing'].forEach(mId => {
                const btn = document.getElementById('btn-calc-' + mId);
                if (mId === id) {
                    btn.className = "bg-forest-900 text-white border border-forest-900 px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all shadow-md mt-2 md:mt-0";
                } else {
                    btn.className = "bg-white text-forest-800 border border-forest-100 px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all hover:bg-forest-50 mt-2 md:mt-0";
                }
            });
            calculatePrice();
        }

        function setCalcParticipants(num) {
            calcParticipants = num;
            for (let i = 1; i <= 4; i++) {
                const btn = document.getElementById('btn-part-' + i);
                if (i === num) {
                    btn.className = "flex-1 py-3 bg-forest-900 text-white border border-forest-900 rounded-2xl text-sm font-extrabold transition-all shadow-md";
                } else {
                    btn.className = "flex-1 py-3 bg-white text-forest-850 border border-forest-100 rounded-2xl text-sm font-extrabold transition-all hover:bg-forest-50";
                }
            }
            calculatePrice();
        }

        function calculatePrice() {
            const mountain = MOUNTAINS[calcMountainId];
            const baseVal = mountain.premiumPrice;
            
            // Discount multiplier
            let multiplier = 1.0;
            if (calcParticipants === 3) multiplier = 0.95;
            if (calcParticipants === 4) multiplier = 0.90;

            const finalPrice = Math.round(baseVal * multiplier);
            
            // Format IDR currency
            const formatter = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
            document.getElementById('calc-price-display').innerText = formatter.format(finalPrice);

            // Update dynamic labels in included facilities list
            const tentLabel = \`Tenda isi 4 untuk \${calcParticipants === 1 ? '1' : '2'} orang, Kasur tiup double-layer + bantal\`;
            document.getElementById('calc-tent-facility').innerHTML = \`Camp Kenyamanan Tinggi<span class="block text-[10px] text-zinc-400 font-semibold mt-0.5">\${tentLabel}</span>\`;

            // Update CTA WhatsApp message with calculated values
            const priceFormatted = formatter.format(finalPrice);
            const calculatedMessage = \`Halo badung gunung! Saya mau booking slot Private Trip untuk \${mountain.name}.
Detail Rencana:
- Layanan: Premium Private Trip (All-Inclusive)
- Jumlah Peserta: \${calcParticipants} Orang
- Estimasi Biaya/Orang: \${priceFormatted}

Tolong infokan tanggal akhir pekan yang masih kosong ya! Terima kasih.\`;

            document.getElementById('calc-wa-cta').href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(calculatedMessage);
        }

        // Initialize Calculator
        calculatePrice();

        // 4. FAQ ACCORDION LOGIC
        function renderFaq() {
            const container = document.getElementById('faq-container');
            let faqHtml = '';
            
            FAQ_DATA.forEach((faq, index) => {
                faqHtml += \`<div class="bg-canvas rounded-2xl border border-forest-100 overflow-hidden transition-all duration-300">
                    <button onclick="toggleFaq(\${index})" class="w-full px-6 py-5 text-left flex justify-between items-center gap-4 text-forest-950 font-extrabold text-sm sm:text-base hover:bg-forest-50 transition-colors">
                        <span>\${faq.question}</span>
                        <svg id="faq-chevron-\${index}" class="w-5 h-5 text-forest-600 shrink-0 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                    </button>
                    <div id="faq-answer-\${index}" class="hidden overflow-hidden transition-all duration-300">
                        <div class="px-6 pb-6 pt-1 text-xs sm:text-sm font-semibold text-forest-800 leading-relaxed border-t border-forest-100/50 bg-white/50">
                            \${faq.answer}
                        </div>
                    </div>
                </div>\`;
            });
            container.innerHTML = faqHtml;
        }

        let openFaqIndex = null;
        function toggleFaq(index) {
            const answerDiv = document.getElementById('faq-answer-' + index);
            const chevron = document.getElementById('faq-chevron-' + index);

            // Close current open FAQ if click on a different one
            if (openFaqIndex !== null && openFaqIndex !== index) {
                document.getElementById('faq-answer-' + openFaqIndex).classList.add('hidden');
                document.getElementById('faq-chevron-' + openFaqIndex).classList.remove('rotate-90');
            }

            if (answerDiv.classList.contains('hidden')) {
                answerDiv.classList.remove('hidden');
                chevron.classList.add('rotate-90');
                openFaqIndex = index;
            } else {
                answerDiv.classList.add('hidden');
                chevron.classList.remove('rotate-90');
                openFaqIndex = null;
            }
        }

        // Initialize FAQ
        renderFaq();
    </script>
</body>
</html>`;
}
