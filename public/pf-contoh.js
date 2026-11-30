/* Katalog template dan data contoh Profolio.
   Dipakai beranda (pratinjau contoh halaman) dan halaman pembuatan (pemilih template).
   Gambar contoh dibuat dari SVG di sini, jadi tidak butuh file gambar tambahan. */
(function () {
  const uri = (b) =>
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">' +
        b +
        "</svg>",
    );
  const gr = (a) => '<rect width="800" height="600" fill="' + a + '"/>';

  const art = {
    gunung: (c) =>
      uri(
        gr(c[0], c[1]) +
          `<circle cx="570" cy="230" r="64" fill="${c[2]}"/>` +
          `<path d="M0 430L160 260 280 370 430 200 610 410 710 330 800 420V600H0Z" fill="${c[3]}"/>` +
          `<path d="M0 490L150 390 270 455 420 340 590 480 720 410 800 470V600H0Z" fill="${c[4]}"/>` +
          `<path d="M0 550Q200 490 400 525T800 510V600H0Z" fill="${c[5]}"/>`,
      ),
    laut: (c) =>
      uri(
        gr(c[0], c[1]) +
          `<circle cx="400" cy="320" r="96" fill="${c[2]}"/>` +
          `<rect y="330" width="800" height="270" fill="${c[3]}"/>` +
          `<path d="M0 400Q100 370 200 400T400 400T600 400T800 400V600H0Z" fill="${c[4]}"/>` +
          `<path d="M0 480Q100 450 200 480T400 480T600 480T800 480V600H0Z" fill="${c[5]}"/>`,
      ),
    kota: (c) => {
      const bs = [
        [40, 300, 90],
        [140, 220, 80],
        [230, 340, 70],
        [310, 180, 100],
        [420, 290, 80],
        [510, 240, 90],
        [610, 330, 70],
        [690, 200, 90],
      ];
      let s = gr(c[0], c[1]);
      bs.forEach(([x, y, w]) => {
        s += `<rect x="${x}" y="${y}" width="${w}" height="${600 - y}" fill="${c[2]}"/>`;
        for (let r = 0; r < 6; r++)
          for (let k = 0; k < Math.floor(w / 28); k++)
            if ((r * 3 + k + x) % 3)
              s += `<rect x="${x + 10 + k * 26}" y="${y + 16 + r * 34}" width="12" height="16" rx="2" fill="${c[3]}" opacity=".85"/>`;
      });
      return uri(s);
    },
    potret: (c) =>
      uri(
        gr(c[0], c[1]) +
          `<circle cx="400" cy="240" r="112" fill="${c[3]}"/>` +
          `<circle cx="400" cy="268" r="92" fill="${c[2]}"/>` +
          `<path d="M150 600C150 460 260 400 400 400S650 460 650 600Z" fill="${c[4]}"/>`,
      ),
    blok: (c) =>
      uri(
        `<rect width="800" height="600" fill="${c[0]}"/>` +
          `<circle cx="250" cy="260" r="140" fill="${c[1]}"/>` +
          `<rect x="380" y="140" width="260" height="260" rx="26" fill="${c[2]}" transform="rotate(12 510 270)"/>` +
          `<path d="M170 530L330 340 490 530Z" fill="${c[3]}"/>` +
          `<circle cx="610" cy="470" r="52" fill="${c[1]}"/>`,
      ),
    tipo: (c) =>
      uri(
        `<rect width="800" height="600" fill="${c[0]}"/>` +
          `<text x="400" y="390" font-family="Georgia,serif" font-size="300" font-weight="700" text-anchor="middle" fill="${c[1]}">Aa</text>` +
          `<rect x="240" y="440" width="320" height="16" rx="8" fill="${c[2]}"/>`,
      ),
    ui: (c) =>
      uri(
        `<rect width="800" height="600" fill="${c[0]}"/>` +
          `<rect x="60" y="60" width="680" height="480" rx="26" fill="${c[1]}"/>` +
          `<rect x="60" y="60" width="170" height="480" rx="26" fill="${c[2]}" opacity=".14"/>` +
          `<rect x="92" y="96" width="106" height="14" rx="7" fill="${c[2]}"/>` +
          `<rect x="92" y="140" width="80" height="10" rx="5" fill="${c[2]}" opacity=".5"/>` +
          `<rect x="92" y="170" width="96" height="10" rx="5" fill="${c[2]}" opacity=".5"/>` +
          `<rect x="262" y="96" width="200" height="16" rx="8" fill="${c[2]}"/>` +
          `<rect x="262" y="150" width="140" height="90" rx="14" fill="${c[3]}" opacity=".9"/>` +
          `<rect x="420" y="150" width="140" height="90" rx="14" fill="${c[2]}" opacity=".9"/>` +
          `<rect x="578" y="150" width="130" height="90" rx="14" fill="${c[3]}" opacity=".55"/>` +
          `<rect x="262" y="400" width="36" height="110" rx="8" fill="${c[2]}"/>` +
          `<rect x="318" y="350" width="36" height="160" rx="8" fill="${c[3]}"/>` +
          `<rect x="374" y="380" width="36" height="130" rx="8" fill="${c[2]}"/>` +
          `<rect x="430" y="320" width="36" height="190" rx="8" fill="${c[3]}"/>` +
          `<path d="M500 470Q560 400 610 440T708 340" fill="none" stroke="${c[2]}" stroke-width="8" stroke-linecap="round"/>`,
      ),
    kode: (c) => {
      const ls = [
        [80, 150, 200, 0],
        [120, 190, 320, 1],
        [120, 230, 260, 2],
        [120, 270, 360, 1],
        [80, 310, 140, 0],
        [80, 370, 300, 2],
        [120, 410, 220, 1],
        [120, 450, 280, 0],
      ];
      let s = `<rect width="800" height="600" fill="${c[0]}"/><circle cx="64" cy="64" r="9" fill="#FF5F56"/><circle cx="92" cy="64" r="9" fill="#FFBD2E"/><circle cx="120" cy="64" r="9" fill="#27C93F"/>`;
      ls.forEach(([x, y, w, k]) => {
        s += `<rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="${c[1 + k]}" opacity=".9"/>`;
      });
      return uri(s);
    },
    film: (c) =>
      uri(
        gr(c[0], c[1]) +
          `<circle cx="520" cy="270" r="120" fill="${c[2]}" opacity=".92"/>` +
          `<path d="M0 420L200 330 380 420 560 300 800 430V540H0Z" fill="#0a0a12"/>` +
          `<rect width="800" height="64" fill="#000"/><rect y="536" width="800" height="64" fill="#000"/>`,
      ),
  };

  const S = {
    fotografi: () => ({
      nama: "Lee Jeno",
      bidang: "Fotografer Lanskap dan Perjalanan",
      tagline: "Menangkap cahaya yang hanya muncul sebentar.",
      tentang:
        "Saya memotret lanskap dan perjalanan di Indonesia sejak 2019. Fokus saya pada cahaya pagi, kabut, dan momen sunyi yang jarang diperhatikan. Terbuka untuk proyek editorial dan komersial.",
      kontak: "raka@example.com",
      foto: art.potret(["#44403c", "#a8a29e", "#d9a47a", "#1c1917", "#292524"]),
      karya: [
        {
          judul: "Fajar di Bromo",
          deskripsi: "Kabut tipis menjelang matahari terbit. 24 mm, f/8.",
          img: art.gunung([
            "#2b2a6b",
            "#f2994a",
            "#ffe3a3",
            "#4a3a73",
            "#2d2250",
            "#150f2b",
          ]),
        },
        {
          judul: "Tepi Karimunjawa",
          deskripsi: "Laut tenang sore hari dengan filter ND.",
          img: art.laut([
            "#7dd3fc",
            "#fde68a",
            "#fff7d6",
            "#0e7490",
            "#155e75",
            "#164e63",
          ]),
        },
        {
          judul: "Kota Sebelum Hujan",
          deskripsi: "Jakarta pukul 16.40, langit mulai gelap.",
          img: art.kota(["#334155", "#94a3b8", "#111827", "#fcd34d"]),
        },
        {
          judul: "Penenun dari Sumba",
          deskripsi: "Potret natural dengan cahaya jendela.",
          img: art.potret([
            "#7c2d12",
            "#f59e0b",
            "#e0a370",
            "#2b1a12",
            "#b45309",
          ]),
        },
        {
          judul: "Savana Baluran",
          deskripsi: "Musim kemarau, cahaya keemasan.",
          img: art.gunung([
            "#fcd34d",
            "#f97316",
            "#fff3c4",
            "#a16207",
            "#854d0e",
            "#451a03",
          ]),
        },
        {
          judul: "Malam di Gili Trawangan",
          deskripsi: "Eksposur panjang 20 detik.",
          img: art.laut([
            "#0f172a",
            "#312e81",
            "#e0e7ff",
            "#1e1b4b",
            "#17143a",
            "#0b0a24",
          ]),
        },
      ],
    }),
    desain: () => ({
      nama: "Na Jaemin",
      bidang: "Desainer Grafis dan Brand Identity",
      tagline: "Identitas visual yang bikin brand kecil terlihat besar.",
      tentang:
        "Saya membantu UMKM dan komunitas punya tampilan yang konsisten, dari logo sampai kemasan. Suka warna berani, bentuk sederhana, dan proses kerja yang jelas.",
      kontak: "081234567890",
      foto: art.potret(["#FFD84D", "#FF7AA8", "#e8b48e", "#14110F", "#2F3BFF"]),
      karya: [
        {
          judul: "Kopi Senja",
          deskripsi: "Identitas visual kedai kopi: logo, kemasan, dan menu.",
          img: art.blok(["#FFF1D6", "#FF4A2B", "#14110F", "#FFD84D"]),
        },
        {
          judul: "Rumah Baca",
          deskripsi: "Poster kampanye literasi untuk perpustakaan komunitas.",
          img: art.tipo(["#2F3BFF", "#FFFFFF", "#FFD84D"]),
        },
        {
          judul: "Lumi Skincare",
          deskripsi: "Logo, label produk, dan panduan warna.",
          img: art.blok(["#FFE4EC", "#FF7AA8", "#7C3AED", "#FDE047"]),
        },
        {
          judul: "Festival Kampus",
          deskripsi: "Rangkaian konten Instagram dan merchandise.",
          img: art.blok(["#D9F99D", "#14B8A6", "#F97316", "#1E293B"]),
        },
      ],
    }),
    penulis: () => ({
      nama: "Lee Donghyuck",
      bidang: "Penulis Konten dan Copywriter",
      tagline: "Kata-kata sederhana untuk ide yang rumit.",
      tentang:
        "Saya menulis artikel, naskah iklan, dan buletin untuk merek lokal dan media independen. Saya suka riset, wawancara, dan menyunting sampai setiap kalimat terasa perlu.",
      kontak: "alya@example.com",
      foto: art.potret(["#E3D9C8", "#C9B79C", "#e6b996", "#2b1d16", "#A3401A"]),
      karya: [
        {
          judul: "Mengapa Kopi Lokal Sedang Naik Daun",
          deskripsi:
            "Artikel fitur untuk majalah kopi, sekitar 1.800 kata dengan tiga narasumber.",
        },
        {
          judul: "Panduan Pertama Kali Naik Gunung",
          deskripsi: "Seri 12 artikel untuk blog kegiatan alam terbuka.",
        },
        {
          judul: "Kampanye Pulang",
          deskripsi:
            "Naskah iklan 30 detik dan rangkaian teks media sosial untuk maskapai regional.",
        },
        {
          judul: "Buletin Bahan Bacaan Mingguan",
          deskripsi: "Kurasi dan penulisan ulasan buku, terbit setiap Jumat.",
        },
      ],
    }),
    video: () => ({
      nama: "Huang Renjun",
      bidang: "Penyunting Video dan Motion",
      tagline: "Memotong yang tidak perlu, menyisakan yang terasa.",
      tentang:
        "Saya menyunting video acara, dokumenter pendek, dan iklan produk. Dari memilih potongan terbaik, ritme musik, sampai color grading dan motion graphics.",
      kontak: "dimas@example.com",
      foto: art.potret(["#23233A", "#FF3D6E", "#d9a47a", "#0A0A12", "#475569"]),
      karya: [
        {
          judul: "Aftermovie Festival Musik",
          deskripsi:
            "2 menit 40 detik. Pemotongan mengikuti ritme dan color grading sinematik.",
          img: art.film(["#1e1b4b", "#be185d", "#fbbf24"]),
        },
        {
          judul: "Dokumenter Pendek: Pasar Subuh",
          deskripsi: "8 menit berisi wawancara dan b-roll suasana pasar.",
          img: art.kota(["#0f172a", "#475569", "#020617", "#fbbf24"]),
        },
        {
          judul: "Iklan Produk 30 Detik",
          deskripsi: "Motion graphics dipadukan dengan footage produk.",
          img: art.blok(["#111827", "#FF3D6E", "#22D3EE", "#FACC15"]),
        },
        {
          judul: "Vlog Perjalanan Flores",
          deskripsi: "Seri lima episode dengan pengambilan gambar drone.",
          img: art.gunung([
            "#0ea5e9",
            "#fde68a",
            "#fffbeb",
            "#166534",
            "#14532d",
            "#052e16",
          ]),
        },
      ],
    }),
    dev: () => ({
      nama: "Seonghyeon",
      bidang: "Pengembang Web Full-stack",
      tagline: "Membangun aplikasi web yang cepat dan mudah dirawat.",
      tentang:
        "Saya membuat aplikasi web dari rancangan sampai rilis, dengan fokus pada kode yang rapi dan pengalaman pengguna yang ringan. Sedang mencari kesempatan magang dan proyek lepas.",
      kontak: "seonghyeon@example.com",
      foto: art.potret(["#161B22", "#3FB950", "#d6a77f", "#0D1117", "#30363D"]),
      karya: [
        {
          judul: "Aplikasi Kasir UMKM",
          deskripsi: "React dan Node.js dengan basis data PostgreSQL.",
          img: art.ui(["#0D1117", "#161B22", "#3FB950", "#58A6FF"]),
        },
        {
          judul: "Dashboard Akademik",
          deskripsi: "Visualisasi nilai dan kehadiran untuk dosen wali.",
          img: art.ui(["#0b1220", "#111a2e", "#58A6FF", "#F78166"]),
        },
        {
          judul: "API Pemesanan Tiket",
          deskripsi: "REST API dengan autentikasi JWT dan dokumentasi OpenAPI.",
          img: art.kode(["#0D1117", "#3FB950", "#58A6FF", "#E3B341"]),
        },
        {
          judul: "Bot Pengingat Tugas",
          deskripsi: "Bot Telegram yang mengirim pengingat tenggat tugas.",
          img: art.kode(["#0D1117", "#F78166", "#D2A8FF", "#79C0FF"]),
        },
      ],
    }),
    uiux: () => ({
      nama: "Keonho",
      bidang: "UI/UX Designer",
      tagline: "Antrean kantin kampus dari 25 menit jadi 8 menit.",
      tentang:
        "Saya merancang produk digital dengan riset yang jelas: wawancara pengguna, alur, prototipe, lalu uji coba. Di studi kasus utama saya, waktu tunggu turun 68% dan skor uji kegunaan 4,6 dari 5.",
      kontak: "keonho@example.com",
      foto: art.potret(["#FFE7D6", "#F2704A", "#e6b996", "#1F1A14", "#F2704A"]),
      karya: [
        {
          judul: "Aplikasi Pemesanan Kantin",
          deskripsi:
            "Riset, alur, antarmuka, dan uji coba untuk 3.000 mahasiswa.",
          img: art.ui(["#FFE7D6", "#FFFFFF", "#F2704A", "#1F1A14"]),
        },
        {
          judul: "Dasbor Dosen Wali",
          deskripsi: "Ringkasan nilai dan kehadiran dalam satu layar.",
          img: art.ui(["#E3F1E6", "#FFFFFF", "#1F6B4A", "#F2704A"]),
        },
        {
          judul: "Redesain Aplikasi Donasi",
          deskripsi: "Pendaftaran dipangkas dari 6 langkah jadi 3.",
          img: art.ui(["#FFF1C7", "#FFFFFF", "#1F1A14", "#F2704A"]),
        },
      ],
    }),
    ilustrator: () => ({
      nama: "Martin Edwards",
      bidang: "Ilustrator Buku Anak dan Editorial",
      tagline: "Gambar yang bercerita sebelum kata pertama.",
      tentang:
        "Saya menggambar dengan tinta dan warna datar sejak 2018. Terbuka untuk komisi buku anak, majalah, dan kemasan produk.",
      kontak: "martin@example.com",
      foto: art.potret(["#FFD54A", "#7C6CF0", "#e6b996", "#2B1F3A", "#FF7A59"]),
      karya: [
        {
          judul: "Si Kancil dan Bulan",
          deskripsi: "Buku anak, 32 halaman.",
          img: art.blok(["#3FBF9F", "#FFF1D6", "#FF7A59", "#2B1F3A"]),
        },
        {
          judul: "Sampul Majalah Pelita",
          deskripsi: "Ilustrasi sampul edisi Agustus.",
          img: art.blok(["#FFB3C6", "#7C6CF0", "#2B1F3A", "#FFD54A"]),
        },
        {
          judul: "Kemasan Teh Nusa",
          deskripsi: "Tiga varian rasa dengan satu pola.",
          img: art.tipo(["#FF7A59", "#FFF1D6", "#2B1F3A"]),
        },
      ],
    }),
    arsitek: () => ({
      nama: "James",
      bidang: "Arsitek dan Desainer Interior",
      tagline: "Ruang yang dirancang dari cahaya, bukan dari tren.",
      tentang:
        "Arsitek berlisensi dengan sembilan tahun pengalaman merancang rumah tinggal dan kafe di Yogyakarta dan Semarang.",
      kontak: "james@example.com",
      foto: art.potret(["#C9D5C0", "#7E9A74", "#e0b090", "#25221C", "#7E9A74"]),
      karya: [
        {
          judul: "Rumah Tepi Sawah",
          deskripsi: "Sleman, 2025. Luas bangunan 240 m².",
          img: art.kota(["#C9D5C0", "#EFEBE3", "#25221C", "#F4D9C4"]),
        },
        {
          judul: "Kafe Teras Kayu",
          deskripsi: "Semarang, 2024. Luas 120 m².",
          img: art.gunung([
            "#D9E3EE",
            "#B4C8DE",
            "#FFF8EE",
            "#7E9A74",
            "#5D7458",
            "#25221C",
          ]),
        },
        {
          judul: "Renovasi Rumah Joglo",
          deskripsi: "Bantul, 2023. Luas 180 m².",
          img: art.blok(["#E3E8C9", "#C6CF98", "#8D9A5A", "#25221C"]),
        },
      ],
    }),
    musisi: () => ({
      nama: "Kim Juhoon",
      bidang: "Penyanyi dan Produser",
      tagline: "Folk elektronik dari Bandung.",
      tentang:
        "Dua album, satu EP, dan musik untuk tiga film pendek. Menerima booking panggung dan produksi musik.",
      kontak: "juhoon@example.com",
      foto: art.potret(["#FF6B4A", "#FFC857", "#e6b996", "#18151F", "#2A2535"]),
      karya: [
        {
          judul: "Hujan di Atas Genteng",
          deskripsi: "Album, 2025. 42 menit.",
          img: art.film(["#2A2535", "#FF6B4A", "#FFC857"]),
        },
        {
          judul: "Lampu Kota",
          deskripsi: "EP, 2023. 19 menit.",
          img: art.kota(["#2A2535", "#FF6B4A", "#18151F", "#FFC857"]),
        },
        {
          judul: "Skor Film Pulang",
          deskripsi: "Musik film, 2022. 26 menit.",
          img: art.blok(["#18151F", "#FFC857", "#FF6B4A", "#2A2535"]),
        },
      ],
    }),
    kreator: () => ({
      nama: "Park Jisung",
      bidang: "Content Creator Kuliner dan Gaya Hidup",
      tagline: "Konten pendek yang bikin orang ingin mencoba.",
      tentang:
        "186 rb pengikut Instagram dan 412 rb di TikTok, dengan engagement rate 7,4%. Pernah bekerja sama dengan merek kopi, kuliner, dan perawatan.",
      kontak: "jisung@example.com",
      foto: art.potret(["#FFD84A", "#FF8FA3", "#e6b996", "#1B1A17", "#FF8FA3"]),
      karya: [
        {
          judul: "Cobain Mi Viral Jogja",
          deskripsi: "3,2 jt tayangan.",
          img: art.blok(["#FF9E7D", "#FFFFFF", "#1B1A17", "#FFD84A"]),
        },
        {
          judul: "Sarapan 15 Ribu Seminggu",
          deskripsi: "1,8 jt tayangan.",
          img: art.blok(["#8FD3B6", "#FFFFFF", "#1B1A17", "#FFD84A"]),
        },
        {
          judul: "Review Kopi 5 Kedai",
          deskripsi: "2,4 jt tayangan.",
          img: art.blok(["#A9B8FF", "#FFD84A", "#1B1A17", "#FFFFFF"]),
        },
        {
          judul: "Vlog Sehari di Pasar",
          deskripsi: "980 rb tayangan.",
          img: art.laut([
            "#F2D49B",
            "#FFF8EC",
            "#FFD84A",
            "#E8590C",
            "#C94A08",
            "#8F3205",
          ]),
        },
      ],
    }),
    umum: () => ({
      nama: "Bintang Handayani",
      bidang: "Desainer UI dan Pengembang Web",
      tagline: "Merancang antarmuka yang enak dipakai dan rapi di semua layar.",
      tentang:
        "Saya merancang dan membangun produk digital, dari riset pengguna sampai kode. Senang bekerja dengan tim kecil yang ingin bergerak cepat.",
      kontak: "bintang@example.com",
      foto: art.potret(["#CBD5E1", "#94A3B8", "#e6b996", "#1e293b", "#1D4ED8"]),
      karya: [
        {
          judul: "Mobile App Design",
          deskripsi: "Rancangan aplikasi seluler dari riset sampai prototipe.",
          img: art.ui(["#E8EEF9", "#FFFFFF", "#1D4ED8", "#0F172A"]),
        },
        {
          judul: "Branding dan Logo",
          deskripsi: "Identitas visual untuk usaha kuliner lokal.",
          img: art.blok(["#E8E4DA", "#0F172A", "#FFFFFF", "#1D4ED8"]),
        },
        {
          judul: "SaaS Dashboard",
          deskripsi: "Dasbor analitik dengan grafik yang mudah dibaca.",
          img: art.ui(["#0F172A", "#1E293B", "#60A5FA", "#94A3B8"]),
        },
        {
          judul: "Landing Page Kopi",
          deskripsi: "Halaman promosi responsif dengan animasi ringan.",
          img: art.laut([
            "#DCEBE4",
            "#DCEBE4",
            "#F4F3EF",
            "#9CB8AE",
            "#6F9488",
            "#0F6B4F",
          ]),
        },
      ],
    }),
  };

  // Bagian tambahan untuk contoh: tools, layanan, pengalaman, sertifikat, ajakan kerja sama.
  const X = (tools, layanan, pengalaman, sertifikat, cta) => ({
    tools,
    layanan,
    pengalaman,
    sertifikat,
    instagram: "@profolio.id",
    ctaJudul: cta[0],
    ctaTombol: cta[1],
  });
  const P = (posisi, tempat, periode, deskripsi) => ({
    posisi,
    tempat,
    periode,
    deskripsi,
  });
  const C = (nama, penerbit, tahun) => ({ nama, penerbit, tahun, tautan: "" });
  const EXTRA = {
    desain: X(
      [
        "Photoshop",
        "Illustrator",
        "Figma",
        "Canva",
        "InDesign",
        "After Effects",
      ],
      ["Desain logo", "Identitas merek", "Konten media sosial", "Desain cetak"],
      [
        P(
          "Desainer Grafis Magang",
          "Studio Kreatif Nusa",
          "2024 - sekarang",
          "Membuat materi kampanye dan panduan merek untuk klien UMKM.",
        ),
        P(
          "Desainer Lepas",
          "Mandiri",
          "2022 - 2024",
          "Mengerjakan logo dan konten Instagram untuk 20+ usaha kecil.",
        ),
      ],
      [
        C("Desain Grafis Profesional", "Skill Academy", "2023"),
        C("Juara 2 Lomba Poster Digital", "Kampus Merdeka", "2022"),
      ],
      ["Punya proyek desain?", "Ayo kerja sama"],
    ),
    fotografi: X(
      ["Lightroom", "Photoshop", "Capture One"],
      ["Foto lanskap", "Foto perjalanan", "Editorial"],
      [
        P(
          "Fotografer Lepas",
          "Mandiri",
          "2019 - sekarang",
          "Proyek editorial dan komersial di seluruh Indonesia.",
        ),
      ],
      [C("Finalis Kompetisi Foto Alam", "Wildlife Indonesia", "2023")],
      ["Butuh foto yang bercerita?", "Hubungi saya"],
    ),
    penulis: X(
      ["Notion", "Word", "Google Analytics", "WordPress"],
      ["Artikel SEO", "Naskah buku", "Penyuntingan", "Copywriting"],
      [
        P(
          "Penulis Konten",
          "Majalah Kata",
          "2021 - sekarang",
          "Menulis 8 artikel per bulan dengan rata-rata 40 ribu pembaca.",
        ),
        P(
          "Reporter Magang",
          "Harian Kota",
          "2020 - 2021",
          "Meliput liputan kampus dan komunitas.",
        ),
      ],
      [C("Sertifikasi Penulisan Kreatif", "Komunitas Penulis", "2022")],
      ["Punya cerita untuk ditulis?", "Mari ngobrol"],
    ),
    video: X(
      ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut"],
      ["Penyuntingan video", "Motion graphics", "Iklan pendek"],
      [
        P(
          "Video Editor",
          "Studio Gerak",
          "2022 - sekarang",
          "Mengedit iklan dan konten media sosial untuk 15 merek.",
        ),
      ],
      [
        C(
          "Juara 1 Festival Film Pendek Kampus",
          "Universitas Nusantara",
          "2023",
        ),
      ],
      ["Mau videomu terlihat sinematik?", "Ayo kerja sama"],
    ),
    dev: X(
      [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "Supabase",
        "Git",
        "Figma",
      ],
      ["Website bisnis", "Aplikasi web", "Perbaikan performa"],
      [
        P(
          "Frontend Developer Magang",
          "Startup Lokal",
          "2024",
          "Membangun dasbor internal dengan React dan Supabase.",
        ),
        P(
          "Pengembang Lepas",
          "Mandiri",
          "2022 - 2024",
          "Membuat 12 website untuk usaha kecil.",
        ),
      ],
      [
        C("Belajar Dasar Pemrograman Web", "Dicoding", "2023"),
        C("Juara 3 Hackathon Kampus", "Universitas Nusantara", "2023"),
      ],
      ["Punya ide produk digital?", "Hubungi saya"],
    ),
    uiux: X(
      ["Figma", "Notion", "Photoshop", "Illustrator"],
      ["Riset pengguna", "Desain antarmuka", "Prototipe", "Desain sistem"],
      [
        P(
          "UI/UX Designer Magang",
          "Aplikasi Kantin",
          "2023 - 2024",
          "Merancang ulang alur pesan makanan, antrean turun dari 25 ke 8 menit.",
        ),
      ],
      [C("Google UX Design", "Coursera", "2023")],
      ["Mau produkmu lebih mudah dipakai?", "Ayo diskusi"],
    ),
    ilustrator: X(
      ["Procreate", "Photoshop", "Illustrator", "Blender"],
      ["Ilustrasi buku anak", "Karakter", "Stiker"],
      [
        P(
          "Ilustrator Lepas",
          "Mandiri",
          "2021 - sekarang",
          "Mengilustrasi 6 buku anak dan 3 paket stiker.",
        ),
      ],
      [C("Penghargaan Ilustrasi Terbaik", "Pameran Komik Kota", "2023")],
      ["Punya cerita untuk digambar?", "Hubungi saya"],
    ),
    arsitek: X(
      ["AutoCAD", "SketchUp", "Revit", "Lumion"],
      ["Desain rumah", "Interior", "Gambar kerja"],
      [
        P(
          "Asisten Arsitek",
          "Biro Ruang Terang",
          "2022 - sekarang",
          "Menyusun gambar kerja dan visualisasi 3D untuk 10 proyek hunian.",
        ),
      ],
      [C("Anggota Muda Ikatan Arsitek", "IAI", "2023")],
      ["Mau merancang ruang impian?", "Mari bicara"],
    ),
    musisi: X(
      ["FL Studio", "Ableton Live", "Logic Pro"],
      ["Produksi musik", "Pengisi acara", "Musik untuk video"],
      [
        P(
          "Musisi dan Produser",
          "Mandiri",
          "2020 - sekarang",
          "Merilis 2 EP dan tampil di 30+ acara.",
        ),
      ],
      [C("Finalis Festival Musik Muda", "Bandung Sound", "2023")],
      ["Butuh musik untuk acaramu?", "Hubungi saya"],
    ),
    kreator: X(
      ["CapCut", "Canva", "Instagram", "TikTok"],
      ["Konten ulasan", "Kolaborasi merek", "Video pendek"],
      [
        P(
          "Content Creator",
          "Mandiri",
          "2021 - sekarang",
          "Membuat konten dengan 1,2 juta total tayangan per bulan.",
        ),
      ],
      [C("Creator Partner Program", "TikTok", "2023")],
      ["Mau mereknya dikenal?", "Ayo kolaborasi"],
    ),
    umum: X(
      ["Canva", "Word", "Excel", "Notion"],
      ["Administrasi", "Presentasi", "Riset"],
      [
        P(
          "Staf Magang",
          "Perusahaan Maju",
          "2023",
          "Mengelola data dan membuat presentasi bulanan.",
        ),
      ],
      [C("Sertifikat Pelatihan Kerja", "Balai Latihan Kerja", "2023")],
      ["Terbuka untuk peluang baru", "Hubungi saya"],
    ),
  };

  const mk = (id, nama, kat, desk, bg, sw, contoh) => ({
    id,
    nama,
    kat,
    desk,
    bg,
    sw,
    sampel: () =>
      Object.assign({}, S[contoh](), EXTRA[contoh] || {}, { tema: id }),
  });

  window.PF_TEMA = [
    mk(
      "desain",
      "Desain Grafis",
      "profesi",
      "Studio berwarna dengan judul besar dan kartu karya.",
      "#F2EFE8",
      { bg: "#F2EFE8", a: "#3D5AFE", b: "#FFD84A", c: "#FFB199" },
      "desain",
    ),
    mk(
      "fotografi",
      "Fotografi",
      "profesi",
      "Galeri gelap dengan satu foto utama yang lebar.",
      "#1C1B19",
      { bg: "#1C1B19", a: "#E8C07D", b: "#2E2C28", c: "#6B7C93" },
      "fotografi",
    ),
    mk(
      "penulis",
      "Penulis",
      "profesi",
      "Daftar tulisan bernomor, nyaman dibaca.",
      "#FAF3E6",
      { bg: "#FAF3E6", a: "#2F5D50", b: "#F6D9B8", c: "#D8EADF" },
      "penulis",
    ),
    mk(
      "video",
      "Video dan Motion",
      "profesi",
      "Bingkai besar untuk showreel dan daftar proyek.",
      "#12141F",
      { bg: "#12141F", a: "#FF5C7A", b: "#3A3F8F", c: "#222538" },
      "video",
    ),
    mk(
      "dev",
      "Developer",
      "profesi",
      "Daftar proyek rapi dengan teknologi yang dipakai.",
      "#EEF2F5",
      { bg: "#EEF2F5", a: "#13202B", b: "#7CF2B2", c: "#fff" },
      "dev",
    ),
    mk(
      "uiux",
      "UI/UX",
      "profesi",
      "Studi kasus dengan angka hasil dan langkah kerja.",
      "#FBF6EE",
      { bg: "#FBF6EE", a: "#F2704A", b: "#D8EEDC", c: "#FFE7A8" },
      "uiux",
    ),
    mk(
      "ilustrator",
      "Ilustrator",
      "profesi",
      "Kartu miring berwarna cerah, terasa digambar tangan.",
      "#FFF1D6",
      { bg: "#FFF1D6", a: "#7C6CF0", b: "#FF7A59", c: "#3FBF9F" },
      "ilustrator",
    ),
    mk(
      "arsitek",
      "Arsitek dan Interior",
      "profesi",
      "Tenang dan lega dengan kartu proyek berwarna lembut.",
      "#EFEBE3",
      { bg: "#EFEBE3", a: "#25221C", b: "#C9D5C0", c: "#F4D9C4" },
      "arsitek",
    ),
    mk(
      "musisi",
      "Musisi",
      "profesi",
      "Gelap dengan daftar rilisan dan tombol putar.",
      "#18151F",
      { bg: "#18151F", a: "#FF6B4A", b: "#FFC857", c: "#2A2535" },
      "musisi",
    ),
    mk(
      "kreator",
      "Content Creator",
      "profesi",
      "Kartu vertikal seperti konten, lengkap dengan angka tayangan.",
      "#FFF8EC",
      { bg: "#FFF8EC", a: "#FFD84A", b: "#FF8FA3", c: "#C9E4FF" },
      "kreator",
    ),
    mk(
      "klasik",
      "Klasik",
      "umum",
      "Gratis. Dua kolom polos seperti CV: identitas di kiri, karya di kanan.",
      "#F1F5F9",
      { bg: "#F1F5F9", a: "#0F172A", b: "#1D4ED8", c: "#CBD5E1" },
      "umum",
    ),
  ];

  // Menebak template yang cocok dari isian "Bidang".
  window.PF_SARAN = function (b) {
    b = (b || "").toLowerCase();
    if (/foto/.test(b)) return "fotografi";
    if (/video|film|motion|sinemat/.test(b)) return "video";
    if (/ui\/?ux|\bux\b|\bui\b|product design/.test(b)) return "uiux";
    if (/arsitek|interior/.test(b)) return "arsitek";
    if (/ilustrat|animat|komik/.test(b)) return "ilustrator";
    if (/desain|design|grafis|brand/.test(b)) return "desain";
    if (/music|musisi|musik|penyanyi|vokal|produser|band|dj\b/.test(b))
      return "musisi";
    if (/content creator|kreator|influencer|youtuber|tiktok|selebgram/.test(b))
      return "kreator";
    if (/tulis|penulis|konten|copy|jurnal|blog|redaksi/.test(b))
      return "penulis";
    if (
      /web|develop|program|software|koding|coding|data|teknologi|informatika|\bit\b/.test(
        b,
      )
    )
      return "dev";
    return null;
  };
})();
