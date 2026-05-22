import { useState, useEffect, useMemo } from "react";
import {
  Sparkles,
  Tent,
  CalendarDays,
  Phone,
  ArrowRight,
  MapPin,
  Check,
  Copy,
  Download,
  Code2,
  Monitor,
  ChevronRight,
  Menu,
  X,
  Compass,
  HeartHandshake,
  Heart,
  Info,
  ShieldCheck,
  Camera,
  Award,
  ChefHat,
  Calculator
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MOUNTAINS, GUIDES, BENEFITS, FAQ_DATA, Mountain } from "./data";

export default function App() {
  const whatsappNumber = "6282324001971";
  const whatsappMessage = "Halo badung gunung! Saya tertarik bertanya jadwal kosong untuk rencana Private Trip Jawa Tengah.";

  // States for UX state
  const [selectedMountain, setSelectedMountain] = useState<string>("prau");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Calculator State
  const [calcMountainId, setCalcMountainId] = useState<string>("prau");
  const [calcParticipants, setCalcParticipants] = useState<number>(2);

  // Auto-update default WA message when calculator values change
  const currentCalcMountain = useMemo(() => {
    return MOUNTAINS.find(m => m.id === calcMountainId) || MOUNTAINS[0];
  }, [calcMountainId]);

  // Compute calculated price
  const computedPrice = useMemo(() => {
    const baseVal = currentCalcMountain.premiumPrice;

    // Slight discounts for larger groups in private trip
    let multiplier = 1.0;
    if (calcParticipants === 3) multiplier = 0.95;
    if (calcParticipants === 4) multiplier = 0.90;

    return Math.round(baseVal * multiplier);
  }, [currentCalcMountain, calcParticipants]);

  // Generate calculated WhatsApp message link
  const calculatedWhatsappMessage = useMemo(() => {
    const priceFormatted = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(computedPrice);
    return `Halo badung gunung! Saya mau booking slot Private Trip untuk ${currentCalcMountain.name}.
Detail Rencana:
- Layanan: Premium Private Trip (All-Inclusive)
- Jumlah Peserta: ${calcParticipants} Orang
- Estimasi Biaya/Orang: ${priceFormatted}

Tolong infokan tanggal akhir pekan yang masih kosong ya! Terima kasih.`;
  }, [currentCalcMountain, calcParticipants, computedPrice]);

  // Computed variables
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const calculatorWaUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(calculatedWhatsappMessage)}`;

  // Get active mountain object
  const activeMountain = useMemo(() => {
    return MOUNTAINS.find(m => m.id === selectedMountain) || MOUNTAINS[0];
  }, [selectedMountain]);

  return (
    <div className="min-h-screen bg-canvas text-zinc-800 antialiased selection:bg-terracotta-100 selection:text-terracotta-900 font-sans">

      {/* ========================================================= */}
      {/* 1. NAVBAR SECTION (STICKY GLASSMORPHISM)                   */}
      {/* ========================================================= */}
      <nav className="sticky top-0 z-40 bg-canvas/80 backdrop-blur-md border-b border-forest-100/40 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-forest-900 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-forest-900/10 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                ⛺
              </div>
              <span className="text-xl font-extrabold tracking-tight text-forest-900 group-hover:text-forest-700 transition-colors">
                badung gunung<span className="text-terracotta-500 font-bold">.private</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#kenapa" className="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">
                Mengapa Kami
              </a>
              <a href="#destinasi" className="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">
                Pilihan Puncak
              </a>
              <a href="#kalkulator" className="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">
                Kalkulator Biaya
              </a>
              <a href="#pemandu" className="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">
                Pemandu Kita
              </a>
              <a href="#faq" className="text-sm font-bold text-forest-800 hover:text-terracotta-500 transition-colors">
                Tanya Jawab
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-forest-950 font-extrabold px-6 h-12 rounded-2xl shadow-lg shadow-amber-400/10 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 border border-amber-400/35 relative overflow-hidden group"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                <Phone className="w-4 h-4 fill-current stroke-none" />
                Hubungi WhatsApp
              </a>
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 bg-[#FACC15] hover:bg-[#FDE047] text-forest-950 text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-md border border-amber-400/20"
              >
                <span>WhatsApp</span>
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-forest-50 text-forest-700 hover:bg-forest-100 transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-canvas border-t border-forest-100/30 px-4 pt-4 pb-6 space-y-2.5 shadow-inner"
            >
              <a
                href="#kenapa"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all"
              >
                🏔️ Mengapa Harus Private Trip?
              </a>
              <a
                href="#destinasi"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all"
              >
                ⛺ 4 Pilihan Gunung Indah
              </a>
              <a
                href="#kalkulator"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all"
              >
                🧮 Kalkulator Estimasi Harga
              </a>
              <a
                href="#pemandu"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all"
              >
                🧗‍♂️ Temukan Pemandu Handal
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3.5 rounded-2xl bg-white/60 text-forest-900 font-bold text-sm border border-forest-500/5 hover:bg-forest-50 transition-all"
              >
                ❓ Tanya Jawab FAQ
              </a>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#FACC15] text-forest-950 font-extrabold py-4 rounded-2xl text-center shadow border border-amber-400/20"
                >
                  <Phone className="w-4.5 h-4.5 fill-current stroke-none" />
                  Hubungi via WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ========================================================= */}
      {/* 2. HERO SECTION (MAGAZINE-STYLE & FLOATING STATS)          */}
      {/* ========================================================= */}
      <header className="relative overflow-hidden py-16 lg:py-28 px-4 sm:px-6 lg:px-8">

        {/* Soft Organic Decorative Background shapes */}
        <div className="absolute top-1/4 -left-48 w-[400px] h-[400px] bg-forest-100/50 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-10 -right-48 w-[400px] h-[400px] bg-terracotta-100/40 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-center">

            {/* Left Column: Bold Editorial Text */}
            <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">

              {/* Floating stats badges */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6"
              >
                <span className="inline-flex items-center gap-1 bg-terracotta-50 text-terracotta-600 font-extrabold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-xl shadow-sm border border-terracotta-100">
                  ⭐ 4.9/5 RATING TERBAIK
                </span>
                <span className="inline-flex items-center gap-1 bg-forest-50 text-forest-700 font-extrabold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-xl shadow-sm border border-forest-100">
                  💯 100+ PRIVATE TRIP
                </span>
                <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 font-extrabold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-xl shadow-sm border border-amber-200">
                  🛡️ LISENSI K3 & SAR
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-forest-900 leading-[1.08] mb-6"
              >
                Petualangan Privat Mewah di{" "}
                <span className="bg-gradient-to-r from-forest-900 via-forest-600 to-terracotta-500 bg-clip-text text-transparent">
                  Jawa Tengah
                </span>{" "}
                yang Menakjubkan!
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg md:text-xl font-medium text-forest-800/90 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
              >
                <strong className="text-terracotta-600 font-bold bg-amber-100 px-2 py-0.5 rounded-lg shadow-sm border border-amber-200/40">
                  100% Khusus Private Trip (1-4 Peserta)
                </strong>{" "}
                Pendakian super santai dengan tenda lapang mewah, kasur tiup empuk, serta masakan hangat segar di puncak. Naik gunung tanpa capek memikirkan logistik ribet.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-forest-950 font-extrabold text-lg px-8 py-4.5 rounded-2xl border border-amber-400/20 shadow-2xl shadow-amber-400/20 hover:shadow-amber-400/35 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                  <Phone className="w-5 h-5 fill-current stroke-none" />
                  Tanya Jadwal Kosong
                </a>
                <a
                  href="#destinasi"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest-100 hover:bg-forest-200 active:bg-forest-300 text-forest-900 font-extrabold text-lg px-8 py-4.5 rounded-2xl shadow-sm hover:shadow transition-all"
                >
                  Pilih Gunung 🏔
                </a>
              </motion.div>

              {/* Horizontal Key Specs Labels */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-12 flex flex-wrap justify-center lg:justify-start items-center gap-y-3.5 gap-x-6 text-xs font-bold text-forest-800"
              >
                <div className="flex items-center gap-2 bg-forest-50 px-3.5 py-2 rounded-full border border-forest-100/50">
                  <Check className="w-4.5 h-4.5 text-forest-600 shrink-0" />
                  <span>Keluarga / Kelompok Kecil</span>
                </div>
                <div className="flex items-center gap-2 bg-forest-50 px-3.5 py-2 rounded-full border border-forest-100/50">
                  <Check className="w-4.5 h-4.5 text-forest-600 shrink-0" />
                  <span>Kasur Tiup proper & Tenda Lapang</span>
                </div>
                <div className="flex items-center gap-2 bg-forest-50 px-3.5 py-2 rounded-full border border-forest-100/50">
                  <Check className="w-4.5 h-4.5 text-forest-600 shrink-0" />
                  <span>Bawa Badan Saja (Tangan Kosong)</span>
                </div>
              </motion.div>

            </div>

            {/* Right Column: Hero Visual Stacked Image Representation */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-forest-900/10 to-transparent rounded-[40px] -rotate-3 scale-105 -z-10"></div>

              <div className="relative bg-white rounded-[32px] border-4 border-white shadow-2xl p-4 overflow-hidden transform hover:rotate-1 hover:scale-[1.01] transition-all duration-500">
                <img
                  src="/images/gunung-gunung-indonesia.jpg"
                  alt="Private Trip Mountain Adventure Jawa Tengah"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-[450px] object-cover rounded-2xl"
                />

                {/* Overlapping Floating Banner card on visual */}
                <div className="absolute bottom-8 left-6 right-6 glass-panel rounded-2xl p-5 shadow-2xl border border-white/60">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-forest-900 to-forest-750 text-white flex items-center justify-center text-xl shrink-0 font-bold shadow-md">
                      🏕️
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-forest-950">Asyik, Hangat & Nyaman</h4>
                      <p className="text-xs font-semibold text-forest-850 mt-1 leading-relaxed">
                        Tenda isi 4 diisi berdua, matras tebal empuk, bantal tiup, dan sajian kuliner restoratif koki gunung siap menunggumu.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* 3. MENGAPA MEMILIH KAMI SECTION                            */}
      {/* ========================================================= */}
      <section id="kenapa" className="py-24 bg-white border-y border-forest-100/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section title header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100/60">
              Kenyamanan & Keistimewaan
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">
              Mengapa Harus Private Trip Bersama Kami?
            </h2>
            <p className="text-base sm:text-lg text-forest-800/85 font-medium leading-relaxed">
              Kami mendesain pendakian yang santai dengan pelayanan premium, mengutamakan keselamatan dan pengalaman gembira tanpa pusing memikirkan logistik ribet.
            </p>
          </div>

          {/* Grid Layout of 3 Columns */}
          <div className="grid md:grid-cols-3 gap-8">
            {BENEFITS.map((benefit, i) => (
              <div
                key={i}
                className="bg-canvas/50 p-8 rounded-[32px] border border-forest-100/40 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group hover:-translate-y-1.5 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-2 h-full bg-forest-500 group-hover:w-3 transition-all"></div>
                <div className="w-16 h-16 bg-white text-zinc-900 rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all">
                  {i === 0 ? "✨" : i === 1 ? "⛺" : "🗓️"}
                </div>
                <h3 className="text-2xl font-extrabold text-forest-900 mb-4">{benefit.title}</h3>
                <p className="text-forest-800 leading-relaxed text-sm font-semibold">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. DESTINASI GUNUNG SECTION (GRID & MOUNTAIN EXPLORER)     */}
      {/* ========================================================= */}
      <section id="destinasi" className="py-24 bg-forest-50/20 border-b border-forest-100/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">
              Pilihan Puncak Jawa Tengah
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">
              4 Pilihan Gunung Terindah & Eksotis
            </h2>
            <p className="text-base sm:text-lg text-forest-800/85 font-medium leading-relaxed">
              Tinggal pilih gunung impianmu! Dari jalur santai yang paling ramah pemula hingga jalur ekspedisi legendaris berlatar lautan awan yang spektakuler.
            </p>
          </div>

          {/* Mountains Responsive Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {MOUNTAINS.map((mountain) => (
              <div
                key={mountain.id}
                onClick={() => setSelectedMountain(mountain.id)}
                className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 group active:scale-[0.99] cursor-pointer ${selectedMountain === mountain.id
                  ? "border-forest-600 ring-4 ring-forest-500/10 shadow-lg"
                  : "border-forest-100/60 shadow-sm"
                  }`}
              >
                <div>
                  {/* Aspect Ratio 4:3 Image */}
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={mountain.image}
                      alt={mountain.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-forest-900 text-white font-extrabold text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-md border border-white/10">
                      {mountain.badge}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 font-bold mb-2">
                      <span className="flex items-center gap-1">📍 {mountain.location}</span>
                      <span className="bg-forest-50 text-forest-700 font-extrabold px-2.5 py-0.5 rounded-lg border border-forest-100">
                        {mountain.elevation}
                      </span>
                    </div>

                    <h3 className="text-2xl font-extrabold text-forest-900 flex items-center gap-2">
                      {mountain.name}
                      <span className="text-xl">{mountain.emoji}</span>
                    </h3>

                    <p className="text-forest-800 text-xs font-semibold leading-relaxed mt-3">
                      {mountain.description}
                    </p>

                    {/* Features checklist inside card */}
                    <div className="mt-5 space-y-2 pt-4 border-t border-forest-50">
                      {mountain.facilities.map((fac, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-[11px] font-bold text-forest-900">
                          <span className="text-forest-500">✔</span>
                          <span>{fac}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Button triggers default template */}
                <div className="p-6 pt-0">
                  <div className="w-full text-center bg-forest-50 group-hover:bg-forest-900 group-hover:text-white text-forest-800 text-xs font-extrabold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 border border-forest-150">
                    <span>Lihat Detail Rute</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* ========================================================= */}
          {/* INTERACTIVE SHOWCASE PANEL (MOUNTAIN EXPLORER DETAILS)    */}
          {/* ========================================================= */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedMountain}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-[32px] border border-forest-100/60 p-6 sm:p-10 shadow-xl overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-forest-50 rounded-full blur-3xl -z-10"></div>

              <div className="grid lg:grid-cols-12 gap-10 items-center">

                {/* Left side: Detailed info, Itinerary & Specs */}
                <div className="lg:col-span-7">

                  {/* Badge & Title */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-forest-900 text-white font-extrabold text-[10px] tracking-wider uppercase px-3 py-1 rounded-xl shadow-sm">
                      {activeMountain.badge}
                    </span>
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-xl border ${activeMountain.difficultyColor}`}>
                      {activeMountain.difficulty}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-extrabold text-forest-900 flex items-center gap-2 mb-3">
                    Detail Itinerary {activeMountain.name} {activeMountain.emoji}
                  </h3>

                  <p className="text-sm font-semibold text-forest-800 leading-relaxed mb-6">
                    {activeMountain.description}
                  </p>

                  {/* Difficulty Meter */}
                  <div className="mb-6 bg-forest-50/60 p-4 rounded-2xl border border-forest-100">
                    <div className="flex justify-between items-center text-xs font-bold text-forest-900 mb-2">
                      <span>Tingkat Kesulitan Jalur</span>
                      <span className="text-terracotta-600">{activeMountain.difficultyMeter} / 5</span>
                    </div>
                    <div className="w-full bg-forest-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-forest-500 to-terracotta-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(activeMountain.difficultyMeter / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Key Stats Grid */}
                  <div className="grid sm:grid-cols-3 gap-4 mb-8">
                    {activeMountain.stats.map((st, sIdx) => (
                      <div key={sIdx} className="bg-canvas p-4 rounded-2xl border border-forest-100/50 shadow-sm text-center">
                        <span className="block text-[10px] font-bold text-forest-600 uppercase tracking-wider mb-1">{st.label}</span>
                        <span className="text-sm font-extrabold text-forest-950">{st.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Dynamic Timeline Itinerary */}
                  <h4 className="text-base font-extrabold text-forest-950 mb-4 flex items-center gap-2">
                    <span>🗓</span> Susunan Agenda Pendakian (Itinerary)
                  </h4>
                  <div className="relative border-l border-forest-200/80 ml-3.5 pl-6 space-y-6 mb-8">
                    {activeMountain.itinerary.map((iti, idx) => (
                      <div key={idx} className="relative">
                        {/* Dot indicator */}
                        <span className="absolute -left-[31px] top-1 bg-forest-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold border-4 border-white shadow">
                          {idx + 1}
                        </span>
                        <h5 className="text-sm font-extrabold text-forest-950">{iti.day}</h5>
                        <p className="text-xs text-forest-850 font-semibold mt-1 leading-relaxed">
                          {iti.activity}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Actions inside Detail showcase */}
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        `Halo badung gunung! Saya mau booking slot Private Trip untuk Gunung ${activeMountain.name}. Mohon info jadwal kosongnya.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto text-center bg-forest-900 hover:bg-forest-800 text-white text-sm font-extrabold px-8 py-4.5 rounded-2xl shadow-lg shadow-forest-950/15 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                    >
                      <Phone className="w-4 h-4 fill-current stroke-none" />
                      Pesan Trip {activeMountain.name} Sekarang
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a
                      href="#kalkulator"
                      onClick={() => setCalcMountainId(activeMountain.id)}
                      className="w-full sm:w-auto text-center bg-forest-50 hover:bg-forest-100 text-forest-800 text-sm font-bold px-8 py-4.5 rounded-2xl border border-forest-200 transition-all duration-300"
                    >
                      Hitung Biaya Group Pilihan 🧮
                    </a>
                  </div>

                </div>

                {/* Right side: Showcase photo with beautiful layout */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-[28px] overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] sm:aspect-square lg:aspect-[3/4]">
                    <img
                      src={activeMountain.image}
                      alt={activeMountain.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent flex flex-col justify-end p-6">
                      <span className="text-white/80 font-bold text-xs uppercase tracking-wider mb-0.5">ESTIMASI KETINGGIAN</span>
                      <h4 className="text-3xl font-extrabold text-white leading-tight flex items-baseline gap-2">
                        {activeMountain.elevation}
                        <span className="text-xs font-semibold text-[#FACC15]">MDPL</span>
                      </h4>
                      <p className="text-xs text-forest-100 font-semibold mt-2">
                        "Setiap puncak memiliki cerita dan keindahannya masing-masing. Siapkan dirimu bersama Badung Gunung."
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. TRIP PRICE & PACKAGE CALCULATOR SECTION (NEW FEATURE)   */}
      {/* ========================================================= */}
      <section id="kalkulator" className="py-24 bg-white border-b border-forest-100/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">
              Widget Kalkulator Cerdas
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">
              Kalkulator Private Trip Mandiri
            </h2>
            <p className="text-base sm:text-lg text-forest-800/85 font-medium">
              Transparan dan instan! Kami 100% khusus menyediakan layanan Private Trip (tidak digabung dengan rombongan asing). Tentukan destinasi gunung, tingkat kenyamanan, dan kuota kelompok privat Anda.
            </p>
          </div>

          <div className="max-w-5xl mx-auto bg-canvas rounded-[36px] border border-forest-100/60 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-terracotta-50 rounded-full blur-3xl -z-10"></div>

            <div className="grid lg:grid-cols-12 gap-10 items-stretch">

              {/* Left Side: Controls & Inputs */}
              <div className="lg:col-span-6 flex flex-col justify-between">

                <div>
                  <h3 className="text-2xl font-extrabold text-forest-900 mb-6 flex items-center gap-2">
                    <Calculator className="w-6 h-6 text-terracotta-500" />
                    Pilih Kustomisasi Trip Anda
                  </h3>

                  {/* 1. Pilih Gunung */}
                  <div className="mb-6">
                    <label className="block text-xs uppercase font-extrabold text-forest-650 tracking-wider mb-2.5">
                      1. Pilih Destinasi Gunung
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {MOUNTAINS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setCalcMountainId(m.id)}
                          className={`px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all border ${calcMountainId === m.id
                            ? "bg-forest-900 text-white border-forest-900 shadow-md"
                            : "bg-white text-forest-800 border-forest-100 hover:bg-forest-50"
                            }`}
                        >
                          <span className="block text-[9px] opacity-70 mb-0.5">{m.location}</span>
                          <span className="flex items-center gap-1 text-sm font-extrabold">
                            {m.emoji} {m.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Jenis Layanan Eksklusif */}
                  <div className="mb-6">
                    <label className="block text-xs uppercase font-extrabold text-forest-650 tracking-wider mb-2.5">
                      2. Layanan Terpasang (Strictly Private)
                    </label>
                    <div className="bg-forest-900 text-white p-5 rounded-2xl border border-forest-950/20 shadow-md">
                      <span className="flex items-center gap-1.5 font-extrabold text-sm mb-1 text-amber-300">
                        👑 Premium Private Adventure
                      </span>
                      <span className="block text-[10.5px] font-semibold opacity-90 leading-relaxed">
                        Layanan mewah & all-inclusive: Kasur tiup empuk, bantal, koki khusus puncak (sajian steak & hidangan hangat), dokumentasi kamera & drone, serta porter yang membawa semua barang pribadi Anda.
                      </span>
                    </div>
                  </div>

                  {/* 3. Jumlah Peserta */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2.5">
                      <label className="text-xs uppercase font-extrabold text-forest-650 tracking-wider">
                        3. Jumlah Peserta Kelompok Privat
                      </label>
                      <span className="text-[10px] font-bold text-terracotta-600 bg-terracotta-50 border border-terracotta-100 px-2 py-0.5 rounded-lg">
                        Maksimal 4 Orang
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setCalcParticipants(num)}
                          className={`flex-1 py-3 rounded-2xl text-sm font-extrabold transition-all border ${calcParticipants === num
                            ? "bg-forest-900 text-white border-forest-900 shadow-md"
                            : "bg-white text-forest-850 border-forest-100 hover:bg-forest-50"
                            }`}
                        >
                          {num} Orang {num >= 3 && <span className="text-[9px] block font-bold text-emerald-500">Diskon</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-forest-100/50 p-4 rounded-2xl border border-forest-150 text-[11px] font-bold text-forest-900 leading-relaxed flex gap-2">
                  <Info className="w-5 h-5 text-forest-600 shrink-0 mt-0.5" />
                  <span>
                    *Sifat pendakian strictly PRIVATE. Kelompok Anda TIDAK akan digabungkan dengan orang asing demi privasi penuh & ritme jalan yang santai.
                  </span>
                </div>

              </div>

              {/* Right Side: Total Price Breakdown & Included Services */}
              <div className="lg:col-span-6 bg-white rounded-3xl border border-forest-100/60 p-6 sm:p-8 flex flex-col justify-between shadow-lg">

                <div>
                  <span className="text-[10px] font-extrabold tracking-widest text-zinc-450 uppercase block mb-1">Estimasi Per Orang (100% Private Trip)</span>
                  <div className="flex items-baseline gap-1.5 mb-6">
                    <span className="text-4xl sm:text-5xl font-extrabold text-forest-900 tracking-tight">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(computedPrice)}
                    </span>
                    <span className="text-xs font-bold text-zinc-500">/ Orang</span>
                  </div>

                  <h4 className="text-xs uppercase font-extrabold text-forest-650 tracking-wider mb-4 border-b border-forest-50 pb-2">
                    Fasilitas Istimewa Yang Didapatkan:
                  </h4>

                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                      <ShieldCheck className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        Pemandu Eksklusif berlisensi K3 & SAR
                        <span className="block text-[10px] text-zinc-400 font-semibold mt-0.5">Min. 2 pemandu mengawal ketat perjalanan</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                      <Tent className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        Camp Kenyamanan Tinggi
                        <span className="block text-[10px] text-zinc-400 font-semibold mt-0.5">
                          Tenda isi 4 untuk {calcParticipants === 1 ? "1" : "2"} orang, Kasur tiup double-layer + bantal
                        </span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                      <ChefHat className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        Sajian Kuliner Gunung Istimewa
                        <span className="block text-[10px] text-zinc-400 font-semibold mt-0.5">
                          Kuliner premium steak hangat, sup iga sapi, buah segar di puncak
                        </span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                      <Camera className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        Dokumentasi Sinematik Premium
                        <span className="block text-[10px] text-zinc-400 font-semibold mt-0.5">Pilot Drone profesional & Kamera Mirrorless premium (stok konten sosial media)</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs font-bold text-forest-900">
                      <Award className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        Bawa Badan Saja (Tangan Kosong)
                        <span className="block text-[10px] text-zinc-400 font-semibold mt-0.5">Peralatan pribadi Anda dibawakan oleh Porter khusus (anti capek)</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <a
                  href={calculatorWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center w-full bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-forest-950 text-sm font-extrabold py-4 px-6 rounded-2xl shadow-xl shadow-amber-400/10 hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 border border-amber-400/25 transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                  Amankan Slot & Booking via WhatsApp 🚀
                </a>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. PROFIL PEMANDU SECTION                                  */}
      {/* ========================================================= */}
      <section id="pemandu" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">
              Teman Seperjalanan
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">
              Kenalan Dengan Teman Nanjak-mu!
            </h2>
            <p className="text-base sm:text-lg text-forest-800/85 font-medium leading-relaxed">
              Dua pemandu bersertifikasi yang ceria, humoris, dan berdedikasi tinggi untuk menjaga keselamatan serta kebahagiaan kamu di gunung.
            </p>
          </div>

          {/* Guides grid (2 columns) */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {GUIDES.map((guide, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[32px] border border-forest-100/60 p-6 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left relative overflow-hidden group"
              >
                {/* Accent line */}
                <div className={`absolute top-0 left-0 w-2 h-full ${idx === 0 ? "bg-terracotta-500" : "bg-forest-500"}`}></div>

                {/* Image Avatar */}
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 bg-gradient-to-tr from-forest-700 to-terracotta-500 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <img
                    src={guide.avatar}
                    alt={guide.name}
                    referrerPolicy="no-referrer"
                    className="relative w-28 h-28 object-cover rounded-full border-4 border-canvas shadow-md group-hover:scale-103 transition-transform"
                  />
                  <span className="absolute bottom-1 right-1 bg-[#FACC15] w-7 h-7 flex items-center justify-center rounded-full border border-white text-sm shadow">
                    {guide.emoji}
                  </span>
                </div>

                {/* Bio & specialties */}
                <div>
                  <span className={`text-[10px] tracking-wider uppercase font-extrabold px-3.5 py-1.5 rounded-xl border ${idx === 0
                    ? "bg-terracotta-50 text-terracotta-600 border-terracotta-100"
                    : "bg-forest-50 text-forest-700 border-forest-100"
                    }`}>
                    {idx === 0 ? "Lead Guide" : "Co-Guide & Chief Logistik"}
                  </span>

                  <h3 className="text-2xl font-extrabold text-forest-900 mt-4">{guide.name}</h3>
                  <p className="text-xs font-bold text-forest-600 uppercase mt-0.5 tracking-wide">{guide.role}</p>

                  <p className="text-forest-800 text-xs font-semibold leading-relaxed mt-4">
                    {guide.bio}
                  </p>

                  {/* Specialties List */}
                  <div className="mt-5 flex flex-wrap gap-2 justify-center sm:justify-start">
                    {guide.specialties.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="bg-canvas text-forest-900 font-bold text-[10px] sm:text-[11px] px-3.5 py-1.5 rounded-xl border border-forest-100/40 shadow-sm"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. TESTIMONIALS & OUTDOOR GALLERY SECTION (NEW VISUAL)     */}
      {/* ========================================================= */}
      <section className="py-24 bg-forest-50/20 border-y border-forest-100/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">
              Dokumentasi & Kenangan Indah
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">
              Galeri Senyuman di Puncak Tinggi
            </h2>
            <p className="text-base sm:text-lg text-forest-800/85 font-medium">
              Setiap senyuman, tawa, dan kepuasan pelanggan adalah motivasi terbesar kami untuk terus menyajikan layanan kenyamanan terbaik di alam bebas.
            </p>
          </div>

          {/* Stacked Outdoor Memories Masonry Layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <img src="/images/prau.jpg" className="w-full h-full object-cover" alt="Hiker memory Prau" />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-forest-900">⛺ Bukit Teletubbies</div>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 md:translate-y-6">
              <img src="/images/merbabu.jpg" className="w-full h-full object-cover" alt="Hiker memory Merbabu" />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-forest-900">🌾 Sabana Merbabu</div>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <img src="/images/sindoro.jpg" className="w-full h-full object-cover" alt="Hiker memory Sindoro" />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-forest-900">🌋 Kawah Aktif Sindoro</div>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 md:translate-y-6">
              <img src="/images/sumbing.jpg" className="w-full h-full object-cover" alt="Hiker memory Sumbing" />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-forest-900">👑 Tebing Puncak Sumbing</div>
            </div>
          </div>

          {/* Testimonial Quote blocks */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-8">
            <div className="bg-white p-8 rounded-3xl border border-forest-100 shadow-sm relative">
              <span className="text-6xl text-forest-200 absolute top-2 right-4 font-serif leading-none">“</span>
              <p className="text-xs font-semibold text-forest-800 leading-relaxed relative z-10">
                "Pengalaman mendaki Gunung Merbabu yang luar biasa nyaman. Saya tadinya ragu karena belum pernah naik gunung di atas 3000m, tapi ritme jalan yang disiapkan Mas Ammas sangat santai dan tidak melelahkan. Makan malam di tenda mewah Pos 3 terasa seperti makan di restoran mewah. Sangat direkomendasikan!"
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-100 flex items-center justify-center font-extrabold text-xs text-forest-700">AN</div>
                <div>
                  <h5 className="text-xs font-extrabold text-forest-950">Adit Nugroho</h5>
                  <p className="text-[10px] text-zinc-400 font-semibold">Private Trip Merbabu - Jakarta</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-forest-100 shadow-sm relative">
              <span className="text-6xl text-forest-200 absolute top-2 right-4 font-serif leading-none">“</span>
              <p className="text-xs font-semibold text-forest-800 leading-relaxed relative z-10">
                "Terima kasih Badung Gunung! Anak dan istri saya sangat senang saat camping di Gunung Prau. Tenda besar diisi bertiga sangat leluasa, kasur tiupnya tebal dan empuk sekali sehingga kami tidur dengan hangat. Mas Ihza juga sibuk mengambilkan stok foto dan video drone kami untuk sosmed. Best trip ever!"
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-100 flex items-center justify-center font-extrabold text-xs text-forest-700">FP</div>
                <div>
                  <h5 className="text-xs font-extrabold text-forest-950">Fandy Pratama</h5>
                  <p className="text-[10px] text-zinc-400 font-semibold">Private Family Trip Prau - Solo</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. FAQ ACCORDION SECTION (NEW FEATURE)                     */}
      {/* ========================================================= */}
      <section id="faq" className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold text-forest-700 tracking-widest uppercase bg-forest-50 px-4 py-2 rounded-full border border-forest-100">
              Pertanyaan Sering Diajukan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-forest-900 mt-5 mb-5 tracking-tight">
              Tanya Jawab Seputar Pendakian (FAQ)
            </h2>
            <p className="text-sm font-semibold text-forest-800">
              Kami merangkum beberapa hal penting yang sering ditanyakan calon pendaki untuk memudahkan pemahaman persiapan petualangan Anda.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, fIdx) => {
              const isOpen = openFaqIndex === fIdx;
              return (
                <div
                  key={fIdx}
                  className="bg-canvas rounded-2xl border border-forest-100 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 text-forest-950 font-extrabold text-sm sm:text-base hover:bg-forest-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronRight className={`w-5 h-5 text-forest-600 shrink-0 transform transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-xs sm:text-sm font-semibold text-forest-800 leading-relaxed border-t border-forest-100/50 bg-white/50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. FLOATING ACTION BUTTON (FAB)                           */}
      {/* ========================================================= */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-extrabold p-3 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 group border border-white/20"
        title="Tanya kami langsung di WhatsApp"
      >
        <svg className="w-7 h-7 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.66.983 3.483 1.502 5.35 1.503 5.489.004 9.954-4.46 9.958-9.954.002-2.661-1.034-5.163-2.919-7.05-1.884-1.889-4.387-2.93-7.051-2.932-5.492 0-9.958 4.464-9.962 9.957-.001 1.933.502 3.82 1.458 5.49L1.879 21.08l4.768-1.926z" />
        </svg>
        <span className="hidden sm:inline text-sm font-extrabold">Online Chat</span>
      </a>

      {/* ========================================================= */}
      {/* 10. FINAL CALL TO ACTION BLOCK                             */}
      {/* ========================================================= */}
      <section className="py-16 px-4 bg-white relative">
        <div className="max-w-6xl mx-auto bg-gradient-to-tr from-forest-900 to-forest-800 rounded-[40px] p-8 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl border border-forest-950/10">
          <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-block bg-terracotta-500 text-white font-extrabold text-[10px] tracking-widest uppercase px-4 py-2 rounded-full mb-6 shadow-sm border border-terracotta-600/30">
              EXCLUSIVE & FLEXIBLE SCHEDULE
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 tracking-tight leading-tight">Yuk Amankan Jadwal Private Trip-mu Sekarang!</h3>
            <p className="text-sm sm:text-base font-medium text-forest-100/90 mb-8 leading-relaxed">
              Karena kami mengutamakan kenyamanan maksimal dengan perhatian penuh, pemandu kami hanya melayani <strong>maksimal 1 kelompok pendaftaran saja di setiap akhir pekan</strong>. Jangan tunda kebahagiaanmu bersama keluarga atau sahabat terdekat!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-forest-950 text-lg font-extrabold px-10 py-5 rounded-2xl shadow-2xl shadow-amber-400/10 hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 border border-amber-400/25 transition-all duration-300 relative overflow-hidden group"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                <Phone className="w-5 h-5 fill-current stroke-none" />
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 11. FOOTER SECTION                                         */}
      {/* ========================================================= */}
      <footer className="bg-forest-950 text-white pt-16 pb-24 md:pb-16 text-center relative border-t border-forest-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-4xl mb-4 text-center animate-bounce">🏕️</div>
          <h3 className="text-2xl font-extrabold tracking-tight text-white">badung gunung Private Trip</h3>
          <p className="text-xs sm:text-sm text-forest-200/90 font-medium max-w-lg mx-auto mt-3 leading-relaxed">
            Penyedia Jasa Pendakian Gunung Khusus Privat Terpercaya di Jawa Tengah. Kenyamanan, tawa kebersamaan, dan kepulangan dengan selamat adalah prioritas tertinggi kami.
          </p>

          <div className="my-10 border-t border-forest-800/30 max-w-xs mx-auto"></div>

          {/* Nature conservation warning message */}
          <div className="inline-flex items-center gap-2.5 bg-zinc-950/60 text-emerald-350 text-xs font-bold px-6 py-3 rounded-full border border-forest-900/60 max-w-lg mx-auto shadow-inner">
            <span>🍃</span>
            <span>"Bawa pulang sampahmu, tinggalkan hanya jejak kaki terbaikmu di puncak tinggi."</span>
          </div>

          <p className="text-[10px] text-forest-400 font-bold mt-12">
            &copy; 2026 badung gunung Private. Semua Hak Cipta Dilindungi. <br className="sm:hidden" /> Dirancang khusus dengan penuh kebahagiaan untuk petualanganmu.
          </p>
        </div>
      </footer>

    </div>
  );
}
