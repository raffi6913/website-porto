/**
 * ============================================================================
 * DATA PORTOFOLIO — M. RAFFI RIZKY AFRIDO
 * ============================================================================
 * EDIT DI SINI:
 * Semua informasi identitas, pengalaman, dokumentasi, keahlian, dan kontak
 * tersimpan di satu file ini agar mudah diperbarui kapan saja.
 *
 * Cara menambahkan foto asli Anda:
 * 1. Masukkan file foto ke folder `assets/` (misal: `assets/hero-profile.jpg`).
 * 2. Isi properti `image: "assets/nama-file.jpg"` pada bagian yang sesuai.
 * 3. Jika `image` masih kosong (""), website otomatis menampilkan kotak
 *    placeholder yang rapi dan siap diganti.
 *
 * Catatan: Jangan mencantumkan IPK.
 */

window.PORTFOLIO_DATA = {
  siteMeta: {
    title: "M. Raffi Rizky Afrido | Geomatics Portfolio",
    siteName: "Portofolio Muhammad Raffi Rizky Afrido",
    description: "Geomatics Engineering | Land Surveying | GIS & Mapping",
  },

  profile: {
    fullName: "M. RAFFI RIZKY AFRIDO",
    displayName: "M. Raffi Rizky Afrido",
    brandSub: "GEOMATICS ENGINEERING PORTFOLIO",
    headline: "Hello, I'm M. Raffi Rizky Afrido.",
    educationStatus: "Mahasiswa Aktif Teknik Geomatika",
    institution: "Institut Teknologi Sumatera (ITERA)",
    location: "Bandar Lampung, Indonesia",
    interestLine: "Land Surveying · Field Measurement · Spatial Data Processing · Infrastructure",
    heroDescription:
      "An undergraduate Geomatics Engineering student at Institut Teknologi Sumatera with practical experience in surveying, field measurements, and spatial data processing. Interested in developing professional skills through real-world projects and engineering applications.",
    linkedin: "https://www.linkedin.com/in/m-raffi-rizky-afrido-441860341/",
    // EDIT DI SINI: isi email aktif Anda (biarkan "" jika belum ingin ditampilkan)
    email: "raffi6913@gmail.com",
    // EDIT DI SINI: isi nomor WhatsApp format 628xxx (biarkan "" jika belum ingin ditampilkan)
    whatsapp: "+6289503141402",
    // EDIT DI SINI: isi misalnya "assets/hero-profile.jpg" setelah menaruh foto di folder assets/
    heroImage: "assets/hero-profile.jpg",
    heroImagePlaceholder: {
      suggestedFile: "assets/hero-profile.jpg",
      label: "Foto Profil / Dokumentasi Lapangan",
      hint: "Unggah foto formal atau dokumentasi survei lapangan Anda ke folder assets/ lalu isi profile.heroImage di src/data/portfolioData.js",
    },
  },

  about: {
    title: "About Me",
    subtitle: "Background & Professional Focus",
    paragraphs: [
      "Saya adalah mahasiswa aktif Program Studi Teknik Geomatika di Institut Teknologi Sumatera (ITERA), Bandar Lampung. Selama menjalani pendidikan dan kegiatan lapangan, saya membangun pemahaman praktis mengenai tahapan pekerjaan survei—mulai dari persiapan alat, survei pendahuluan, pengambilan data di lapangan, hingga pengolahan data spasial.",
      "Saya memiliki ketertarikan kuat pada pekerjaan survei terestris, pengukuran lapangan, pemetaan topografi, pengolahan data ukur dan spasial, serta keterlibatannya dalam mendukung pekerjaan infrastruktur maupun konstruksi di lapangan.",
      "Melalui pengalaman kerja praktik, proyek pengukuran lapangan, dan survei freelance, saya terbiasa bekerja secara terstruktur, teliti, dan siap beradaptasi dalam tim maupun koordinasi langsung di lingkungan proyek profesional.",
    ],
    highlights: [
      { label: "Pendidikan", value: "Teknik Geomatika — Institut Teknologi Sumatera (ITERA)" },
      { label: "Status", value: "Mahasiswa Aktif" },
      { label: "Domisili", value: "Bandar Lampung, Indonesia" },
      { label: "Fokus Utama", value: "Survei Lapangan, Pemetaan, Pengolahan Data & Infrastruktur" },
    ],
  },

  // Pengalaman dipisahkan secara jelas antara Kerja Praktik (Magang), Pengalaman Proyek, dan Freelance
  experienceGroups: [
    {
      groupTitle: "Internship / Kerja Praktik",
      groupSubtitle: "Pengalaman magang resmi pada instansi pemerintah daerah",
      items: [
        {
          id: "exp-dinas-pu",
          number: "01",
          category: "Kerja Praktik (Magang)",
          title: "Kerja Praktik — Dinas Pekerjaan Umum Kota Bandar Lampung",
          organization: "Dinas Pekerjaan Umum Kota Bandar Lampung",
          location: "Bandar Lampung, Indonesia",
          year: "[Tahun Pelaksanaan]",
          description:
            "Mengikuti kegiatan kerja praktik di lingkungan Dinas Pekerjaan Umum Kota Bandar Lampung untuk mengenal langsung alur persiapan dan pelaksanaan survei lapangan pada pekerjaan infrastruktur.",
          responsibilities: [
            "Pengenalan dan demonstrasi penggunaan alat Waterpass untuk pengukuran beda tinggi.",
            "Persiapan kegiatan pengukuran dan pengecekan perlengkapan survei lapangan.",
            "Pelaksanaan survei pendahuluan untuk meninjau kondisi eksisting lokasi pekerjaan.",
            "Keterlibatan dalam kegiatan pendukung yang berkaitan dengan pekerjaan infrastruktur.",
          ],
          image: "",
          imagePlaceholder: {
            suggestedFile: "assets/exp-dinas-pu.jpg",
            caption: "Dokumentasi Kerja Praktik — Dinas PU Kota Bandar Lampung",
          },
        },
      ],
    },
    {
      groupTitle: "Project Experience",
      groupSubtitle: "Pengalaman keterlibatan pada proyek survei pengukuran lapangan",
      items: [
        {
          id: "exp-gudang-nelayan",
          number: "02",
          category: "Pengalaman Proyek",
          title: "Pengukuran Volume Pembangunan Gudang Nelayan",
          organization: "Proyek Pengukuran & Pemetaan Konstruksi",
          location: "Lampung Selatan, Indonesia",
          year: "[Tahun Pelaksanaan]",
          description:
            "Pelaksanaan pengukuran lapangan terestris pada area pembangunan gudang nelayan untuk mendukung kebutuhan data permukaan eksisting dan perhitungan volume pekerjaan.",
          responsibilities: [
            "Pengukuran situasi dan elevasi menggunakan Total Station.",
            "Pengambilan data koordinat dan elevasi titik ukur di lapangan.",
            "Pengolahan data hasil pengukuran lapangan ke dalam format siap analisis.",
            "Perhitungan volume pekerjaan berdasarkan data hasil pengukuran.",
          ],
          image: "",
          imagePlaceholder: {
            suggestedFile: "assets/exp-gudang-nelayan.jpg",
            caption: "Dokumentasi Pengukuran Total Station — Gudang Nelayan Lampung Selatan",
          },
        },
        {
          id: "exp-talud-sungai",
          number: "03",
          category: "Pengalaman Proyek",
          title: "Survei Normalisasi Talud Sungai",
          organization: "Proyek Survei Topografi & Infrastruktur Pengairan",
          location: "Panjang Selatan, Bandar Lampung",
          year: "[Tahun Pelaksanaan]",
          description:
            "Kegiatan survei lapangan dan pengambilan data topografi pada koridor sungai guna mendukung perencanaan dan pelaksanaan pekerjaan normalisasi talud sungai.",
          responsibilities: [
            "Pengukuran kondisi eksisting lapangan di sekitar alur dan tebing sungai.",
            "Pengambilan data topografi memanjang dan melintang area pekerjaan.",
            "Kegiatan survei lapangan untuk mendukung kebutuhan teknis normalisasi talud sungai.",
          ],
          image: "",
          imagePlaceholder: {
            suggestedFile: "assets/exp-talud-sungai.jpg",
            caption: "Dokumentasi Survei Normalisasi Talud Sungai — Panjang Selatan",
          },
        },
      ],
    },
    {
      groupTitle: "Freelance Survey",
      groupSubtitle: "Pekerjaan survei independen berdasarkan permintaan kontraktor",
      items: [
        {
          id: "exp-sumur-bor",
          number: "04",
          category: "Freelance",
          title: "Freelance Survey — Identifikasi Titik Air Sumur Bor",
          organization: "Permintaan Kontraktor (Pekerjaan Freelance)",
          location: "[Lokasi Pelaksanaan]",
          year: "[Tahun Pelaksanaan]",
          description:
            "Pelaksanaan survei lapangan secara independen berdasarkan permintaan kontraktor untuk membantu mengidentifikasi dan menentukan titik lokasi pengeboran air tanah.",
          responsibilities: [
            "Melaksanakan pekerjaan survei berdasarkan kebutuhan dan permintaan kontraktor.",
            "Identifikasi dan penentuan titik lokasi potensi air untuk kebutuhan sumur bor.",
            "Pelaksanaan kegiatan survei lapangan dan pencatatan kondisi lokasi.",
          ],
          image: "",
          imagePlaceholder: {
            suggestedFile: "assets/exp-sumur-bor.jpg",
            caption: "Dokumentasi Freelance Survey — Identifikasi Titik Air Sumur Bor",
          },
        },
      ],
    },
  ],

  // D. PROJECT DOCUMENTATION GALLERY
  // Tambahkan path foto ke properti `image` setelah foto dimasukkan ke folder `assets/`
  documentation: [
    {
      id: "doc-1",
      title: "Foto Pengukuran Lapangan",
      caption: "Dokumentasi aktivitas pengambilan data langsung di lokasi proyek.",
      suggestedFile: "assets/doc-01-lapangan.jpg",
      image: "",
    },
    {
      id: "doc-2",
      title: "Dokumentasi Penggunaan Alat Ukur",
      caption: "Pengoperasian Total Station dan Waterpass pada kegiatan survei.",
      suggestedFile: "assets/doc-02-alat-ukur.jpg",
      image: "",
    },
    {
      id: "doc-3",
      title: "Hasil Pengolahan Data",
      caption: "Proses rekapitulasi koordinat, elevasi, serta perhitungan volume pekerjaan.",
      suggestedFile: "assets/doc-03-olah-data.jpg",
      image: "",
    },
    {
      id: "doc-4",
      title: "Peta Hasil Pekerjaan & Topografi",
      caption: "Visualisasi peta situasi, kontur, dan hasil pengukuran topografi.",
      suggestedFile: "assets/doc-04-peta-topografi.jpg",
      image: "",
    },
    {
      id: "doc-5",
      title: "Gambar Teknik (CAD / Civil 3D)",
      caption: "Penyajian gambar teknik penampang dan layout hasil pengukuran.",
      suggestedFile: "assets/DOC-05-DRAFTING.jpg",
      image: "assets/DOC-05-DRAFTING.jpg",
    },
    {
      id: "doc-6",
      title: "Hasil Analisis Spasial & Pengindraan Jauh",
      caption: "Pengolahan data geospasial menggunakan QGIS, ArcGIS, GEE, dan ENVI.",
      suggestedFile: "assets/doc-06-analisis-spasial.jpg",
      image: "",
    },
  ],

  // E. SKILLS & EDUCATION (Tanpa persentase buatan, tanpa IPK)
  education: {
    program: "Teknik Geomatika",
    institution: "Institut Teknologi Sumatera (ITERA)",
    status: "Mahasiswa Aktif",
    location: "Lampung Selatan / Bandar Lampung, Indonesia",
  },

  skillGroups: [
    {
      group: "Surveying Instruments",
      items: ["Total Station", "Waterpass"],
    },
    {
      group: "CAD & Engineering Drafting",
      items: ["AutoCAD", "Civil 3D"],
    },
    {
      group: "GIS & Remote Sensing",
      items: ["QGIS", "ArcGIS", "Google Earth Engine", "ENVI"],
    },
  ],

  contact: {
    closingStatement:
      "Saya terbuka terhadap kesempatan kerja praktik, magang, keterlibatan proyek survei lapangan, maupun kolaborasi di bidang teknik geomatika, pemetaan, dan infrastruktur. Silakan hubungi saya melalui LinkedIn atau kontak yang tersedia.",
  },
};
