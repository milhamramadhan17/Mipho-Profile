/* =========================================================
   SEMUA ISI WEBSITE ADA DI SINI. Ganti teks/link di file ini,
   tidak perlu menyentuh HTML.
   ========================================================= */

const KONTAK = {
  whatsapp: "628888929934",          // format 62..., tanpa + dan spasi
  email: "ramadhanmilham354@gmail.com",
  instagram: "mllham12",
  instagramBisnis: "miphograf.id",
  tiktok: "miphogame",                      // isi username TikTok tanpa @, contoh: "miphogame"
  youtube: "",
  linkedin: "https://www.linkedin.com/in/milham-ramadhan",                       // isi link channel YouTube kalau ada
};

/* Kategori filter arsip video */
const KATEGORI = {
  film: "Film & ILM",
  event: "Event & After Movie",
  wedding: "Wedding",
  mg: "Motion Graphic",
  konten: "Company Profile & Konten",
};

/* v = nama file di media/video & media/poster. vert = video vertikal 9:16.
   cut = video aslinya lebih panjang, yang ditampilkan cuplikan. */
const VIDEO = [
  { v: "tersirat-trailer", t: "Trailer Film Pendek \"Tersirat\"", k: "film", d: "Nasa Production. Saya sebagai produser: mengatur tim, jadwal, dan anggaran produksi." },
  { v: "wayang-uwuh", t: "Film Tugas Akhir: Wayang Uwuh", k: "film", cut: true, d: "Cuplikan film tugas akhir berdurasi 15 menit. Saya sebagai operator audio dan editor audio pascaproduksi." },
  { v: "ilm-judi-online", t: "ILM: Bahaya Judi Online", k: "film", d: "Iklan layanan masyarakat 50 detik, versi mastering audio." },
  { v: "am-srawung-siraja", t: "After Movie Srawung Siraja 2023", k: "event", cut: true, d: "Dokumentasi dan after movie event." },
  { v: "am-pat-2023", t: "After Movie PAT 2023 (Clasyik)", k: "event", cut: true, d: "After movie acara." },
  { v: "am-fass-2024", t: "After Movie FASS 2024", k: "event", cut: true, d: "After movie event 2024." },
  { v: "am-great", t: "After Event \"Great\"", k: "event", cut: true, d: "Video rangkuman acara." },
  { v: "wedding-aviani-wahyudi", t: "Aviani & Wahyudi, Cinematic Wedding (Pati)", k: "wedding", d: "Versi 1 menit. Pati, 1 Februari 2024." },
  { v: "wedding-yani-tarno", t: "Teaser Wedding Yani & Tarno (Kulon Progo)", k: "wedding", d: "Teaser cinematic wedding, 24 Januari 2024." },
  { v: "wedding-arum-imron", t: "Teaser Wedding Arum & Imron", k: "wedding", d: "Teaser cinematic wedding." },
  { v: "mg-overthinking", t: "Overthinking", k: "mg", d: "Motion graphic edukasi." },
  { v: "mg-merokok", t: "Bahaya Merokok", k: "mg", d: "Motion graphic kampanye kesehatan." },
  { v: "mg-drugs", t: "Drugs", k: "mg", d: "Motion graphic anti narkoba." },
  { v: "mg-privasi", t: "Privasi Individu", k: "mg", d: "Explainer tentang privasi data." },
  { v: "mg-penculikan", t: "Penculikan Anak", k: "mg", d: "Motion graphic edukasi keamanan anak." },
  { v: "mg-pelecehan", t: "Pelecehan Seksual", k: "mg", d: "Motion graphic kampanye kesadaran." },
  { v: "mg-kamera", t: "Cara Menyimpan Kamera", k: "mg", d: "Explainer tips perawatan kamera." },
  { v: "mg-sampah", t: "Membuang Sampah Sembarangan", k: "mg", d: "Motion graphic lingkungan." },
  { v: "compro-kmm", t: "Company Profile KMM Daerah Yogyakarta", k: "konten", cut: true, d: "Video profil organisasi." },
  { v: "obb", t: "Video Promo New Opening (15 detik)", k: "konten", d: "Iklan pendek untuk pembukaan kedai." },
];

const UNGGULAN = [
  { v: "tersirat-trailer", role: "Produser", t: "Tersirat", d: "Film pendek Nasa Production. Pertama kali saya memegang produksi dari proposal, budgeting, crew list, sampai rilis." },
  { v: "wedding-aviani-wahyudi", role: "Videografer & Editor", t: "Cinematic Wedding", d: "Aviani & Wahyudi, Pati. Bercerita lewat detail, emosi keluarga, dan musik yang pas." },
  { v: "am-srawung-siraja", role: "Videografer & Editor", t: "After Movie Event", d: "Srawung Siraja 2023: merangkum energi acara jadi video yang ingin ditonton ulang." },
];

const TIKTOK = [
  { v: "tt-starstone-balik", t: "Starstone balik? Penjelasan resmi", d: "Ragnarok: The New World · 2 menit" },
  { v: "tt-shadow-gear", t: "Shadow Gear, dijelaskan", d: "Ragnarok: The New World · 1:40" },
  { v: "tt-stopmotion", t: "Stop motion: Paket Upgrade Nyasar", d: "Stop motion + gameplay · 2:11" },
  { v: "miphogame-intro", t: "Intro channel MiphoGame", d: "Branding 9:16 · 20 detik" },
  { v: "albion-mamoth", t: "Detik-detik ketemu Mamoth Tempur di ROA", d: "Albion Online · momen PvP" },
  { v: "albion-chaos-roa", t: "Chaos di Road of Avalon tapi kocak", d: "Albion Online · 2:20" },
  { v: "albion-twin-slayer", t: "Twin Slayer vs Cursed Staff, Black Zone", d: "Albion Online · PvP" },
  { v: "albion-crystal-boss", t: "Crystal Frost Boss di Dungeon 8.3", d: "Albion Online · PvE" },
  { v: "albion-spear", t: "Spear vs ShadowCaller di Boss Lair", d: "Albion Online · PvP" },
  { v: "albion-cihuy", t: "Cihuy Moment #1", d: "Albion Online · funny moment" },
  { v: "albion-giveaway-7k", t: "Hadiah undian 7K like untuk penonton", d: "Community giveaway" },
];
const TIKTOK_LANDSCAPE = [
  { v: "albion-pov-roa", t: "POV Perang di ROA", d: "Albion Online · cuplikan seri long video" },
];

const STARSTONE_SHOTS = ["starstone-01", "starstone-02", "starstone-03", "starstone-04", "starstone-05"];



const FOTO = [
  "f-jawa-1", "f-bw-frame", "f-couple-1", "f-veil", "f-henna", "f-jawa-3", "f-bw-pray", "f-flower",
  "f-ring", "f-forest", "f-jawa-2", "f-makeup", "f-akad-1", "f-groom", "f-bw-street", "f-akad-2",
  "f-couple-3", "f-jawa-4", "f-bw-bride", "f-couple-2", "f-akad-3"
];

const PENGALAMAN = [
  { w: "Jun – Sep 2025", t: "Magang · PT Sinemaji Karya Andara (YouRock Studio), Jakarta Selatan", d: "Magang di production house: menata kamera, lighting, setup studio, dan menyiapkan lokasi syuting untuk konten ulasan perangkat profesional. Proyek: Lumix S1II, OBSBOT Tail 2, Godox RS60R, Thypoch Simera-C, Hollyland Lark Max 2, PolarPro × McKinnon Gold Mist Filter.", j: "Kru produksi (production house)" },
  { w: "2022 · sekarang", t: "Freelance · Miphograf.id, Yogyakarta", d: "Foto & video dokumentasi pernikahan dan acara (Pati, Kulon Progo, dan lainnya), beauty shoot, serta pengambilan gambar dan editing video UKIN.", j: "Fotografer & videografer" },
  { w: "2026 · sekarang", t: "MiphoGame (TikTok)", d: "Membangun channel konten game Ragnarok & Albion Online dan live streaming.", j: "Content creator" },
  { w: "2023 – 2024", t: "MMTC TV · TV kampus, Sleman", d: "Terlibat di Refresh, Lensa Berita, TCA 2024, dan Goodies; mengemas program TV sampai siap tayang.", j: "Kru produksi" },
  { w: "Siaran 2023 – 2024", t: "Program on-air kampus", d: "Muziek Aziek (radio, 2023) · Serba-Serbi Gen-Z (variety show TV, 2023) · Kawula Muda Anak Rantau (radio, 2024) · Indonesia Gencar Diskusi (talk show TV, 2024) · Hutan Bercerita (drama radio, 2024).", j: "Technical director · switcher · PD" },
  { w: "Audio 2024 – 2025", t: "Kredit audio & pascaproduksi", d: "Carya Media (berita TV) · Refresh (program musik video) · Television Community Award 2024 · MMTC Media by Just Corp (simulasi TV) · Hidup di Tangan Sang Maestro (tugas akhir, operator audio & editor audio pascaproduksi).", j: "Chief audio · operator audio" },
  { w: "Event", t: "After movie & company profile", d: "Srawung Siraja 2023, PAT 2023, FASS 2024, Company Profile KMM Daerah Yogyakarta.", j: "Videografer & editor" },
  { w: "Film pendek", t: "\"Tersirat\" · Nasa Production", d: "Film pendek karya Purana Dalu, disutradarai Rafi Ramadhani. Film lengkapnya tayang di YouTube.", j: "Produser", link: "https://www.youtube.com/watch?v=PPzSnBdiHqs" },
  { w: "Film pendek", t: "Horor \"Togel\" · Purana Dalu", d: "Film pendek horor.", j: "Produser" },
  { w: "Konten", t: "Solo Camping: Basulingga", d: "Konten untuk tempat sewa alat mendaki/camping di Temanggung.", j: "Sutradara" },
  { w: "2019 – 2020", t: "Wakil Ketua Buku Tahunan · SMK Gading Mangu, Jombang", d: "Membantu ketua panitia mengoordinasikan tim kreatif, dokumentasi visual, dan operasional.", j: "Organisasi" },
  { w: "Bootcamp", t: "Binar Academy · Back End Java", d: "Menyelesaikan Challenge Gold dan Challenge Platinum (kelompok).", j: "Peserta" },
];

const PENDIDIKAN = [
  { w: "2022 – 2026", t: "Sarjana Terapan (D4) Manajemen Teknik Studio Produksi", d: "Sekolah Tinggi Multi Media \"MMTC\" Yogyakarta · IPK 3,77 / 4,00 · sudah yudisium, menunggu wisuda." },
  { w: "2017 – 2020", t: "SMK Gading Mangu Jombang", d: "Jurusan Multimedia." },
];

// Video YouTube: hasil magang (kanal GoenRock / YouRock Studio) dan siaran kampus
const YOUTUBE = [
  { id: "Zpw6UHs1srI", g: "Magang YouRock Studio", t: "Lumix S1II In-Depth Review", d: "Kanal YouTube Anggun Adi - GoenRock. Kru produksi: penataan kamera, lighting, dan setup studio/lokasi syuting." },
  { id: "chMGtyuUBwQ", g: "Magang YouRock Studio", t: "OBSBOT Tail 2 Review", d: "Kanal YouTube Anggun Adi - GoenRock. Kru produksi: penataan kamera, lighting, dan setup studio/lokasi syuting." },
  { id: "rFO1NHv_1TU", g: "Magang YouRock Studio", t: "Thypoch Simera C T1.5 Review", d: "Kanal YouTube Anggun Adi - GoenRock. Kru produksi: penataan kamera, lighting, dan setup studio/lokasi syuting." },
  { id: "W2opK-9Yzcg", g: "Siaran TV kampus", t: "Indonesia Gencar Diskusi (talk show, on air)", d: "Praktik Manarita × Matekstosi semester 5. Saya sebagai technical director." },
  { id: "VbkGEd8unSg", g: "Siaran radio kampus", t: "Kawula Muda eps. Anak Rantau (on air)", d: "Program radio. Saya sebagai technical director." },
  { id: "LqEd-O8XTtM", g: "Drama radio kampus", t: "Drama Radio \"Hutan Bercerita\"", d: "Praktik gabungan Manaprodsi & Matekstosi 2024. Saya sebagai technical director." },
  { id: "w7tRE0vXCcc", g: "Simulasi TV kampus", t: "MMTC Media by Just Corp (on air)", d: "Siaran simulasi TV. Saya sebagai chief audio." },
  { id: "TkQoAgyLR4o", g: "Event MMTC TV", t: "Television Community Awards 2024", d: "Puncak acara TCA 2024 - Youforia. Saya sebagai kru audio." },
];

// Reel Instagram @goenrock hasil magang YouRock Studio
const REELS = [
  { ig: "DMxh7b8B4UZ", t: "Godox RS60R", d: "Reel @goenrock, 31 Juli 2025." },
  { ig: "DNN56FwBwlp", t: "Thypoch Simera-C", d: "Reel @goenrock, 11 Agustus 2025." },
  { ig: "DNYMiByBSDp", t: "Hollyland Lark Max 2", d: "Reel @goenrock, 15 Agustus 2025." },
  { ig: "DNx9Xjt5tiD", t: "OBSBOT Tail Air 2", d: "Reel @goenrock, 25 Agustus 2025." },
  { ig: "DOGgvDCk3FQ", t: "PolarPro × McKinnon Gold Mist", d: "Reel @goenrock, 2 September 2025." },
];
