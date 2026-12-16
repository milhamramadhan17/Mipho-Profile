/* =========================================================
   SEMUA ISI WEBSITE ADA DI SINI. Ganti teks/link di file ini,
   tidak perlu menyentuh HTML.
   ========================================================= */

const KONTAK = {
  whatsapp: "628888929934",          // format 62..., tanpa + dan spasi
  email: "ramadhanmilham354@gmail.com",
  instagram: "mllham12",
  instagramBisnis: "miphograf.id",
  tiktok: "",                        // isi username TikTok tanpa @, contoh: "miphogame"
  youtube: "",                       // isi link channel YouTube kalau ada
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
  { v: "wayang-uwuh", t: "Film Pendek \"Wayang Uwuh\"", k: "film", cut: true, d: "Cuplikan dari film pendek berdurasi 15 menit." },
  { v: "ilm-judi-online", t: "ILM: Bahaya Judi Online", k: "film", d: "Iklan layanan masyarakat 50 detik, versi mastering audio." },
  { v: "am-srawung-siraja", t: "After Movie Srawung Siraja 2023", k: "event", cut: true, d: "Dokumentasi dan after movie event." },
  { v: "am-pat-2023", t: "After Movie PAT 2023 (Clasyik)", k: "event", cut: true, d: "After movie acara." },
  { v: "am-pasanggiri", t: "After Movie Pasanggiri ASAD Sleman", k: "event", cut: true, d: "After movie lomba/pasanggiri." },
  { v: "am-fass-2024", t: "After Movie FASS 2024", k: "event", cut: true, d: "After movie event 2024." },
  { v: "am-great", t: "After Event \"Great\"", k: "event", cut: true, d: "Video rangkuman acara." },
  { v: "timelapse-masjid", t: "Timelapse Masjid", k: "event", d: "Eksperimen timelapse." },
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
  { v: "mulungan-sabar", t: "Mulungan: Sabar dan Keporo Ngalah", k: "konten", cut: true, d: "Seri konten video Mulungan." },
  { v: "mulungan-tabayun", t: "Mulungan: Tabayun", k: "konten", cut: true, d: "Seri konten video Mulungan." },
  { v: "mulungan-mbontot", t: "Mbontot Mulungan", k: "konten", d: "Konten video pendek." },
  { v: "good", t: "Good", k: "konten", d: "Video pendek." },
  { v: "sortir-baju", t: "Sortir Baju", k: "konten", d: "Bagian dari rangkaian video Srawung Siraja." },
  { v: "obb", t: "Video Promo New Opening (15 detik)", k: "konten", d: "Iklan pendek untuk pembukaan kedai." },
  { v: "teaser-vertikal", t: "Teaser Vertikal", k: "konten", vert: true, d: "Teaser format 9:16." },
  { v: "kampung-inggris", t: "Keakraban Kos Kampung Inggris Pare", k: "konten", vert: true, d: "Video vertikal kenangan kos di Pare." },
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

const APPS = [
  { img: "gift-arena", t: "Gift Arena Live", d: "Game interaktif: setiap penonton yang kirim gift muncul jadi karakter chibi dan bertarung otomatis di layar live. 30 job, 30 skill, naik job sesuai total koin, papan juara. Keseimbangan diuji lewat ribuan simulasi.", c: ["HTML5 Canvas", "JavaScript", "TikFinity", "OBS", "Art & SFX orisinal"] },
  { img: "word-detector", contain: true, video: "promo-word-detector", t: "Word Detector Live", d: "Kata yang diucapkan streamer langsung jadi teks animasi di layar, 5 gaya tampilan. Klik untuk lihat video promo 60 detik yang juga saya buat.", c: ["Speech recognition", "JavaScript", "5 style"] },
  { img: "dual-subtitle", contain: true, t: "Dual Subtitle Live", d: "Subtitle dua bahasa secara langsung saat live, 10 gaya tampilan, cocok untuk streamer yang punya penonton luar negeri.", c: ["Live caption", "Terjemahan", "10 style"] },
  { img: null, t: "Chat Satu-Satu", d: "Overlay chat TikTok LIVE yang masuk antrean dulu, lalu ditampilkan satu per satu di samping kepala streamer saat tombol NEXT ditekan. Ada mode demo, shortcut desktop, dan auto-reconnect.", c: ["Node.js", "TikTok LIVE connector", "Panel kontrol web"] },
];

const COVERS = [
  ["overlay-neon-arcade", "Overlay Neon Arcade"], ["overlay-pastel-kawaii", "Overlay Pastel Kawaii"], ["overlay-sunset-fire", "Overlay Sunset Fire"], ["overlay-minimal-clean", "Overlay Minimal Clean"],
  ["game-mmorpg-fantasia", "Overlay Game MMORPG"], ["game-moba-arena-legend", "Overlay Game MOBA"], ["game-battle-royale-dropzone", "Overlay Battle Royale"], ["game-arpg-abyss-gelap", "Overlay ARPG"], ["game-taktis-militer-ops", "Overlay Taktis"],
  ["kit-promo-merah", "Kit Jualan Promo Merah"], ["kit-pink-beauty", "Kit Jualan Pink Beauty"], ["kit-hijau-segar", "Kit Jualan Hijau Segar"], ["kit-biru-gadget", "Kit Jualan Biru Gadget"],
  ["jualan-skincare-glow", "Kit Skincare Glow"], ["jualan-makeup-glam", "Kit Makeup Glam"], ["jualan-alat-gym-power", "Kit Alat Gym"],
  ["gift-arena-live", "Gift Arena Live"], ["dual-subtitle-live", "Dual Subtitle Live"], ["sfx-30-alert", "30 SFX Alert Live"],
];

const FOTO = [
  "f-jawa-1", "f-bw-frame", "f-couple-1", "f-veil", "f-henna", "f-jawa-3", "f-bw-pray", "f-flower",
  "f-ring", "f-forest", "f-jawa-2", "f-makeup", "f-akad-1", "f-groom", "f-bw-street", "f-akad-2",
  "f-couple-3", "f-jawa-4", "f-bw-bride", "f-outdoor", "f-couple-2", "f-akad-3", "f-group",
];

const PENGALAMAN = [
  { w: "2026 · sekarang", t: "MiphoGame (TikTok)", d: "Membangun channel konten game Ragnarok & Albion Online, live streaming, dan tool interaktif untuk TikTok LIVE.", j: "Content creator" },
  { w: "2026", t: "Produk digital TikTok LIVE", d: "Merancang 19 paket overlay, kit live jualan, 30 SFX, dan 4 tool interaktif (Gift Arena, Word Detector, Dual Subtitle, Chat Satu-Satu).", j: "Desainer & developer" },
  { w: "Freelance", t: "Miphograf.id", d: "Foto & video wedding (Pati, Kulon Progo, dan lainnya), beauty shoot, foto potret studio, dan dokumentasi event.", j: "Fotografer & videografer" },
  { w: "Event", t: "After movie & company profile", d: "Srawung Siraja 2023, PAT 2023, Pasanggiri ASAD Sleman, FASS 2024, Company Profile KMM Daerah Yogyakarta.", j: "Videografer & editor" },
  { w: "Film pendek", t: "\"Tersirat\" · Nasa Production", d: "Film pendek karya Purana Dalu, disutradarai Rafi Ramadhani. Film lengkapnya tayang di YouTube.", j: "Produser", link: "https://www.youtube.com/watch?v=PPzSnBdiHqs" },
  { w: "Film pendek", t: "Horor \"Togel\" · Purana Dalu", d: "Film pendek horor.", j: "Produser" },
  { w: "Film pendek", t: "Horor \"00:00 AM\"", d: "Film pendek horor.", j: "Lighting & audioman" },
  { w: "Konten", t: "Solo Camping: Basulingga", d: "Konten untuk tempat sewa alat mendaki/camping di Temanggung.", j: "Sutradara" },
  { w: "Praktik TV", t: "Praktik Mandiri TV S-2: Muziek Aziek", d: "Produksi program musik televisi.", j: "Switcherman" },
  { w: "Praktik Radio", t: "Praktik Mandiri Radio S-2: Muziek Aziek", d: "Produksi program musik radio.", j: "Program director" },
  { w: "Kuliah", t: "STMM \"MMTC\" Yogyakarta", d: "Kuliah di bidang produksi media (kelas MATEKSTOSI). Motion graphic edukasi di halaman ini lahir dari tugas kuliah animasi & infografis.", j: "Mahasiswa" },
  { w: "Bootcamp", t: "Binar Academy · Back End Java", d: "Menyelesaikan Challenge Gold dan Challenge Platinum (kelompok).", j: "Peserta" },
];
