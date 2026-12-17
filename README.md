# 📖 QuranBase — Al-Qur'an Digital Web App

Aplikasi web **Al-Qur'an Digital** modern yang ringan, cepat, dan responsif. Dibangun dengan HTML, CSS, dan Vanilla JavaScript (ES6+ Modules) serta terintegrasi langsung dengan **EQuran.id API v2** untuk menyajikan teks Arab, transliterasi latin, terjemahan bahasa Indonesia, dan audio murottal.

🔗 **Live Demo:** [alquran-digital-jet.vercel.app](https://alquran-digital-jet.vercel.app)

---

## ✨ Fitur Utama

- **Daftar 114 Surah & 30 Juz:** Beralih dengan mudah antara mode tab **Surah** (dengan paginasi 15 surah/halaman) dan **Juz** (penggabungan ayat lintas surah secara paralel).
- **Pencarian Real-Time:** Cari surah berdasarkan nama latin, arti, atau nomor; serta cari juz berdasarkan nomor atau nama surah di dalamnya.
- **Audio Murottal Multi-Qari:** Putar audio *full surah* dengan kontrol *Play/Pause* kustom dan pilihan berbagai qari.
- **Navigasi Cepat (Jump to Ayat):** Fitur *dropdown* untuk melompat langsung ke ayat tertentu dengan efek *smooth scroll*.
- **Dark / Light Mode:** Otomatis mengikuti preferensi tema perangkat pengguna dan dapat diubah secara manual (tersimpan di `localStorage`).
- **Optimasi Caching:** Menyimpan *cache* data surah dan status tab aktif di `sessionStorage` untuk mempercepat pemuatan halaman dan menghemat *request* API.
- **Desain Responsif & Ergonomis:** Nyaman dibaca di layar desktop maupun *smartphone*, dilengkapi header yang menyesuaikan saat halaman digulir (*scroll*).

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** — Struktur halaman semantik & aksesibilitas (`lang="ar"`, `dir="rtl"`, `aria-label`).
- **CSS3** — Styling modern, responsif, dan dukungan variabel tema (*dark/light mode*).
- **JavaScript (ES6+ Modules)** — Logika modular, `async/await`, Fetch API, `Promise.all`, `URLSearchParams`, dan manipulasi DOM.
- **Web Storage API** — `sessionStorage` (caching data API & tab aktif) dan `localStorage` (preferensi tema).
- **EQuran.id API v2** — Sumber data resmi ayat, terjemahan, dan audio murottal (`https://equran.id/api/v2`).
- **Vercel** — Platform *deployment*.

---

## 📂 Struktur Proyek

```text
├── index.html          # Halaman utama (daftar surah & juz)
├── surah.html          # Halaman baca detail surah & juz
├── css/
│   ├── style.css       # Stylesheet & tema dark/light mode
│   ├── dark.png        # Ikon mode gelap
│   └── light.png       # Ikon mode terang
├── js/
│   ├── api.js          # Konfigurasi API EQuran.id, data juz, & caching
│   ├── home.js         # Logika pencarian, tab, dan paginasi halaman utama
│   ├── surah.js        # Logika render ayat, navigasi juz/surah, & audio player
│   └── theme.js        # Logika toggle dark/light mode
└── README.md           # Dokumentasi proyek

```

## 🚀 Cara Menjalankan secara Lokal
Karena proyek ini menggunakan ES6 Modules (import/export), jalankan melalui local server (bukan membuka file HTML secara langsung):

Unduh atau clone repositori ini:
```
git clone <url-repositori-kamu>
```

Buka folder proyek di Visual Studio Code.

Gunakan ekstensi Live Server, lalu klik kanan pada index.html → Open with Live Server.

Aplikasi siap digunakan di browser.

## 🙏 Sumber Data
Data ayat, terjemahan bahasa Indonesia, dan audio murottal dalam aplikasi ini bersumber dari EQuran.id API v2.
