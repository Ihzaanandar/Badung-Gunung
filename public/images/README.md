# Folder Gambar Gunung (Mountain Images)

Simpan file gambar gunung Anda di folder ini agar dapat ditampilkan di website. 

### Rekomendasi Nama & Format File:
Untuk memudahkan penggantian gambar di website, Anda disarankan menggunakan format **JPEG** atau **PNG** dengan penamaan berikut:

1. **Gunung Prau**: `prau.jpg` (atau `prau.png`)
2. **Gunung Merbabu**: `merbabu.jpg` (atau `merbabu.png`)
3. **Gunung Sindoro**: `sindoro.jpg` (atau `sindoro.png`)
4. **Gunung Sumbing**: `sumbing.jpg` (atau `sumbing.png`)

---

### Cara Menggunakan Gambar Lokal di Website:
Setelah Anda menyimpan file gambar di folder ini (misalnya `prau.jpg`), Anda dapat mengubah sumber gambar di dalam file kode sumber:

#### 1. Pada Aplikasi React (`src/data.ts`)
Ubah nilai `image` pada masing-masing gunung menjadi path lokal. Contoh:
```typescript
{
  id: "prau",
  name: "Prau",
  // Ganti URL Unsplash lama dengan path lokal:
  image: "/images/prau.jpg", 
  ...
}
```

#### 2. Pada Template HTML Ekspor (`src/htmlTemplate.ts`)
Lakukan hal yang sama pada database `MOUNTAINS` di dalam template HTML:
```javascript
const MOUNTAINS = {
    prau: {
        name: "Gunung Prau",
        // Ganti URL Unsplash lama dengan path lokal:
        image: "images/prau.jpg", 
        ...
    }
}
```
*(Catatan: Untuk file HTML mandiri hasil ekspor, gunakan path relatif tanpa tanda garis miring di awal `images/prau.jpg` dan pastikan folder `images` berada dalam satu direktori yang sama dengan file `index.html` hasil ekspor tersebut).*
