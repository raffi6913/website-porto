# Portofolio Pribadi — M. Raffi Rizky Afrido

Website portofolio profesional bergaya **Formal, Minimalist, Modern, Professional** yang dibangun dengan **React 18** dan **Tailwind CSS**.

## Cara Mengisi Foto Asli & Memperbarui Data

1. **Tambahkan foto asli Anda ke folder `assets/`:**
   Foto profil dan dokumentasi kegiatan sengaja dikosongkan terlebih dahulu agar Anda dapat memasukkan foto asli Anda sendiri.
   - Letakkan foto ke folder `assets/` (misalnya `assets/hero-profile.jpg`, `assets/exp-dinas-pu.jpg`, dll.).
   - Buka [`src/data/portfolioData.js`](src/data/portfolioData.js) dan isi properti `heroImage` atau `image` dengan path file tersebut.
   - Website otomatis mengganti kotak placeholder menjadi foto Anda.

2. **Perbarui teks, tahun pelaksanaan, email, atau WhatsApp:**
   Semua konten tersimpan rapi di [`src/data/portfolioData.js`](src/data/portfolioData.js).
   - Isi `profile.email` dan `profile.whatsapp` jika sudah siap ditampilkan.
   - Perbarui `[Tahun Pelaksanaan]` atau `[Lokasi Pelaksanaan]` pada bagian `experienceGroups`.

## Struktur Folder

```text
raffi-geomatics-portfolio/
├── index.html                  # Entry HTML, metadata SEO/Open Graph, Tailwind & React
├── assets/                     # Folder kosong siap diisi foto dokumentasi asli Anda
│   └── README.txt
├── src/
│   ├── data/
│   │   └── portfolioData.js    # Satu pusat data portofolio (EDIT DI SINI)
│   └── App.jsx                 # Komponen React & layout Tailwind CSS
└── README.md
```
