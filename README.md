# ⛺ Badung Gunung - Premium Private Trip Landing Page

[![Vite Build](https://img.shields.io/badge/Vite-v6.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-v18.x-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-v5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Badung Gunung** adalah aplikasi *landing page* interaktif dan premium yang dirancang khusus untuk memasarkan layanan **100% Private Trip** pendakian gunung di Jawa Tengah (Prau, Merbabu, Sindoro, Sumbing). Landing page ini dibuat dengan estetika alam modern, performa tinggi, dan dilengkapi fitur-fitur interaktif kelas atas untuk memaksimalkan konversi calon pelanggan Anda.

---

## 🌟 Fitur Utama & Keunggulan

### 1. Desain Estetika Premium (Adventure & Nature Theme)
*   **Palette Warna Harmonis**: Menggunakan warna alam terkurasi seperti *Forest Green* (keindahan hutan), *Terracotta Orange* (semangat petualangan), dan *Organic Canvas* (latar belakang lembut) untuk memberikan impresi visual mewah.
*   **Micro-Animations & Glassmorphism**: Hover effect responsif, kartu melayang dengan blur halus (`.glass-panel`), dan transisi dinamis bertenaga Framer Motion.
*   **Zero Placeholders**: Terintegrasi langsung dengan aset gambar lokal fisik berkualitas tinggi di folder `/public/images/`.

### 2. Penegasan Layanan Eksklusif "100% Private Trip"
*   Seluruh alur komunikasi copywriting difokuskan untuk mengedukasi pengunjung tentang kelebihan Private Trip (privasi penuh, keamanan ekstra, dan ritme berjalan santai).
*   Bebas dari opsi Open Trip / Trip Gabungan asing demi menjamin eksklusivitas.

### 3. Mountain Explorer Showcase
*   Peta rute dan informasi detail interaktif 3D-feel untuk 4 puncak legendaris: **Gunung Prau ⛺**, **Gunung Merbabu 🌾**, **Gunung Sindoro 🌋**, dan **Gunung Sumbing 👑**.
*   Menampilkan data elevasi MDPL, tingkat kesulitan, visualisasi foto lokal, estimasi waktu tempuh, kondisi jalur, serta susunan agenda (*itinerary*) hari-demi-hari secara dinamis.

### 4. Kalkulator Private Trip Mandiri (Live Calculator)
*   **Kalkulasi Instan**: Calon pelanggan dapat memilih destinasi gunung, tingkat kenyamanan paket (**Standard Proper** vs **Premium Luxury**), dan jumlah peserta privat (1 hingga 4 orang).
*   **Diskon Dinamis Rombongan**: Otomatis mendeteksi dan memotong harga (diskon 5% untuk 3 orang, 10% untuk 4 orang) secara live.
*   **CTA Terintegrasi WhatsApp**: Tombol pemesanan otomatis menyusun pesan detail pesanan (nama gunung, tipe paket, jumlah peserta, dan estimasi biaya per orang) untuk dikirim langsung ke admin WhatsApp Badung Gunung.

### 5. Sistem Ekspor Halaman Mandiri (Offline Ready)
*   Dilengkapi mesin pembuat berkas HTML tunggal terintegrasi (`src/htmlTemplate.ts`) yang menghasilkan halaman web murni **Vanilla JavaScript** tanpa dependensi eksternal.
*   Dikonfigurasi dengan tautan gambar relatif sehingga file HTML yang diekspor dapat dibuka secara lokal/offline sepenuhnya ketika diletakkan berdampingan dengan folder `images/`.

---

## 🛠️ Teknologi yang Digunakan

*   **Core**: React 18, TypeScript, HTML5, Vanilla CSS
*   **Styling**: Tailwind CSS (melalui kelas utilitas Vite)
*   **Ikon & Ilustrasi**: Lucide React
*   **Animasi**: Framer Motion (`motion/react`)
*   **Bundler & Dev Server**: Vite

---

## 🚀 Cara Menjalankan Project Secara Lokal

### Prasyarat
Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) di perangkat Anda.

### 1. Kloning Repositori
```bash
git clone https://github.com/ihza-ananda-rachman/badung-gunung-private.git
cd badung-gunung-private
```

### 2. Instal Dependensi
```bash
npm install
```

### 3. Jalankan Mode Pengembangan (Dev Server)
```bash
npm run dev
```
Buka [http://localhost:5173](http://localhost:5173) di browser Anda untuk melihat aplikasi berjalan secara langsung.

### 4. Kompilasi Produksi (Build Bundle)
Untuk membuat berkas HTML/CSS/JS yang teroptimasi, super cepat, dan siap di-hosting:
```bash
npm run build
```
Hasil build akan tersimpan di dalam folder `/dist/`.

---

## 👤 Pengembang & Kontak

Proyek ini dikembangkan dan dikelola dengan penuh dedikasi oleh:

*   **Nama**: Ihza Ananda Rachman
*   **Email**: [anandarachmanihza@gmail.com](mailto:anandarachmanihza@gmail.com)
*   **Jasa**: Penyedia Layanan Premium Private Trip Jawa Tengah
*   **WhatsApp**: [+62 823-2400-1971](https://wa.me/6282324001971)

Jika Anda memiliki pertanyaan seputar proyek ini, peluang kolaborasi, atau ingin memesan perjalanan kustom privat Anda sendiri, jangan ragu untuk menghubungi saya melalui email atau WhatsApp di atas!

---

## 📄 Lisensi

Proyek ini dilindungi di bawah lisensi **MIT License** - lihat file [LICENSE](LICENSE) untuk detail lebih lanjut.

---

<div align="center">
  <p><i>"Setiap puncak memiliki cerita dan keindahannya masing-masing. Jelajahi Jawa Tengah dengan kenyamanan kelas atas bersama Badung Gunung."</i></p>
  <strong>⛺ Badung Gunung - Private Adventure ⛺</strong>
</div>
