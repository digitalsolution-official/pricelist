/* =====================================================================
   DATA PRICELIST — EDIT DI SINI SAJA
   ---------------------------------------------------------------------
   • Ganti harga  : ubah angka p (tanpa titik). Contoh  p: 25000
   • Harga "tanya admin" : isi  p: null
   • Hapus plan   : hapus satu baris { d: ..., p: ... },
   • Tambah plan  : salin satu baris lalu ubah isinya
   • Tambah app   : salin satu blok { id: ... } lalu ubah isinya
   • Logo app     : otomatis memakai file  assets/logos/<id>.svg
                    Mau ganti? timpa file tsb, atau simpan gambar baru lalu isi
                    logo: 'assets/logos/nama.png'  pada aplikasi tsb
   • Label badge  : badge: 'Best Seller' / 'Promo' / 'Baru' (boleh dikosongkan)
   ===================================================================== */

const STORE = {
  name: 'Digital Solution',
  tagline: 'Premium Apps Pricelist',
  whatsapp: '6289524046454',          // tanpa + dan tanpa spasi
  waGreeting: 'Halo admin Digital Solution, saya mau order:',
};

/* Kategori — "soon: true" = tampil sebagai "Segera Hadir" */
const CATEGORIES = [
  { id: 'ai',        name: 'Artificial Intelligence', short: 'AI',        icon: 'ai',     desc: 'Asisten AI untuk kerja, kuliah & riset' },
  { id: 'streaming', name: 'Streaming Apps',          short: 'Streaming', icon: 'play',   desc: 'Film, series, drama, anime & musik' },
  { id: 'edu',       name: 'Edu Needs',               short: 'Edu',       icon: 'book',   desc: 'Belajar, menulis, meeting & produktivitas' },
  { id: 'joki',      name: 'Joki Tugas',              short: 'Joki',      icon: 'joki',   desc: 'Joki soal, makalah, skripsi, desain & video' },
  { id: 'editing',   name: 'Editing',                 short: 'Editing',   icon: 'edit',   desc: 'Edit foto, video, desain & animasi' },
  { id: 'games',     name: 'Games',                   short: 'Games',     icon: 'game',   desc: 'Top up & layanan game' },
  { id: 'others',    name: 'Others',                  short: 'Others',    icon: 'grid',   desc: 'Utilitas, storage & komunitas' },
];

const APPS = [

  /* ===================================================================
     ARTIFICIAL INTELLIGENCE
     =================================================================== */
  {
    id: 'chatgpt', name: 'ChatGPT', cat: 'ai', domain: 'chatgpt.com', badge: 'Best Seller',
    tagline: 'Asisten AI serbaguna dari OpenAI',
    desc: 'ChatGPT adalah asisten AI dari OpenAI untuk menulis, merangkum, menerjemahkan, coding, brainstorming ide, menganalisis file & gambar, hingga riset. Tersedia paket GPT Go (hemat), GPT Plus (limit lebih besar & model lebih canggih), dan GPT Pro 100, dalam pilihan sharing maupun private.',
    features: [
      'Akses model GPT terbaru dengan limit lebih tinggi dari versi gratis',
      'Upload & analisis file (PDF, Excel, Word) dan gambar',
      'Generate gambar, voice mode, dan web search',
      'Custom GPTs, Projects & memory percakapan',
      'GPT Plus: limit jauh lebih banyak dari GPT Go + fitur lebih lengkap',
    ],
    plans: [
      { group: 'GPT Go — Sharing 5-8 User', info: 'Paling hemat. 1 akun dipakai 5-8 orang, limit dibagi bersama.',
        items: [
          { d: '1 Minggu', p: 15000 },
          { d: '1 Bulan',  p: 40000 },
        ] },
      { group: 'GPT Go — Private', info: 'Akun khusus untuk kamu sendiri, maks login 8 device. Boleh pakai Codex.',
        items: [
          { d: '1 Minggu', p: 55000 },
          { d: '1 Bulan',  p: 110000 },
          { d: '3 Bulan',  p: 170000 },
        ] },
      { group: 'GPT Plus — Sharing 8 User', info: 'Limit Plus (lebih besar dari Go), dipakai bersama 8 orang.',
        items: [
          { d: '1 Hari',   p: 20000 },
          { d: '3 Hari',   p: 30000 },
          { d: '1 Minggu', p: 40000 },
          { d: '1 Bulan',  p: 60000 },
        ] },
      { group: 'GPT Plus — Sharing 3 User', info: 'Limit Plus, 1 akun hanya 3 orang.',
        items: [
          { d: '1 Hari',   p: 25000 },
          { d: '3 Hari',   p: 50000 },
          { d: '1 Minggu', p: 70000 },
          { d: '1 Bulan',  p: 110000 },
        ] },
      { group: 'GPT Plus — Private', info: 'Akun private, maks login 8 device. Boleh pakai Codex.',
        items: [
          { d: '1 Minggu', p: 100000 },
          { d: '1 Bulan',  p: 230000, f: 'Email seller (Plus biasa)' },
          { d: '1 Bulan',  p: 280000, f: 'Email buyer (Business via invite)' },
        ] },
      { group: 'GPT Pro 100 — Sharing', info: 'Akun dipakai bersama.',
        items: [
          { d: '1 Bulan',  p: 850000 },
        ] },
      { group: 'GPT Pro 100 — Private', info: 'Akun khusus untuk kamu sendiri.',
        items: [
          { d: '1 Bulan',  p: 1200000 },
        ] },
    ],
    notes: [
      'Sharing 5U-8U tidak menerima komplain limit, meskipun beli 1 hari',
      'Sharing = akun seller, maks login 1 device & jangan keluar-masuk. Private maks login 8 device',
      'Akun sharing DILARANG memakai Codex. Butuh Codex? Pilih paket Private',
      'ChatGPT Plus memiliki limit lebih banyak dari GPT Go',
    ],
  },

  {
    id: 'claude', name: 'Claude', cat: 'ai', domain: 'claude.ai', badge: 'Best Seller',
    tagline: 'AI dari Anthropic untuk menulis, analisis & coding',
    desc: 'Claude adalah asisten AI dari Anthropic yang unggul untuk menulis panjang, analisis dokumen, riset, dan coding. Claude Pro memberi limit ±5x lebih besar dari versi gratis.',
    features: [
      'Akses model Claude terbaru & paling canggih',
      'Upload dokumen panjang, PDF, gambar & analisis data',
      'Projects, Artifacts, dan integrasi Claude Code',
      'Claude Pro: limit ±5x versi gratis',
      'Akun resmi & legal, bisa diperpanjang di bulan berikutnya',
    ],
    plans: [
      { group: 'Claude Pro — Sharing 5 User', info: 'Paling hemat, 1 akun dipakai 5 orang.',
        items: [
          { d: '1 Hari',   p: 40000 },
          { d: '3 Hari',   p: 50000 },
          { d: '7 Hari',   p: 80000 },
          { d: '1 Bulan',  p: 150000 },
        ] },
      { group: 'Claude Pro — Sharing 3 User', info: 'Lebih lega, 1 akun hanya 3 orang. Bisa ajukan ganti akun jika limit awal < 40%.',
        items: [
          { d: '1 Hari',   p: 50000 },
          { d: '3 Hari',   p: 65000 },
          { d: '7 Hari',   p: 100000 },
          { d: '1 Bulan',  p: 205000 },
        ] },
      { group: 'Claude Pro — Private', info: 'Akun untuk kamu sendiri, bebas semua fitur kecuali usage credit.',
        items: [
          { d: '1 Hari',   p: 140000 },
          { d: '3 Hari',   p: 170000 },
          { d: '7 Hari',   p: 220000 },
        ] },
    ],
    notes: [
      'Akun resmi & legal, bisa perpanjang di bulan selanjutnya',
      'Jangan dipakai di luar negeri',
      'Sharing 5U tidak menerima komplain limit, meskipun beli 1 hari',
      'Sharing 3U bisa ajukan ganti akun jika saat awal diberikan limit tersisa kurang dari 40%',
      'Private bebas pakai semua fitur kecuali usage credit',
      'Claude Pro limit 5x lebih besar dari versi gratis',
    ],
  },

  {
    id: 'gemini', name: 'Google Gemini', cat: 'ai', domain: 'gemini.google.com',
    tagline: 'AI Google + bonus storage Google Drive',
    desc: 'Google Gemini (Google AI Plus / Pro / Ultra) adalah AI dari Google yang terintegrasi dengan Gmail, Docs, Drive dan layanan Google lainnya. Setiap paket sudah termasuk bonus penyimpanan Google One.',
    features: [
      'Akses model Gemini terbaru, Deep Research & generate gambar/video',
      'Terintegrasi dengan Gmail, Docs, Sheets, Drive',
      'Plus: limit 2x lebih tinggi, fitur terbatas, bonus Google Drive 400 GB',
      'Pro: limit 4x lebih tinggi, fitur diperluas, bonus 5 TB',
      'Pro: bonus Google Health & Google Meet Premium',
    ],
    plans: [
      { group: 'Gemini Plus', info: 'Limit 2x lebih tinggi + 400 GB Google Drive.',
        items: [
          { d: '3 Bulan', p: 55000 },
          { d: '6 Bulan', p: 95000 },
        ] },
      { group: 'Gemini Pro', info: 'Limit 4x lebih tinggi, fitur lengkap + 5 TB storage.',
        items: [
          { d: '1 Bulan', p: 45000 },
          { d: '3 Bulan', p: 110000 },
          { d: '1 Tahun', p: 350000 },
          { d: '2 Tahun', p: 650000 },
        ] },
      { group: 'Gemini Ultra', info: 'Paket tertinggi untuk kebutuhan profesional.',
        items: [
          { d: '1 Bulan', p: 1300000, f: 'Ultra x20' },
        ] },
    ],
    notes: [
      'Plus limit 2x lebih tinggi, Pro limit 4x lebih tinggi',
      'Plus fitur terbatas, Pro fitur diperluas',
      'Plus bonus Google Drive 400 GB, Pro bonus 5 TB',
      'Pro bonus Google Health & Google Meet Premium',
    ],
  },

  {
    id: 'apob', name: 'Apob AI', cat: 'ai', domain: 'apob.ai',
    tagline: 'Konten visual & karakter AI',
    desc: 'Apob AI adalah platform kreatif berbasis AI untuk menghasilkan gambar, karakter, dan aset visual dengan cepat untuk kebutuhan konten dan branding.',
    features: [
      'Pembuatan gambar dan karakter berbasis AI',
      'Berbagai pilihan gaya visual dan kustomisasi',
    ],
    plans: [
      { group: 'Apob AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten, desainer, pemilik bisnis, dan marketer',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'artcraft', name: 'ArtCraft AI', cat: 'ai', domain: 'getartcraft.com',
    tagline: 'Ilustrasi & karya seni AI',
    desc: 'ArtCraft AI adalah generator seni berbasis AI yang membantu mengubah prompt teks menjadi ilustrasi dan karya visual siap pakai.',
    features: [
      'Generasi ilustrasi dan seni digital berbasis AI',
      'Pengaturan gaya dan konsep visual instan',
    ],
    plans: [
      { group: 'ArtCraft AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten, ilustrator, pelajar, dan pemilik bisnis',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'captions', name: 'Captions AI', cat: 'ai', domain: 'captions.ai',
    tagline: 'Video pendek, subtitle & editing otomatis',
    desc: 'Captions AI adalah alat pembuatan dan pengeditan video berbasis AI yang memudahkan penambahan subtitle, caption, dan elemen pendukung untuk konten video pendek.',
    features: [
      'Auto-caption dan penyuntingan video berbasis AI',
      'Fitur pendukung produksi konten video cepat',
    ],
    plans: [
      { group: 'Captions AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator TikTok, Reels, dan Shorts, pebisnis, marketer, dan freelancer video editing',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'chatly', name: 'Chatly AI', cat: 'ai', domain: 'chatlyai.app',
    tagline: 'Chat, kerja kantor & bikin konten',
    desc: 'Chatly AI adalah asisten AI serba bisa dalam satu platform — mulai dari chat dengan berbagai model AI, mengerjakan dokumen/slide/sheet, riset, sampai membuat gambar, video, dan musik. Cocok buat yang butuh banyak fitur AI tanpa langganan banyak aplikasi.',
    features: [
      'Chat dengan berbagai model AI',
      'Kantor & konten: AI Docs, Slides, Sheets, Graphs, Research, Images, Videos, Music, Explainer, Video Editor',
      'AI Website, AI Games, Knowledge & Projects, integrasi aplikasi',
    ],
    plans: [
      { group: 'Chatly AI Standard', info: 'Harga tanya admin.',
        items: [
          { d: '1 Bulan', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk pelajar, mahasiswa, pekerja kantor, freelancer, kreator konten, dan pemilik bisnis',
      'Model AI: GPT-5.5 · Claude Opus 4.8 · Grok 4.3 · Nano Banana Pro · Seedream 5.0 · DeepSeek V4',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'cuty', name: 'Cuty AI', cat: 'ai', domain: 'cuty.ai',
    tagline: 'Konten visual & elemen kreatif instan',
    desc: 'Cuty AI adalah platform AI kreatif yang membantu menghasilkan gambar dan konsep visual dengan cepat untuk kebutuhan konten digital.',
    features: [
      'Pembuatan gambar berbasis AI',
      'Akses fitur generasi visual siap pakai',
    ],
    plans: [
      { group: 'Cuty AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten, admin sosial media, pelajar, mahasiswa, dan pemilik bisnis kecil',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'flora', name: 'Flora AI', cat: 'ai', domain: 'flora.ai',
    tagline: 'Kanvas visual & alur kerja kreatif AI',
    desc: 'Flora AI adalah ruang kerja kreatif berbasis AI yang mendukung eksperimen visual, generasi gambar, dan pengembangan konsep desain dalam satu kanvas.',
    features: [
      'Kanvas dan generasi visual berbasis AI',
      'Eksplorasi konsep dan aset kreatif',
    ],
    plans: [
      { group: 'Flora AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk desainer, kreator visual, tim kreatif, agensi konten, dan pemilik bisnis kreatif',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'framer', name: 'Framer AI', cat: 'ai', domain: 'framer.com',
    tagline: 'Bangun website lebih cepat dengan AI',
    desc: 'Framer AI adalah fitur AI pada platform Framer yang membantu membuat layout, teks, dan struktur website secara otomatis untuk kebutuhan landing page maupun situs bisnis.',
    features: [
      'Generasi layout dan struktur website berbasis AI',
      'Penyusunan konten dan desain responsif lebih cepat',
    ],
    plans: [
      { group: 'Framer AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk web designer, developer, founder startup, pemilik bisnis, dan freelancer landing page',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'freedomgpt', name: 'FreedomGPT AI', cat: 'ai', domain: 'freedomgpt.com',
    tagline: 'Chat AI lebih terbuka & fleksibel',
    desc: 'FreedomGPT AI adalah asisten percakapan berbasis AI yang dirancang untuk memberikan pengalaman chat yang lebih terbuka, cocok untuk eksplorasi ide dan brainstorming.',
    features: [
      'Chat interaktif berbasis AI',
      'Eksplorasi prompt dan brainstorming bebas',
    ],
    plans: [
      { group: 'FreedomGPT AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk penulis, kreator ide, peneliti, dan pekerja lepas yang butuh alternatif chatbot',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'hailuo', name: 'Hailuo AI', cat: 'ai', domain: 'hailuoai.video',
    tagline: 'Video & animasi AI berkualitas tinggi',
    desc: 'Hailuo AI adalah platform generasi video berbasis AI yang mampu mengubah teks atau gambar menjadi klip video yang dinamis dan menarik.',
    features: [
      'Generasi video AI dari teks maupun gambar',
      'Hasil klip visual siap pakai untuk konten',
    ],
    plans: [
      { group: 'Hailuo AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten video, animator, marketer, pemilik brand, dan freelancer konten visual',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'hyperwrite', name: 'HyperWrite AI', cat: 'ai', domain: 'hyperwriteai.com',
    tagline: 'Menulis & menyunting teks dengan AI',
    desc: 'HyperWrite AI adalah asisten penulisan berbasis AI yang membantu menyusun draf, menulis ulang, dan menyunting teks untuk kebutuhan akademik maupun profesional.',
    features: [
      'Bantuan draf tulisan, parafrase, dan penyuntingan AI',
      'Alat penunjang produktivitas teks dan riset',
    ],
    plans: [
      { group: 'HyperWrite AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk pelajar, mahasiswa, penulis konten, copywriter, pekerja kantor, dan freelancer',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'jenni', name: 'Jenni AI', cat: 'ai', domain: 'jenni.ai',
    tagline: 'Esai, makalah & riset akademik',
    desc: 'Jenni AI adalah asisten penulisan berbasis AI yang fokus membantu penyusunan artikel panjang, esai, dan dokumen akademik dengan dukungan pengembangan ide dan referensi.',
    features: [
      'Asisten draf dan pengembangan paragraf akademik/artikel',
      'Fitur pendukung struktur tulisan dan referensi',
    ],
    plans: [
      { group: 'Jenni AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk mahasiswa, peneliti, penulis artikel, dan pekerja yang menyusun laporan mendalam',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'kling', name: 'Kling AI', cat: 'ai', domain: 'kling.ai',
    tagline: 'Video AI realistis & sinematik',
    desc: 'Kling AI adalah generator video berbasis AI yang dikenal mampu menghasilkan pergerakan objek dan adegan yang halus dari prompt teks atau gambar.',
    features: [
      'Pembuatan video AI dari prompt teks dan gambar',
      'Kontrol gerakan dan visual bergaya sinematik',
    ],
    plans: [
      { group: 'Kling AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk filmmaker, editor video, kreator konten, marketer, dan agensi kreatif',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'krea', name: 'Krea AI', cat: 'ai', domain: 'krea.ai',
    tagline: 'Gambar & visual real-time dengan AI',
    desc: 'Krea AI adalah platform AI visual yang memungkinkan pembuatan gambar, peningkatan resolusi, dan eksplorasi gaya visual secara cepat dan interaktif.',
    features: [
      'Generasi dan penyempurnaan gambar berbasis AI',
      'Eksplorasi gaya visual dan upscaling',
    ],
    plans: [
      { group: 'Krea AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk desainer grafis, seniman digital, kreator konten visual, dan marketer',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'mage', name: 'Mage AI', cat: 'ai', domain: 'mage.space',
    tagline: 'Gambar & ilustrasi AI beragam gaya',
    desc: 'Mage AI adalah alat generasi gambar berbasis AI yang memudahkan pengguna membuat ilustrasi, karakter, dan visual kreatif dari prompt teks.',
    features: [
      'Pembuatan gambar berbasis AI dari teks',
      'Pilihan model dan gaya visual beragam',
    ],
    plans: [
      { group: 'Mage AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten, desainer, pelajar, mahasiswa, dan pemilik bisnis',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'magicpatterns', name: 'Magic Patterns AI', cat: 'ai', domain: 'magicpatterns.com',
    tagline: 'Pola desain, motif & tekstur AI',
    desc: 'Magic Patterns AI adalah generator pola berbasis AI yang membantu menciptakan motif, tekstur, dan pattern unik untuk kebutuhan desain produk maupun visual digital.',
    features: [
      'Pembuatan motif dan pattern otomatis berbasis AI',
      'Variasi desain tekstur untuk kebutuhan visual',
    ],
    plans: [
      { group: 'Magic Patterns AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk desainer produk, fashion, dan kemasan, kreator konten, ilustrator, dan pemilik brand lokal',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'magiclight', name: 'MagicLight AI', cat: 'ai', domain: 'magiclight.ai',
    tagline: 'Cerita visual & karakter konsisten',
    desc: 'MagicLight AI adalah platform AI yang membantu mengubah naskah atau ide cerita menjadi visual dan video dengan karakter yang lebih konsisten antar adegan.',
    features: [
      'Generasi visual dan video berbasis cerita dengan AI',
      'Penjagaan konsistensi karakter antar adegan',
    ],
    plans: [
      { group: 'MagicLight AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk storyteller, kreator video naratif, kreator edukasi dan hiburan, dan marketer',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'mask', name: 'Mask AI', cat: 'ai', domain: 'mask.ai',
    tagline: 'Manipulasi wajah & elemen visual AI',
    desc: 'Mask AI adalah aplikasi berbasis AI yang membantu pengeditan atau transformasi elemen visual, termasuk wajah dan karakter, untuk kebutuhan konten kreatif.',
    features: [
      'Fitur transformasi dan penyuntingan visual berbasis AI',
      'Proses cepat untuk kebutuhan konten kreatif',
    ],
    plans: [
      { group: 'Mask AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten media sosial dan editor foto/video kreatif',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'merlin', name: 'Merlin AI', cat: 'ai', domain: 'getmerlin.in',
    tagline: 'Asisten AI all-in-one di browser',
    desc: 'Merlin AI adalah ekstensi dan asisten AI serbaguna yang membantu meringkas halaman/video, menulis, menjawab pertanyaan, dan menyelesaikan tugas langsung dari browser.',
    features: [
      'Chat dan asisten AI di berbagai situs serta dokumen',
      'Fitur ringkasan, penulisan, dan produktivitas cepat',
    ],
    plans: [
      { group: 'Merlin AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk pelajar, mahasiswa, pekerja kantor, researcher, freelancer, dan kreator konten',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'minimax', name: 'MiniMax AI', cat: 'ai', domain: 'minimax.io',
    tagline: 'Video, suara & konten multimodal AI',
    desc: 'MiniMax AI adalah platform AI multimodal yang mendukung pembuatan video, suara, dan konten kreatif lain dalam satu ekosistem.',
    features: [
      'Generasi video dan elemen media berbasis AI',
      'Dukungan produksi konten multimodal',
    ],
    plans: [
      { group: 'MiniMax AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten video dan audio, pebisnis, tim kreatif, dan freelancer',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'mootion', name: 'Mootion AI', cat: 'ai', domain: 'mootion.com',
    tagline: 'Konten animasi & gerakan visual AI',
    desc: 'Mootion AI adalah alat berbasis AI yang membantu membuat animasi dan konten visual bergerak untuk kebutuhan media sosial dan promosi.',
    features: [
      'Pembuatan konten animasi dan gerak berbasis AI',
      'Mempercepat produksi visual dinamis',
    ],
    plans: [
      { group: 'Mootion AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten, animator, marketer, pemilik bisnis, dan freelancer video',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'myclaw', name: 'MyClaw AI', cat: 'ai', domain: 'myclaw.ai',
    tagline: 'Asisten & otomatisasi tugas AI',
    desc: 'MyClaw AI adalah layanan asisten berbasis AI yang membantu mempermudah berbagai tugas, ideasi, dan pekerjaan harian secara lebih praktis.',
    features: [
      'Akses fitur asisten AI untuk kebutuhan harian',
      'Bantuan ide, teks, dan alur kerja praktis',
    ],
    plans: [
      { group: 'MyClaw AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk pelajar, mahasiswa, freelancer, kreator konten, dan pemilik bisnis',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'pixmax', name: 'PixMax AI', cat: 'ai', domain: 'pixmax.ai',
    tagline: 'Pengolahan & peningkatan kualitas gambar',
    desc: 'PixMax AI adalah alat berbasis AI yang berfokus pada pembuatan dan peningkatan kualitas visual, termasuk penyempurnaan gambar agar terlihat lebih tajam dan rapi.',
    features: [
      'Pemrosesan dan peningkatan gambar berbasis AI',
      'Hasil visual lebih rapi dan tajam',
    ],
    plans: [
      { group: 'PixMax AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten, desainer grafis, pelapak online, dan pemilik bisnis',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'reve', name: 'Reve AI', cat: 'ai', domain: 'reve.com',
    tagline: 'Gambar & desain visual berkualitas',
    desc: 'Reve AI adalah generator gambar berbasis AI yang dirancang untuk menghasilkan visual estetis dan siap pakai untuk berbagai kebutuhan kreatif.',
    features: [
      'Generasi gambar berbasis AI dari teks',
      'Hasil visual siap digunakan untuk berbagai proyek',
    ],
    plans: [
      { group: 'Reve AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten, desainer, marketer, dan pemilik bisnis',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'runninghub', name: 'RunningHub AI', cat: 'ai', domain: 'runninghub.ai',
    tagline: 'Workflow AI & ComfyUI di cloud',
    desc: 'RunningHub AI adalah platform cloud untuk menjalankan alur kerja (workflow) AI seperti ComfyUI tanpa perlu perangkat keras lokal yang berat.',
    features: [
      'Eksekusi workflow dan generasi gambar/video AI di cloud',
      'Akses cepat tanpa membebani hardware perangkat sendiri',
    ],
    plans: [
      { group: 'RunningHub AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator visual AI, desainer, animator, freelancer, dan studio konten kreatif',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'scispace', name: 'SciSpace AI', cat: 'ai', domain: 'scispace.com',
    tagline: 'Membaca & meriset jurnal ilmiah',
    desc: 'SciSpace AI adalah asisten riset berbasis AI yang membantu membaca paper ilmiah, menjelaskan istilah sulit, dan mengekstrak informasi penting dari jurnal/PDF.',
    features: [
      'Tanya-jawab dan penjelasan isi jurnal/PDF ilmiah dengan AI',
      'Bantuan ekstraksi informasi dan literatur riset',
    ],
    plans: [
      { group: 'SciSpace AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk mahasiswa penyusun skripsi/tesis, peneliti, dosen, dan akademisi',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'supercool', name: 'SuperCool AI', cat: 'ai', domain: 'supercool.com',
    tagline: 'Gambar & elemen kreatif AI',
    desc: 'SuperCool AI adalah platform AI kreatif yang membantu menghasilkan gambar dan konsep visual secara cepat untuk kebutuhan konten digital.',
    features: [
      'Generasi gambar berbasis AI',
      'Alat bantu ide dan visual cepat',
    ],
    plans: [
      { group: 'SuperCool AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten media sosial, pelajar, mahasiswa, dan pemilik bisnis kecil',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'uncensored', name: 'Uncensored AI', cat: 'ai', domain: 'uncensored.com',
    tagline: 'Chat AI tanpa filter ketat standar',
    desc: 'Uncensored AI adalah layanan asisten percakapan AI yang menawarkan respons lebih terbuka dengan pembatasan yang lebih longgar dibanding chatbot umum.',
    features: [
      'Chat berbasis AI dengan tingkat penyaringan lebih longgar',
      'Eksplorasi ide dan teks lebih fleksibel',
    ],
    plans: [
      { group: 'Uncensored AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk penulis fiksi, kreator konsep bebas, dan pengguna yang menguji variasi prompt',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'viggle', name: 'Viggle AI', cat: 'ai', domain: 'viggle.ai',
    tagline: 'Animasi karakter & transfer gerakan',
    desc: 'Viggle AI adalah alat AI yang memudahkan pembuatan animasi karakter dan transfer gerakan dari video referensi ke karakter pilihan.',
    features: [
      'Animasi karakter dan motion transfer berbasis AI',
      'Pembuatan konten video gerak lebih cepat',
    ],
    plans: [
      { group: 'Viggle AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten meme, hiburan, dan video pendek, animator, dan editor video',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'wayin', name: 'Wayin AI', cat: 'ai', domain: 'wayin.ai',
    tagline: 'Produktivitas & kreasi berbasis AI',
    desc: 'Wayin AI adalah platform berbasis AI yang membantu mempercepat pembuatan konten, ideasi, dan pekerjaan kreatif maupun produktivitas harian.',
    features: [
      'Akses fitur generasi dan bantuan AI',
      'Dukungan ideasi dan produktivitas harian',
    ],
    plans: [
      { group: 'Wayin AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk pelajar, mahasiswa, freelancer, pekerja kreatif, dan pemilik bisnis',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: 'xbrush', name: 'XBrush AI', cat: 'ai', domain: 'xbrush.ai',
    tagline: 'Edit gambar, retouching & efek visual',
    desc: 'XBrush AI adalah alat berbasis AI yang membantu pengeditan gambar, kuas/efek cerdas, dan penyempurnaan visual untuk kebutuhan desain dan konten.',
    features: [
      'Fitur penyuntingan dan efek gambar berbasis AI',
      'Proses edit visual lebih efisien',
    ],
    plans: [
      { group: 'XBrush AI', info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      'Cocok untuk kreator konten, desainer grafis, pelapak online, dan marketer',
      'Harga dan ketersediaan tanya admin',
    ],
  },

  /* ===================================================================
     STREAMING APPS
     =================================================================== */
  {
    id: 'netflix', name: 'Netflix', cat: 'streaming', domain: 'netflix.com', badge: 'Best Seller',
    tagline: 'Film & series original dunia',
    desc: 'Netflix adalah layanan streaming film, series, dokumenter dan anime dengan ribuan judul original seperti Stranger Things, Squid Game, Wednesday, serta film-film Indonesia. Akun strong, tidak perlu VPN dan tidak gampang keluar sendiri.',
    features: [
      'Ribuan film, series & dokumenter original Netflix',
      'Kualitas HD hingga Ultra HD (tergantung paket)',
      'Bisa download untuk nonton offline',
      'Bisa perpanjang di email yang sama tiap bulan (Netflix Indonesia)',
    ],
    plans: [
      { group: 'Netflix Sharing', info: '1p2u = 1 profil untuk 2 user · 1p1u = 1 profil untuk 1 user · Semi private = 1 profil login 2 device (tidak boleh nonton bersamaan).',
        items: [
          { d: '1 Hari',   p: 6000 },
          { d: '3 Hari',   p: 12000 },
          { d: '1 Minggu', p: 18000 },
          { d: '1 Bulan',  p: 35000,  f: '1 profil 2 user (1p2u)' },
          { d: '1 Bulan',  p: 45000, f: '1 profil 1 user (1p1u)' },
          { d: '1 Bulan',  p: 55000, f: 'Semi private' },
        ] },
      { group: 'Netflix Anti Limit', info: '1 akun diisi 4 profil, setiap profil 1 user. Lebih aman dari screen limit.',
        items: [
          { d: '1 Hari',   p: 12000 },
          { d: '3 Hari',   p: 15000 },
          { d: '1 Minggu', p: 35000 },
          { d: '1 Bulan',  p: 70000 },
        ] },
    ],
    notes: [
      'Login email + password/kode',
      'Akun strong, tidak ribet pakai VPN, tidak gampang keluar sendiri',
      'Mau nonton di luar negeri? Konfirmasi dulu, akan diberikan akun khusus',
      'Bisa perpanjang di email yang sama tiap bulannya (khusus Netflix Indonesia)',
      '1p1u: history tontonan tidak tercampur. Tetap ada risiko screen limit, tetapi lebih kecil daripada 1p2u',
      '1p1u / 1p2u maks login 1 device & jangan keluar-masuk',
    ],
  },

  {
    id: 'disney', name: 'Disney+ Hotstar', cat: 'streaming', domain: 'hotstar.com',
    tagline: 'Disney, Pixar, Marvel, Star Wars & NatGeo',
    desc: 'Disney+ Hotstar menghadirkan film & series dari Disney, Pixar, Marvel, Star Wars, National Geographic, serta beberapa film & series lokal Indonesia. Akun legal, minim problem dan bisa diperpanjang berbulan-bulan.',
    features: [
      'Film & series Disney, Pixar, Marvel, Star Wars, National Geographic',
      'Beberapa film & series lokal Indonesia',
      'Akun legal, minim problem',
      'Bisa perpanjang di bulan-bulan selanjutnya',
    ],
    plans: [
      { group: 'Disney+ Sharing', info: '1 akun 6–8 user, maks login 1 device & jangan keluar-masuk.',
        items: [
          { d: '1 Hari',   p: 5000 },
          { d: '3 Hari',   p: 12000 },
          { d: '1 Minggu', p: 20000 },
          { d: '1 Bulan',  p: 40000 },
        ] },
      { group: 'Disney+ Anti Limit', info: '1 akun hanya 4 user, lebih minim screen limit.',
        items: [
          { d: '1 Hari',   p: 8000 },
          { d: '3 Hari',   p: 16000 },
          { d: '7 Hari',   p: 25000 },
          { d: '1 Bulan',  p: 60000 },
        ] },
    ],
    notes: [
      'Akun legal, minim problem & bisa perpanjang berbulan-bulan selanjutnya',
      'Sharing = 6–8 user, maks login 1 device & jangan keluar-masuk',
      'Anti limit = 4 user',
    ],
  },

  {
    id: 'hbo', name: 'HBO Max', cat: 'streaming', domain: 'hbomax.com',
    tagline: 'Series premium HBO, DC & Warner Bros',
    desc: 'HBO Max berisi series & film premium seperti House of the Dragon, The Last of Us, Game of Thrones, film DC dan Warner Bros. Tersedia paket Standar dan Ultimate.',
    features: [
      'Series HBO Original, film DC & Warner Bros',
      'Standar: resolusi 1080p, batas 30 unduhan',
      'Ultimate: resolusi 4K UHD, batas 100 unduhan',
    ],
    plans: [
      { group: 'HBO Max Sharing', info: 'Akun seller.',
        items: [
          { d: '7 Hari', p: 25000, f: 'Standar Sharing — 1080p' },
          { d: '7 Hari', p: 35000, f: 'Standar Antilimit — 1080p' },
          { d: '1 Bulan', p: 35000, f: 'Standar Sharing — 1080p' },
          { d: '1 Bulan', p: 45000, f: 'Standar Antilimit — 1080p' },
          { d: '1 Hari', p: 15000, f: 'Ultimate Sharing — 4K UHD' },
          { d: '1 Hari', p: 20000, f: 'Ultimate Antilimit — 4K UHD' },
          { d: '3 Hari', p: 20000, f: 'Ultimate Sharing — 4K UHD' },
          { d: '3 Hari', p: 30000, f: 'Ultimate Antilimit — 4K UHD' },
          { d: '7 Hari', p: 30000, f: 'Ultimate Sharing — 4K UHD' },
          { d: '7 Hari', p: 40000, f: 'Ultimate Antilimit — 4K UHD' },
          { d: '1 Bulan', p: 40000, f: 'Ultimate Sharing — 4K UHD' },
          { d: '1 Bulan', p: 50000, f: 'Ultimate Antilimit — 4K UHD' },
        ] },
    ],
    notes: [
      'Akun seller',
      'Standar: screen limit jika 2 device aktif, resolusi 1080p, batas 30 unduhan',
      'Ultimate: screen limit jika 4 device aktif, resolusi 4K UHD, batas 100 unduhan',
    ],
  },

  {
    id: 'prime', name: 'Prime Video', cat: 'streaming', domain: 'primevideo.com',
    tagline: 'Film populer & original Amazon',
    desc: 'Amazon Prime Video menyediakan banyak film populer serta judul eksklusif yang hanya ada di Prime seperti The Boys, Reacher, dan The Rings of Power.',
    features: [
      'Banyak film & series populer',
      'Judul eksklusif Amazon Original',
      'Bisa download untuk nonton offline',
    ],
    plans: [
      { group: 'Prime Video', info: 'Pilih sharing anti limit atau private.',
        items: [
          { d: '1 Bulan', p: 25000, f: 'Sharing anti limit' },
          { d: '1 Bulan', p: 35000, f: 'Private — maks 3 device' },
        ] },
    ],
    notes: [
      'Sharing maks login 1 device & jangan keluar-masuk',
      'Private maks login 3 device',
    ],
  },

  {
    id: 'vidio', name: 'Vidio Platinum', cat: 'streaming', domain: 'vidio.com',
    tagline: 'Sepak bola, sinetron & film Indonesia',
    desc: 'Vidio Platinum memberi akses ke Vidio Original, film & sinetron Indonesia, drama Asia, serta siaran olahraga (tergantung paket). Tersedia paket Mobile (HP/tablet) dan All Device (termasuk TV & laptop).',
    features: [
      'Vidio Original, film & series Indonesia',
      'Drama Korea, anime & film Hollywood pilihan',
      'Mobile: khusus HP/tablet · All Device: HP, tablet, TV & laptop',
      'Bebas iklan',
    ],
    plans: [
      { group: 'Platinum Mobile — Private', info: 'Khusus HP/tablet.',
        items: [
          { d: '1 Hari',   p: 10000 },
          { d: '3 Hari',   p: 15000 },
          { d: '1 Minggu', p: 25000 },
          { d: '1 Bulan',  p: 40000 },
        ] },
      { group: 'Platinum All Device — Sharing', info: 'Bisa di HP, tablet, TV & laptop.',
        items: [
          { d: '1 Hari',   p: 10000 },
          { d: '3 Hari',   p: 15000 },
          { d: '7 Hari',   p: 25000 },
          { d: '1 Bulan',  p: 35000 },
        ] },
      { group: 'Platinum All Device — Private', info: 'Akun private semua device.',
        items: [
          { d: '1 Hari',   p: 20000 },
          { d: '3 Hari',   p: 25000 },
          { d: '7 Hari',   p: 30000 },
          { d: '1 Bulan',  p: 55000 },
        ] },
    ],
    notes: [
      'Akun dari seller',
      'Maks nonton 1 device di waktu yang sama',
      'Akun private tidak boleh dijual kembali sebagai sharing',
      'Paket Mobile hanya bisa di HP/tablet',
    ],
  },

  {
    id: 'visionplus', name: 'Vision+', cat: 'streaming', domain: 'visionplus.id',
    tagline: 'TV, sports & original series',
    desc: 'Vision+ menyediakan siaran TV nasional & internasional, Vision+ Originals, serta paket Premium Sports dengan siaran olahraga lengkap.',
    features: [
      'Siaran TV nasional & internasional',
      'Vision+ Originals & film pilihan',
      'Premium Sports: semua channel olahraga, Bundesliga, Timnas Indonesia AFF 2026 termasuk beIN Sports',
    ],
    plans: [
      { group: 'Vision+ Premium', info: 'Akun seller.',
        items: [
          { d: '1 Bulan', p: 25000, f: 'Sharing' },
          { d: '1 Bulan', p: 50000, f: 'Private' },
          { d: '1 Bulan', p: 60000, f: 'Sharing Premium Sports' },
          { d: '1 Bulan', p: 75000, f: 'Premium' },
        ] },
    ],
    notes: [
      'Akun seller',
      'Sharing maks login 1 device & jangan keluar-masuk',
      'Premium Sports termasuk semua channel olahraga, Bundesliga, dan Timnas Indonesia AFF 2026 termasuk beIN Sports',
    ],
  },

  {
    id: 'viu', name: 'Viu', cat: 'streaming', domain: 'viu.com',
    tagline: 'Drakor, dracin & drama Thailand',
    desc: 'Viu Premium adalah platform streaming drama Asia (Korea, China, Thailand, dll) dengan subtitle Indonesia, bebas iklan dan bisa download untuk ditonton offline.',
    features: [
      'Banyak drama Asia: drakor, dracin, Thailand, dll',
      'Nonton bebas iklan',
      'Download video & nonton offline',
      'Episode terbaru tayang cepat',
    ],
    plans: [
      { group: 'Viu Premium', info: 'Akun private dari seller.',
        items: [
          { d: '1 Bulan',  p: 15000 },
          { d: '2 Bulan',  p: 20000 },
          { d: '3 Bulan',  p: 25000 },
          { d: '6 Bulan',  p: 40000 },
          { d: '8 Bulan',  p: 50000 },
          { d: '1 Tahun',  p: 60000 },
          { d: 'Lifetime', p: 70000, f: 'Garansi 1 tahun' },
        ] },
    ],
    notes: [
      'Akun private dari seller',
      'Maks login 1 device & jangan keluar-masuk',
      'Lifetime = seumur hidup (garansi 1 tahun)',
    ],
  },

  {
    id: 'wetv', name: 'WeTV', cat: 'streaming', domain: 'wetv.vip',
    tagline: 'Drama China, Asia & WeTV Original',
    desc: 'WeTV VIP menghadirkan drama China, drama Asia, anime, serta WeTV Original Indonesia. Nonton lebih awal, bebas iklan dan support semua device.',
    features: [
      'Drama China, Asia & WeTV Original',
      'Nonton episode lebih awal & bebas iklan',
      'Support login all device (HP/tablet/TV/laptop)',
    ],
    plans: [
      { group: 'WeTV VIP', info: 'Sharing / anti limit / private dari seller.',
        items: [
          { d: '1 Bulan', p: 15000, f: 'Sharing' },
          { d: '1 Bulan', p: 25000, f: 'Anti limit' },
          { d: '1 Bulan', p: 45000, f: 'Private — maks 2 device' },
        ] },
    ],
    notes: [
      'Sharing/private akun dari seller',
      'Sharing & anti limit maks login 1 device & jangan keluar-masuk. Private maks login 2 device',
      'Sharing berisiko screen limit jika 2 device aktif bersamaan',
    ],
  },

  {
    id: 'iqiyi', name: 'iQIYI', cat: 'streaming', domain: 'iq.com',
    tagline: 'Dracin, drakor & anime',
    desc: 'iQIYI Premium menyediakan banyak drama Asia (dracin, drakor), anime dan variety show. Skip iklan, nonton lebih awal, unduh konten VIP dan kualitas Full HD hingga Ultra HD.',
    features: [
      'Banyak drama Asia: dracin, drakor, anime, dll',
      'Skip iklan & nonton episode lebih awal',
      'Unduh konten VIP',
      'Kualitas Full HD / Ultra HD',
    ],
    plans: [
      { group: 'iQIYI Premium', info: 'Akun seller.',
        items: [
          { d: '1 Bulan', p: 20000, f: 'Sharing' },
          { d: '1 Bulan', p: 25000, f: 'Anti limit' },
          { d: '1 Bulan', p: 35000, f: 'Private — 4 device bersamaan' },
        ] },
    ],
    notes: [
      'Akun seller',
      'Sharing maks login 1 device & jangan keluar-masuk',
      'Private maks nonton di 4 device bersamaan',
    ],
  },

  {
    id: 'youku', name: 'Youku', cat: 'streaming', domain: 'youku.tv',
    tagline: 'Film & drama Asia',
    desc: 'Youku VIP berisi banyak pilihan film dan drama Asia, termasuk drakor, dracin dan anime.',
    features: [
      'Drama China, Korea & anime',
      'Bebas iklan',
      'Kualitas HD',
    ],
    plans: [
      { group: 'Youku VIP Sharing', info: 'Sharing akun seller.',
        items: [
          { d: '1 Bulan', p: 15000 },
          { d: '3 Bulan', p: 25000 },
          { d: '1 Tahun', p: 45000 },
        ] },
    ],
    notes: [
      'Sharing akun seller',
      'Maks login 1 device & jangan keluar-masuk',
    ],
  },

  {
    id: 'loklok', name: 'Loklok', cat: 'streaming', domain: 'loklok.com',
    tagline: 'Film, drama & anime dalam satu aplikasi',
    desc: 'Loklok adalah aplikasi streaming film, drama Asia, anime dan series dengan subtitle. Tersedia paket Basic dan Standar.',
    features: [
      'Film, drama Asia, anime & series',
      'Bisa di HP/tablet/TV/laptop (tergantung device)',
    ],
    plans: [
      { group: 'Loklok Sharing', info: 'Sharing akun seller.',
        items: [
          { d: '1 Bulan', p: 25000, f: 'Basic' },
          { d: '1 Bulan', p: 35000, f: 'Standar' },
        ] },
    ],
    notes: [
      'Sharing akun seller, maks login 1 device & jangan keluar-masuk',
      'iOS dipastikan TIDAK bisa, beberapa Android/laptop juga tidak bisa',
      'WAJIB uji coba dulu pakai akun sendiri. Kalau tidak bisa, jangan dibeli',
    ],
  },

  {
    id: 'bstation', name: 'Bstation', cat: 'streaming', domain: 'bilibili.tv',
    tagline: 'Anime & donghua dari Bilibili',
    desc: 'Bstation (Bilibili) Premium adalah aplikasi nonton anime, video kreator, dan drama dari Bilibili dengan subtitle Indonesia. Nonton episode premium, bebas iklan dan kualitas tinggi.',
    features: [
      'Anime, video kreator & drama episode premium',
      'Bebas iklan',
      'Kualitas video hingga 1080p',
      'Download untuk nonton offline',
    ],
    plans: [
      { group: 'Bstation Premium', info: 'Sharing akun seller.',
        items: [
          { d: '1 Bulan', p: 25000 },
          { d: '3 Bulan', p: 35000 },
          { d: '1 Tahun', p: 45000 },
        ] },
    ],
    notes: [
      'Sharing akun seller',
      'Maks login 1 device & jangan keluar-masuk',
    ],
  },

  {
    id: 'wibuku', name: 'Wibuku', cat: 'streaming', domain: 'wibuku.com',
    tagline: 'Nonton anime tanpa iklan',
    desc: 'Wibuku Premium untuk nonton anime tanpa iklan, bisa download, kualitas HD+, akses prioritas untuk konten pilihan dan server cepat.',
    features: [
      'Nonton anime tanpa iklan',
      'Bisa download',
      'Kualitas HD+',
      'Akses prioritas konten pilihan & server cepat',
    ],
    plans: [
      { group: 'Wibuku Sharing', info: 'Akun seller.',
        items: [
          { d: '1 Bulan', p: 30000 },
        ] },
    ],
    notes: [
      'Akun seller, maks login 1 device & jangan keluar-masuk',
    ],
  },

  {
    id: 'reelshort', name: 'ReelShort', cat: 'streaming', domain: 'reelshort.com',
    tagline: 'Drama pendek vertikal',
    desc: 'ReelShort VIP untuk menonton drama pendek format vertikal (short drama) tanpa perlu membuka episode satu per satu dengan koin.',
    features: [
      'Akses episode drama pendek VIP',
      'Tanpa perlu beli koin per episode',
    ],
    plans: [
      { group: 'ReelShort VIP 1', info: 'Akun sharing dari seller.',
        items: [
          { d: '1 Bulan', p: 35000, f: 'Sharing' },
        ] },
    ],
    notes: [
      'Akun sharing dari seller. Maks login 1x & jangan keluar-masuk',
      'Login via APK',
      'Limit jika ada 2 device aktif bersamaan. Akun sharing sering terkena limit',
    ],
  },

  {
    id: 'spotify', name: 'Spotify', cat: 'streaming', domain: 'spotify.com', badge: 'Best Seller',
    tagline: 'Musik & podcast tanpa iklan',
    desc: 'Spotify Premium memberi akses jutaan lagu & podcast tanpa iklan, skip lagu tanpa batas, download untuk diputar offline, dan kualitas audio tinggi.',
    features: [
      'Dengar musik tanpa iklan',
      'Skip lagu tanpa batas & putar lagu apa saja',
      'Download untuk didengar offline',
      'Kualitas audio tinggi',
    ],
    plans: [
      { group: 'Spotify Premium Indplan', info: 'Individual plan akun seller, aman dari limit screen.',
        items: [
          { d: '1 Hari',   p: 6000 },
          { d: '3 Hari',   p: 10000 },
          { d: '1 Minggu', p: 18000 },
          { d: '1 Bulan',  p: 35000 },
          { d: '2 Bulan',  p: 58000 },
        ] },
    ],
    notes: [
      'Indplan akun seller, maks login 1 device & jangan keluar-masuk. Aman dari limit screen',
      'Agar playlist tidak hilang saat ganti akun: bagikan tautan playlist, buat playlist kolaboratif, atau salin langsung ke akun baru',
    ],
  },

  {
    id: 'youtube', name: 'YouTube Premium', cat: 'streaming', domain: 'youtube.com',
    tagline: 'YouTube + YouTube Music tanpa iklan',
    desc: 'YouTube Premium memberi pengalaman YouTube tanpa iklan, putar di latar belakang, download video, plus YouTube Music Premium dalam 1 paket.',
    features: [
      'Nonton YouTube tanpa iklan',
      'Putar di latar belakang (layar mati / buka app lain)',
      'Download video untuk ditonton offline',
      'Termasuk YouTube Music Premium',
    ],
    plans: [
      { group: 'Jasa Payment (akun sendiri)', info: 'Akun milikmu sendiri di-upgrade ke Premium oleh admin.',
        items: [
          { d: '1 Bulan', p: 20000, f: 'Indplan' },
          { d: '3 Bulan', p: 45000, f: 'Indplan — bisa renew' },
          { d: '3 Bulan', p: 60000, f: 'Indplan — no renew' },
        ] },
      { group: 'Akun YouTube (dari seller)', info: 'Akun disediakan oleh seller.',
        items: [
          { d: '1 Bulan', p: 25000, f: 'Indplan' },
          { d: '3 Bulan', p: 40000, f: 'Indplan' },
        ] },
    ],
    notes: [
      'YouTube Premium + YouTube Music dalam 1 paket',
      'Jasa payment wajib kirim email + password agar admin bisa login & upgrade Premium',
    ],
  },

  /* ===================================================================
     EDU NEEDS
     =================================================================== */
  {
    id: 'duolingo', name: 'Duolingo', cat: 'edu', domain: 'duolingo.com',
    tagline: 'Belajar bahasa tanpa batas',
    desc: 'Duolingo Super/Max untuk belajar bahasa asing tanpa batas. Akun kamu sendiri diundang ke family plan dengan durasi full.',
    features: [
      'Pelajaran full & bebas iklan',
      'Kesalahan / nyawa tak terbatas',
      'Coba level Legendary tanpa permata',
      'Pakai akun sendiri (progress aman)',
    ],
    plans: [
      { group: 'Duolingo Family (invite)', info: 'Invite akun buyer ke family, durasi full.',
        items: [
          { d: '1 Bulan',  p: 20000 },
          { d: '2 Bulan',  p: 30000 },
          { d: '12 Bulan', p: 80000 },
        ] },
    ],
    notes: [
      'Invite akun buyer ke family, durasi full',
    ],
  },

  {
    id: 'grammarly', name: 'Grammarly', cat: 'edu', domain: 'grammarly.com',
    tagline: 'Cek grammar, parafrase & plagiarisme',
    desc: 'Grammarly Premium membantu mendeteksi & memperbaiki tata bahasa, ejaan dan nada tulisan (paling optimal untuk bahasa Inggris), plus parafrase, cek plagiarisme/AI dan sitasi otomatis.',
    features: [
      'Deteksi & perbaikan tata bahasa, ejaan, nada bicara',
      'Parafrase & saran penulisan personal',
      'Cek plagiarisme & deteksi AI',
      '2.000 prompt AI per bulan',
      'Sitasi APA, MLA & Chicago',
    ],
    plans: [
      { group: 'Grammarly Premium', info: 'Pilihan sharing dan private.',
        items: [
          { d: '1 Bulan', p: 25000, f: 'Sharing' },
          { d: '1 Bulan', p: 55000, f: 'Private — maks 3 device' },
        ] },
    ],
    notes: [
      'Sharing maks login 1 device & jangan keluar-masuk',
      'Private maks login 3 device',
      'Paling optimal untuk bahasa Inggris',
    ],
  },

  {
    id: 'deepl', name: 'DeepL Pro', cat: 'edu', domain: 'deepl.com',
    tagline: 'Penerjemah AI paling natural',
    desc: 'DeepL Pro adalah penerjemah berbasis AI yang terkenal akurat & natural. Translate dan perbaiki tulisan tanpa batas, serta atur glosarium sendiri.',
    features: [
      'Translate teks tanpa batas',
      'Perbaiki tulisan (DeepL Write) tanpa batas',
      'Atur glosarium sendiri',
      'Translate dokumen dengan format tetap rapi',
    ],
    plans: [
      { group: 'DeepL Pro', info: 'Pilihan sharing dan private.',
        items: [
          { d: '1 Bulan', p: 20000, f: 'Sharing' },
          { d: '1 Bulan', p: 30000, f: 'Private — email customer' },
        ] },
    ],
    notes: [
      'Meskipun private, maks login 1 device & jangan keluar-masuk',
    ],
  },

  {
    id: 'scribd', name: 'Scribd', cat: 'edu', domain: 'scribd.com',
    tagline: 'Perpustakaan digital dokumen & buku',
    desc: 'Scribd adalah perpustakaan digital berisi jutaan dokumen, e-book, audiobook dan jurnal. Cocok untuk riset & tugas kuliah.',
    features: [
      'Membaca & riset perpustakaan bebas iklan',
      'Download dokumen, buku & audio tanpa harus upload file',
      'Sinkronisasi di HP, tablet & PC',
    ],
    plans: [
      { group: 'Scribd', info: 'Pilihan sharing dan private.',
        items: [
          { d: '1 Bulan', p: 20000, f: 'Sharing' },
          { d: '1 Bulan', p: 35000, f: 'Private' },
        ] },
    ],
    notes: [
      'Bisa sinkronisasi di HP, tablet & PC, tapi hanya bisa aktif di 1 device secara bersamaan',
    ],
  },

  {
    id: 'wattpad', name: 'Wattpad Premium', cat: 'edu', domain: 'wattpad.com',
    tagline: 'Baca ribuan cerita tanpa iklan',
    desc: 'Wattpad Premium untuk membaca ribuan cerita tanpa iklan, bisa memberi komentar dan mendukung penulis favorit. Cocok untuk pembaca.',
    features: [
      'Baca ribuan cerita tanpa iklan',
      'Beri komentar & dukung penulis favorit',
      'Koin bonus untuk cerita berbayar',
    ],
    plans: [
      { group: 'Wattpad Sharing', info: 'Sharing akun seller.',
        items: [
          { d: '1 Bulan', p: 15000 },
          { d: '3 Bulan', p: 40000 },
        ] },
    ],
    notes: [
      'Sharing akun seller, cocok untuk pembaca, tidak direkomendasikan untuk penulis',
      'Renewal setiap minggu untuk perpanjang durasi',
      'Maks login 1 device & jangan keluar-masuk',
    ],
  },

  {
    id: 'm365', name: 'Microsoft 365', cat: 'edu', domain: 'microsoft.com',
    tagline: 'Word, Excel, PowerPoint + OneDrive 1 TB',
    desc: 'Microsoft 365 Family memberi akses aplikasi Office lengkap (Word, Excel, PowerPoint, Outlook, dll) di laptop, tablet dan HP sekaligus, plus OneDrive 1 TB. Akun kamu sendiri diundang ke family.',
    features: [
      'Install Word, Excel, PowerPoint, Outlook, dll di semua device',
      'Bonus OneDrive 1 TB',
      'Terintegrasi dengan Claude (jika berlangganan)',
      'Keamanan lebih terjamin (akun sendiri)',
    ],
    plans: [
      { group: 'Microsoft 365 Family (invite)', info: 'Invite akun buyer ke family.',
        items: [
          { d: '1 Bulan', p: 15000 },
        ] },
    ],
    notes: [
      'Invite akun buyer ke family',
    ],
  },

  {
    id: 'wps', name: 'WPS Office', cat: 'edu', domain: 'wps.com',
    tagline: 'Office ringan, PDF tools lengkap',
    desc: 'WPS Office Premium adalah aplikasi office ringan untuk dokumen, spreadsheet, presentasi dan PDF, dengan fitur premium seperti edit & konversi PDF, template premium dan tanpa iklan.',
    features: [
      'Dokumen, spreadsheet, presentasi & PDF',
      'Edit, konversi & gabung PDF',
      'Template premium & tanpa iklan',
      'Bisa all device (HP, tablet, laptop via APK)',
    ],
    plans: [
      { group: 'WPS Office Premium', info: 'Pilihan sharing dan private.',
        items: [
          { d: '1 Bulan', p: 20000, f: 'Sharing' },
          { d: '1 Bulan', p: 40000, f: 'Private' },
        ] },
    ],
    notes: [
      'Bisa all device (HP, tablet, laptop via APK)',
      'Maks login 1x & jangan keluar-masuk',
    ],
  },

  {
    id: 'zoom', name: 'Zoom', cat: 'edu', domain: 'zoom.us',
    tagline: 'Meeting & webinar tanpa batas waktu',
    desc: 'Zoom Pro untuk meeting online, kelas, seminar & webinar tanpa batas 40 menit. Tersedia kapasitas 100 hingga 5.000 peserta.',
    features: [
      'Meeting tanpa batas waktu 40 menit',
      'Kapasitas 100 sampai 5.000 peserta',
      'Cloud recording, breakout room, polling',
      '300P ke atas: sistem sewa akun + kunci host',
    ],
    plans: [
      { group: 'Zoom 100 Peserta', info: 'Dikasih akun (email + password).',
        items: [
          { d: '14 Hari', p: 55000 },
          { d: '1 Bulan', p: 75000 },
        ] },
      { group: 'Zoom 300 Peserta', info: 'Sewa akun: dikasih link meeting + kunci host.',
        items: [
          { d: '1 Hari', p: 35000 },
          { d: '3 Hari', p: 70000 },
          { d: '7 Hari', p: 100000 },
        ] },
      { group: 'Zoom 500 Peserta', info: 'Sewa akun: dikasih link meeting + kunci host.',
        items: [
          { d: '1 Hari', p: 65000 },
          { d: '3 Hari', p: 100000 },
          { d: '7 Hari', p: 250000 },
        ] },
      { group: 'Zoom 1000 Peserta', info: 'Sewa akun: dikasih link meeting + kunci host.',
        items: [
          { d: '1 Hari', p: 115000 },
          { d: '3 Hari', p: 200000 },
          { d: '7 Hari', p: 335000 },
        ] },
      { group: 'Zoom 3000 Peserta', info: 'Harga dapat berubah sewaktu-waktu.',
        items: [
          { d: '1 Jam',  p: 1000000 },
          { d: '1 Hari', p: 2500000 },
          { d: '3 Hari', p: 4500000 },
          { d: '7 Hari', p: 6500000 },
        ] },
      { group: 'Zoom 5000 Peserta', info: 'Harga dapat berubah sewaktu-waktu.',
        items: [
          { d: '1 Jam',  p: 1500000 },
          { d: '1 Hari', p: 3000000 },
          { d: '3 Hari', p: 6000000 },
          { d: '7 Hari', p: 10000000 },
        ] },
    ],
    notes: [
      'P = peserta',
      '100P dikasih akun (email + password)',
      '300P ke atas sistem sewa akun dari seller, dikasih link meeting + kunci host',
      'Harga 3000P & 5000P bisa berubah sewaktu-waktu',
    ],
  },

  /* ===================================================================
     OTHERS — Desain, Editing & Utilitas
     =================================================================== */
  {
    id: 'canva', name: 'Canva Pro', cat: 'editing', domain: 'canva.com', badge: 'Best Seller',
    tagline: 'Desain grafis mudah & cepat',
    desc: 'Canva Pro membuka semua template, elemen, foto & font premium, plus fitur AI seperti Magic Studio, hapus background dan Magic Resize. Cocok untuk konten sosmed, presentasi, CV dan tugas.',
    features: [
      'Jutaan template, foto, elemen & font premium',
      'Hapus background 1 klik & Magic Resize',
      'Magic Studio (fitur AI Canva)',
      'Brand Kit & penyimpanan cloud',
      'Custom ukuran desain & remove objek',
    ],
    plans: [
      { group: 'Canva Pro', info: 'Pilihan member teams, designer teams, dan lifetime student.',
        items: [
          { d: '1 Bulan',  p: 12000, f: 'Member teams' },
          { d: '1 Bulan',  p: 14000, f: 'Designer teams' },
          { d: 'Lifetime', p: 25000, f: 'Student — tanpa garansi' },
        ] },
    ],
    notes: [
      'Member teams: akunmu diundang ke tim Canva Pro',
      'Designer teams: akses dengan role designer di tim',
      'Teams garansi 25 hari, bisa perpanjang di bulan selanjutnya',
      'Bonus storage s/d 1 TB dan cloud storage 500 GB',
      'Lifetime student tidak ada garansi',
    ],
  },

  {
    id: 'capcut', name: 'CapCut Pro', cat: 'editing', domain: 'capcut.com', badge: 'Best Seller',
    tagline: 'Edit video pro tanpa watermark',
    desc: 'CapCut Pro membuka semua efek, filter, transisi, template & fitur AI premium (auto caption, hapus background video, enhance kualitas) tanpa watermark. Tersedia paket Sharing, Private dan Ultra.',
    features: [
      'Semua efek, filter, transisi & template Pro',
      'Export tanpa watermark',
      'Fitur AI: auto caption, remove background, enhance video',
      'Penyimpanan cloud',
      'Ultra: semua fitur tertinggi dengan durasi full',
    ],
    plans: [
      { group: 'CapCut Pro — Sharing', info: 'Akun dipakai bersama.',
        items: [
          { d: '1 Hari', p: 10000 },
          { d: '3 Hari', p: 14000 },
          { d: '7 Hari', p: 20000 },
        ] },
      { group: 'CapCut Pro — Private', info: 'Akun untuk kamu sendiri.',
        items: [
          { d: '1 Hari',  p: 12000 },
          { d: '3 Hari',  p: 18000 },
          { d: '7 Hari',  p: 25000 },
          { d: '1 Bulan', p: 50000, f: 'Email seller' },
          { d: '1 Bulan', p: 65000, f: 'Invite email buyer, bisa perpanjang berkali-kali' },
        ] },
      { group: 'CapCut Ultra', info: 'Paket tertinggi CapCut.',
        items: [
          { d: '1 Bulan', p: 950000, f: 'Durasi full' },
        ] },
    ],
    notes: [
      'Private invite email buyer bisa diperpanjang berkali-kali',
    ],
  },

  {
    id: 'adobe', name: 'Adobe', cat: 'editing', domain: 'adobe.com',
    tagline: 'Lightroom, Express & Creative Cloud',
    desc: 'Paket aplikasi Adobe untuk fotografer, desainer & video editor: Lightroom Mobile untuk edit foto, Adobe Express untuk desain cepat, dan Creative Cloud All Apps (Photoshop, Illustrator, Premiere Pro, After Effects, dll).',
    features: [
      'Lightroom Mobile: preset, masking & edit foto premium',
      'Adobe Express: template & desain cepat',
      'Creative Cloud: Photoshop, Illustrator, Premiere Pro, After Effects & 20+ app',
      'Fitur AI Adobe Firefly',
    ],
    plans: [
      { group: 'Adobe', info: 'Pilihan sharing dan private.',
        items: [
          { d: '1 Tahun', p: 25000,  f: 'Lightroom Mobile' },
          { d: '1 Bulan', p: 30000,  f: 'Adobe Express' },
          { d: '1 Bulan', p: 180000, f: 'Creative Cloud Sharing' },
          { d: '1 Bulan', p: 250000, f: 'Creative Cloud Private' },
        ] },
    ],
    notes: [
      'Sharing 2 user, anti limit. Maks login 1 device & jangan keluar-masuk',
      'Private maks login 2 device',
      'Paket individual paid account, bukan free trial. Akun super stabil',
      'Bisa perpanjang di email yang sama beberapa bulan selanjutnya',
      'Adobe Express include Premiere Mobile, Photoshop Mobile, Acrobat, Firefly, Behance, Portfolio & cloud storage 100 GB. Aplikasi mobile hanya bisa di HP/tablet',
      'Adobe Creative Cloud include 20+ aplikasi Adobe (semua aplikasi Adobe ada di sini)',
    ],
  },

  {
    id: 'autodesk', name: 'Autodesk', cat: 'editing', domain: 'autodesk.com',
    tagline: 'AutoCAD, 3ds Max, Revit & lainnya',
    desc: 'Lisensi Autodesk untuk software desain & engineering seperti AutoCAD, 3ds Max, Maya, Revit dan Fusion. Cocok untuk mahasiswa teknik, arsitek & desainer 3D.',
    features: [
      '34 aplikasi Autodesk, termasuk AutoCAD, Revit, 3ds Max, Maya & Fusion',
      'Software desain 2D/3D & engineering',
    ],
    plans: [
      { group: 'Autodesk', info: 'Termasuk 34 aplikasi Autodesk.',
        items: [
          { d: '1 Bulan', p: 30000 },
          { d: '3 Bulan', p: 60000 },
          { d: '1 Tahun', p: 150000 },
        ] },
    ],
    notes: [
      'Termasuk: 3ds Max, Alias AutoStudio, Arnold, AutoCAD (including Specialized Toolsets), AutoCAD LT, CFD Ultimate, Civil 3D, Cloud Worksharing, Fabrication CADmep, Flame, Forma Site Design, Forma for Construction, Fusion, Fusion with FeatureCAM, Golaem, InfraWorks, Inventor CAM Ultimate, Inventor Nastran, Inventor Nesting, Inventor Professional, Inventor Tolerance Analysis, Maya, MotionBuilder, Mudbox, Navisworks Manage, Point Layout, PowerInspect Ultimate, PowerShape Ultimate, ReCap Pro, Revit, Robot Structural Analysis Professional, Structural Bridge Design, VRED Professional, Vehicle Tracking',
    ],
  },

  {
    id: 'alight', name: 'Alight Motion', cat: 'editing', domain: 'alightmotion.com',
    tagline: 'Motion graphic & edit video di HP',
    desc: 'Alight Motion Premium untuk membuat motion graphic, animasi & edit video di HP tanpa watermark, dengan semua efek dan export kualitas tinggi.',
    features: [
      'Tanpa watermark',
      'Semua efek & preset premium',
      'Keyframe animation & motion graphic',
      'Export kualitas tinggi',
    ],
    plans: [
      { group: 'Alight Motion Premium', info: 'Pilihan sharing dan private.',
        items: [
          { d: '1 Tahun', p: 30000, f: 'Sharing' },
          { d: '1 Tahun', p: 50000, f: 'Private' },
          { d: '1 Tahun', p: 50000, f: 'Private email buyer' },
        ] },
    ],
    notes: [
      'Sharing maks login 1 device, jangan keluar-masuk',
      'Private maks login 3 device',
      'Akses tanpa watermark, efek/elemen berbayar, dan ekspor video resolusi tinggi',
      'Cocok untuk membuat animasi rumit & efek khusus',
    ],
  },

  {
    id: 'beautyplus', name: 'BeautyPlus Pro', cat: 'editing', domain: 'beautyplus.com',
    tagline: 'Edit foto & selfie dengan AI',
    desc: 'BeautyPlus Pro untuk edit selfie & foto dengan filter premium, retouch wajah otomatis dan fitur AI tanpa watermark.',
    features: [
      'Filter & efek premium',
      'Retouch wajah otomatis berbasis AI',
      'Tanpa watermark & tanpa iklan',
    ],
    plans: [
      { group: 'BeautyPlus Pro', info: 'Akun seller, maks login 1 device.',
        items: [
          { d: '1 Minggu', p: 15000 },
          { d: '1 Tahun',  p: 40000, f: 'Khusus iOS' },
          { d: 'Lifetime', p: 35000, f: 'Khusus iOS — tanpa garansi' },
        ] },
    ],
    notes: [
      'Akun seller',
      'Login 1 device & jangan keluar-masuk',
      'Setelah durasi habis, wajib SS logout',
      'Paket tahunan & lifetime khusus iOS',
      'Lifetime tidak ada garansi',
    ],
  },

  {
    id: 'dazzcam', name: 'Dazz Cam', cat: 'editing', domain: 'dazzcam.com',
    tagline: 'Kamera retro & film aesthetic',
    desc: 'Dazz Cam adalah aplikasi kamera bergaya retro/film analog dengan banyak preset kamera vintage untuk foto & video aesthetic.',
    features: [
      'Semua kamera & filter retro terbuka',
      'Efek film analog, light leak & date stamp',
      'Foto & video',
    ],
    plans: [
      { group: 'Dazz Cam', info: 'Akun seller, login wajib di iOS.',
        items: [
          { d: 'Lifetime', p: 30000, f: 'Tanpa garansi setelah berhasil login' },
        ] },
    ],
    notes: [
      'Akun seller',
      'Login WAJIB di iOS',
      'Tidak ada garansi setelah berhasil login',
    ],
  },

  {
    id: 'ibispaint', name: 'ibisPaint', cat: 'editing', domain: 'ibispaint.com',
    tagline: 'Aplikasi menggambar digital',
    desc: 'ibisPaint Prime untuk menggambar digital tanpa iklan dengan akses penuh ke semua kuas, materi dan fitur lengkap.',
    features: [
      'Menggambar bebas iklan',
      'Akses semua kuas & materi',
      'Fitur lengkap (filter, layer, dll)',
    ],
    plans: [
      { group: 'ibisPaint Prime', info: 'Sharing akun seller.',
        items: [
          { d: '1 Bulan', p: 15000 },
          { d: '3 Bulan', p: 20000 },
          { d: '1 Tahun', p: 40000, f: 'Khusus Android' },
        ] },
    ],
    notes: [
      'Sharing akun seller, maks login 1 device & jangan keluar-masuk',
      'Backup dulu project di akun lama sebelum pindah akun',
    ],
  },

  {
    id: 'procreate', name: 'Procreate', cat: 'editing', domain: 'procreate.com',
    tagline: 'Ilustrasi & animasi di iPad/iPhone',
    desc: 'Procreate adalah aplikasi ilustrasi profesional untuk Apple. Pilih salah satu: Procreate Pocket (iPhone), Procreate (iPad, untuk menggambar), atau Procreate Dreams (iPad, untuk animasi).',
    features: [
      'Procreate Pocket — untuk iPhone',
      'Procreate — untuk menggambar di iPad',
      'Procreate Dreams — untuk animasi di iPad',
      'Durasi lifetime, garansi 6 bulan',
    ],
    plans: [
      { group: 'Procreate (pilih salah satu)', info: 'Pocket / iPad / Dreams.',
        items: [
          { d: 'Lifetime', p: 45000, f: 'Pocket / iPad / Dreams' },
        ] },
    ],
    notes: [
      'Durasi lifetime/seumur hidup, garansi 6 bulan',
    ],
  },

  {
    id: 'picsart', name: 'Picsart', cat: 'editing', domain: 'picsart.com',
    tagline: 'Edit foto & desain dengan AI',
    desc: 'Picsart Gold/Pro untuk edit foto & desain dengan AI canggih, penyimpanan cloud besar, dan konten premium tanpa batas.',
    features: [
      'Tools AI canggih untuk edit gambar',
      'Penyimpanan cloud besar',
      'Konten, stiker & font premium tanpa batas',
      'Tanpa watermark & iklan',
    ],
    plans: [
      { group: 'Picsart', info: 'Private akun.',
        items: [
          { d: '1 Minggu', p: 10000 },
          { d: '1 Minggu', p: 15000, f: 'Akun buyer' },
          { d: '1 Bulan',  p: 25000 },
        ] },
    ],
    notes: [
      'Private akun',
    ],
  },

  {
    id: 'meitu', name: 'Meitu', cat: 'editing', domain: 'meitu.com',
    tagline: 'Edit foto & retouch wajah',
    desc: 'Meitu VIP untuk edit foto & retouch wajah dengan filter, efek AI dan tools kecantikan premium. Tersedia VIP dan VIP+.',
    features: [
      'Filter, efek & template premium',
      'Retouch wajah & body otomatis',
      'Fitur AI (hapus objek, enhance foto)',
      'Bisa di Android/iOS',
    ],
    plans: [
      { group: 'Meitu VIP', info: 'Private akun seller, bisa di Android/iOS.',
        items: [
          { d: '7 Hari',  p: 15000 },
          { d: '14 Hari', p: 25000 },
        ] },
      { group: 'Meitu VIP+', info: 'Fitur lebih lengkap dari VIP.',
        items: [
          { d: '7 Hari',  p: 25000 },
          { d: '14 Hari', p: 35000 },
        ] },
    ],
    notes: [
      'Private akun seller',
      'Bisa di Android/iOS',
      'Maks login 1 device & jangan keluar-masuk biar tidak limit',
    ],
  },

  {
    id: 'wink', name: 'Wink', cat: 'editing', domain: 'wink.ai',
    tagline: 'Retouch & enhance video',
    desc: 'Wink (by Meitu) untuk retouch & meningkatkan kualitas video: perjelas video blur, retouch wajah di video, dan efek AI. Tersedia VIP dan VIP+.',
    features: [
      'Enhance kualitas video (HD)',
      'Retouch wajah di video',
      'Efek & filter AI premium',
      'Bisa iOS/Android',
    ],
    plans: [
      { group: 'Wink', info: 'Private akun seller.',
        items: [
          { d: '1 Minggu', p: 25000, f: 'VIP' },
          { d: '1 Minggu', p: 60000, f: 'VIP+' },
        ] },
    ],
    notes: [
      'Private akun seller',
      'Bisa iOS/Android',
      'Maks login 1x & jangan keluar-masuk biar tidak limit',
    ],
  },

  {
    id: 'remini', name: 'Remini Pro', cat: 'editing', domain: 'remini.ai',
    tagline: 'Perjelas foto blur dengan AI',
    desc: 'Remini Pro menggunakan AI untuk memperjelas foto blur/lama, meningkatkan resolusi, dan membuat foto AI. Tanpa iklan dan tanpa watermark.',
    features: [
      'Perjelas foto blur & foto lama',
      'Tingkatkan resolusi foto',
      'Tanpa iklan & tanpa watermark',
      'Bisa di Android/iOS',
    ],
    plans: [
      { group: 'Remini Pro', info: 'Private email seller.',
        items: [
          { d: '7 Hari',  p: 14000 },
          { d: '1 Bulan', p: 35000 },
        ] },
    ],
    notes: [
      'Private email seller',
      'Bisa di Android/iOS',
      'Login 1x & jangan keluar-masuk biar tidak limit',
    ],
  },

  {
    id: 'kalodata', name: 'Kalodata', cat: 'others', domain: 'kalodata.com',
    tagline: 'Riset produk & data TikTok Shop',
    desc: 'Kalodata adalah tools analitik data TikTok Shop untuk riset produk, toko, kreator, video & iklan. Cocok untuk seller dan affiliator.',
    features: [
      'Starter: 50 pencarian/hari, 10 toko/kreator teratas per pencarian, 100 halaman detail/hari',
      'Starter: rentang data 90 hari (tidak termasuk kategori)',
      'Starter: 35 Kalo Credits/bulan, Brand Analysis (info dasar) & Video-Ads analysis',
      'Starter: export 30 video & 3 rekaman live per bulan',
      'Starter TIDAK termasuk: riset Amazon/Shopee, sub-akun, export data, kontak kreator, Image Search, Market Landscape',
    ],
    plans: [
      { group: 'Kalodata', info: 'Private account dari seller.',
        items: [
          { d: '1 Bulan', p: 150000, f: 'Starter plan' },
          { d: '1 Bulan', p: 250000, f: 'Professional plan' },
        ] },
    ],
    notes: [
      'Private account dari seller',
      'Starter plan bisa digunakan di Indonesia, Malaysia, Filipina, Vietnam, Thailand',
      'Professional plan bisa digunakan di Thailand, Vietnam, Filipina',
    ],
  },

  {
    id: 'icloud', name: 'iCloud+', cat: 'others', domain: 'icloud.com',
    tagline: 'Storage tambahan untuk iPhone',
    desc: 'iCloud+ untuk menambah penyimpanan iPhone/iPad/Mac (backup foto, chat, file). Sistem invite Apple ID kamu ke dalam Family Sharing.',
    features: [
      'Tambahan penyimpanan iCloud',
      'Data aman, tidak bisa dilihat anggota family lain',
      'Pakai Apple ID sendiri',
    ],
    plans: [
      { group: 'iCloud+ Family (invite)', info: 'Invite email customer ke family.',
        items: [
          { d: '1 Bulan', p: 100000 },
          { d: '2 Bulan', p: 170000 },
        ] },
    ],
    notes: [
      'Sistem invite email customer ke dalam family',
      'Data aman, tidak bisa dilihat anggota family lain',
      '1 Apple ID bisa gabung ke 2 family tiap tahun. Maks ganti family 1x dalam setahun',
    ],
  },

  {
    id: 'strava', name: 'Strava', cat: 'others', domain: 'strava.com',
    tagline: 'Tracking lari & sepeda',
    desc: 'Strava Subscription untuk pelari & pesepeda: analisis latihan lebih detail, rute, segmen live dan perbandingan performa.',
    features: [
      'Lihat data detak jantung, zona daya, dan kemajuan latihan secara rinci',
      'Buat rute baru dan dapatkan rekomendasi jalur aman',
      'Pantau catatan waktu secara langsung saat melewati segmen tertentu',
      'Bandingkan hasil latihan dengan teman atau kelompok usia lain',
    ],
    plans: [
      { group: 'Strava', info: 'Private akun seller.',
        items: [
          { d: '1 Bulan', p: 30000 },
        ] },
    ],
    notes: [],
  },

  {
    id: 'discord', name: 'Discord Nitro', cat: 'others', domain: 'discord.com',
    tagline: 'Nitro Boost via link redeem',
    desc: 'Discord Nitro memberi emoji & stiker custom di semua server, upload file lebih besar, streaming HD, profil custom dan 2 server boost.',
    features: [
      'Emoji & stiker custom di semua server',
      'Upload file lebih besar',
      'Streaming HD & profil custom',
      'Termasuk 2 Server Boost',
    ],
    plans: [
      { group: 'Nitro Boost (link redeem)', info: 'Link redeem, wajib di-redeem dalam 7x24 jam setelah diterima.',
        items: [
          { d: '3 Bulan', p: 40000 },
        ] },
    ],
    notes: [
      'Wajib di-redeem dalam 7x24 jam setelah diterima',
      'Pastikan akun tujuan sudah benar sebelum redeem',
      'Garansi berlaku jika link error/used',
      'Klaim garansi wajib menyertakan bukti (SS / video)',
    ],
  },

  /* ===================================================================
     JOKI TUGAS (gabungan pricelist new update + layanan lama)
     =================================================================== */
  {
    id: "joki-soal", name: "Joki Soal", cat: 'joki', domain: '',
    badge: "Best Seller",
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%236366f1%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23a855f7%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Ctext%20x%3D%2764%27%20y%3D%2782%27%20font-family%3D%27Arial%2Csans-serif%27%20font-size%3D%2746%27%20font-weight%3D%27700%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%3EJS%3C%2Ftext%3E%3C%2Fsvg%3E",
    tagline: "Soal sekolah & kuliah, diajari step by step",
    desc: "Jasa pengerjaan soal berbagai jenjang dan mata pelajaran, lengkap dengan pembahasan step by step. Boleh bertanya jika masih belum paham.",
    features: [
      "Diajari step by step",
      "Boleh bertanya sampai paham",
      "Harga menyesuaikan tingkat kesulitan",
    ],
    plans: [
      { group: "Matematika, Fisika, Kimia", info: "Tergantung kesulitan dan penjabaran.",
        items: [
          { d: "Pilihan ganda", p: 4000, f: "per soal" },
          { d: "Essay", p: 5000, f: "start from, 5–15k/soal" },
        ] },
      { group: "Akuntansi", info: "Tergantung kesulitan.",
        items: [
          { d: "Pilihan ganda", p: 5000, f: "start from, per soal" },
          { d: "Soal + laporan", p: 15000, f: "start from, 15–25k/soal" },
        ] },
      { group: "Statistika", info: "Tergantung kesulitan & banyaknya variabel/indikator.",
        items: [
          { d: "Pilihan ganda", p: 5000, f: "start from, per soal" },
          { d: "Essay", p: 15000, f: "start from, 15–25k/soal" },
          { d: "SPSS/EViews", p: 25000, f: "start from, per uji" },
          { d: "SPSS/EViews untuk skripsi", p: 50000, f: "start from, per uji" },
        ] },
      { group: "Puisi/Pantun", info: "",
        items: [
          { d: "Puisi/pantun", p: 8000, f: "start from, per bait" },
        ] },
      { group: "Soal Lain-lain (selain hitungan)", info: "Tergantung kesulitan dan research.",
        items: [
          { d: "Pilihan ganda", p: 2000, f: "2–3k/soal" },
          { d: "Short essay", p: 4000, f: "4–7k/soal" },
          { d: "Long essay", p: 7000, f: "7–15k/soal" },
        ] },
      { group: "Per Jenjang", info: "Diajari step by step, boleh bertanya jika belum paham.",
        items: [
          { d: "SD–SMP", p: 3000, f: "start from, per soal" },
          { d: "SD–SMP International", p: 12000, f: "per soal" },
          { d: "SD–SMP level olimpiade", p: 12000, f: "start from, per soal" },
          { d: "SMA", p: 6000, f: "start from, per soal" },
          { d: "SMA International", p: 25000, f: "per soal" },
          { d: "SMA level olimpiade", p: 25000, f: "start from, per soal" },
          { d: "Bahasa Arab/agama kurikulum pesantren", p: 25000, f: "start from, per soal" },
        ] },
    ],
    notes: [
      "Harga adalah estimasi, berlaku untuk 2x revisi",
      "Harga menyesuaikan deadline, tingkat kesulitan, dan revisi yang diberikan",
      "Sistem DP minimal 30%, pelunasan sebelum hasil dikirim",
      "Khusus mahasiswa tingkat akhir, karya lomba, jurusan menyangkut keselamatan nyawa/legalitas hukum, dan kebutuhan komersil/lembaga, harga bisa naik karena menyewa jasa profesional",
      "Standar halaman: A4, Times New Roman 12, justified, spasi 1,5, margin 4433 (1 halaman ±300 kata)",
    ],
  },

  {
    id: "joki-tulis-ketik", name: "Jasa Tulis & Ketik", cat: 'joki', domain: '',
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230ea5e9%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%236366f1%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Ctext%20x%3D%2764%27%20y%3D%2782%27%20font-family%3D%27Arial%2Csans-serif%27%20font-size%3D%2746%27%20font-weight%3D%27700%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%3ETK%3C%2Ftext%3E%3C%2Fsvg%3E",
    tagline: "Tulis tangan, ketik dokumen, rapikan format",
    desc: "Jasa tulis tangan di buku/kertas, ketik MS Word dan Excel, merapikan daftar pustaka/isi dan penomoran halaman, sampai mencarikan jurnal.",
    features: [
      "Tulis tangan rapi di binder/HVS/folio",
      "Ketik tinggal jadi, standar A4 TNR 12",
      "Excel dengan rumus & dashboard",
    ],
    plans: [
      { group: "Jasa Tulis", info: "",
        items: [
          { d: "Buku kecil/binder A5", p: 4000, f: "per halaman" },
          { d: "Buku besar bigbos/binder B5", p: 6000, f: "per halaman" },
          { d: "Kertas HVS A4/F4", p: 8000, f: "per halaman" },
          { d: "Kertas folio", p: 8000, f: "per halaman" },
          { d: "Bahasa Arab", p: 10000, f: "start from, 10–25k/halaman" },
          { d: "Bahasa asing", p: 2000, f: "tambahan +2–5k/halaman" },
          { d: "Bahasa daerah/Jepang/Korea/Mandarin/Rusia", p: 12000, f: "start from, per halaman" },
        ] },
      { group: "Jasa Ketik MS Word/Excel", info: "Standar A4, TNR 12, justified, spasi 1,5, margin 4433.",
        items: [
          { d: "Ketik MS Word", p: 5000, f: "start from, per halaman/300 kata" },
          { d: "Excel dengan rumus", p: 15000, f: "start from, per sheet" },
          { d: "Cleaning data Excel", p: 20000, f: "start from, per 100 rows" },
          { d: "Membuat dashboard Excel", p: 50000, f: "start from" },
        ] },
      { group: "Revisi, Dapus, Dafis, Penomoran", info: "",
        items: [
          { d: "Revisi format & EYD", p: 1000, f: "per halaman" },
          { d: "Revisi format, EYD, typo", p: 3000, f: "per halaman" },
          { d: "Revisi + olahan kata (sedikit)", p: 5000, f: "per halaman" },
          { d: "Daftar pustaka, file sudah ada (Mendeley)", p: 2000, f: "per sumber" },
          { d: "Daftar pustaka, file sudah ada (manual)", p: 3000, f: "per sumber" },
          { d: "Daftar pustaka, file belum ada", p: 5000, f: "per sumber, Mendeley/manual" },
          { d: "Daftar isi", p: 10000, f: "start from, 10–20k/halaman" },
          { d: "Penomoran halaman seragam", p: 1000, f: "per 10 halaman" },
          { d: "Penomoran berbeda (romawi + angka)", p: 2000, f: "per 10 halaman, 2x harga seragam" },
        ] },
      { group: "Mencari Jurnal/Buku", info: "",
        items: [
          { d: "Jurnal Indonesia", p: 5000, f: "start from, per jurnal" },
          { d: "Jurnal internasional", p: 10000, f: "start from, per jurnal" },
          { d: "Jurnal/buku Indonesia per sitasi", p: 3000, f: "per sitasi" },
          { d: "Jurnal/buku internasional per sitasi", p: 6000, f: "per sitasi" },
        ] },
    ],
    notes: [
      "Harga adalah estimasi, berlaku untuk 2x revisi",
      "Harga menyesuaikan deadline, tingkat kesulitan, dan revisi yang diberikan",
      "Sistem DP minimal 30%, pelunasan sebelum hasil dikirim",
      "Khusus mahasiswa tingkat akhir, karya lomba, jurusan menyangkut keselamatan nyawa/legalitas hukum, dan kebutuhan komersil/lembaga, harga bisa naik karena menyewa jasa profesional",
      "Standar halaman: A4, Times New Roman 12, justified, spasi 1,5, margin 4433 (1 halaman ±300 kata)",
    ],
  },

  {
    id: "joki-makalah-skripsi", name: "Makalah, Skripsi & Rangkuman", cat: 'joki', domain: '',
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23f59e0b%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23ef4444%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Ctext%20x%3D%2764%27%20y%3D%2782%27%20font-family%3D%27Arial%2Csans-serif%27%20font-size%3D%2746%27%20font-weight%3D%27700%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%3EMS%3C%2Ftext%3E%3C%2Fsvg%3E",
    tagline: "Makalah, essay, laporan, skripsi, TOEFL",
    desc: "Pengerjaan makalah, essay, artikel, jurnal, laporan, proposal dan skripsi, plus resume/review, bimbingan tutor, dan TOEFL.",
    features: [
      "Materi dari customer atau penjoki",
      "Bisa sekalian parafrase",
      "Bimbingan lewat Zoom/Google Meet",
    ],
    plans: [
      { group: "Makalah, Essay, Artikel, Jurnal, Laporan", info: "Harga start from, per halaman.",
        items: [
          { d: "Materi dari customer (tanpa parafrase)", p: 10000, f: "start from, per halaman" },
          { d: "Materi customer + tambahan penjoki", p: 15000, f: "start from, per halaman" },
          { d: "Materi dari penjoki (tanpa parafrase)", p: 20000, f: "start from, per halaman" },
          { d: "Materi dari penjoki (dengan parafrase)", p: 25000, f: "start from, 25–65k/halaman" },
        ] },
      { group: "Skripsi", info: "Tergantung jurusan, kesulitan, dan deadline.",
        items: [
          { d: "Laporan/proposal", p: 40000, f: "start from, per halaman" },
          { d: "Skripsi per halaman", p: 40000, f: "start from, 40–60k/halaman" },
          { d: "Skripsi per bab", p: 500000, f: "start from, 500k–2,5jt/bab" },
          { d: "Judul skripsi saja", p: 50000, f: "start from, sampai judul di-ACC" },
        ] },
      { group: "Resume/Review/Rangkuman", info: "Tergantung kesulitan dan banyaknya materi.",
        items: [
          { d: "Dari video", p: 5000, f: "start from, per 10 menit" },
          { d: "Dari file/ebook/buku", p: 25000, f: "start from, 25–35k/halaman rangkuman" },
          { d: "Review jurnal", p: 35000, f: "start from, per jurnal" },
        ] },
      { group: "Tutor/Konsul Zoom/GMeet", info: "Bimbingan pembelajaran, konsul skripsi/TA/magang.",
        items: [
          { d: "Tutor/konsul", p: 50000, f: "start from, 50–75k/jam" },
        ] },
      { group: "TOEFL", info: "Harga dapat naik sesuai permintaan skor.",
        items: [
          { d: "Skor 350–450", p: 300000, f: "start from" },
          { d: "Skor 450 ke atas", p: 500000, f: "start from, 500–700k" },
        ] },
    ],
    notes: [
      "Harga adalah estimasi, berlaku untuk 2x revisi",
      "Harga menyesuaikan deadline, tingkat kesulitan, dan revisi yang diberikan",
      "Sistem DP minimal 30%, pelunasan sebelum hasil dikirim",
      "Khusus mahasiswa tingkat akhir, karya lomba, jurusan menyangkut keselamatan nyawa/legalitas hukum, dan kebutuhan komersil/lembaga, harga bisa naik karena menyewa jasa profesional",
      "Standar halaman: A4, Times New Roman 12, justified, spasi 1,5, margin 4433 (1 halaman ±300 kata)",
    ],
  },

  {
    id: "joki-ppt-desain", name: "PPT, Desain & Gambar", cat: 'joki', domain: '',
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23ec4899%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%238b5cf6%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Ctext%20x%3D%2764%27%20y%3D%2782%27%20font-family%3D%27Arial%2Csans-serif%27%20font-size%3D%2746%27%20font-weight%3D%27700%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%3EPD%3C%2Ftext%3E%3C%2Fsvg%3E",
    tagline: "PowerPoint, poster, gambar manual & digital",
    desc: "Jasa ketik dan desain PowerPoint, gambar manual, desain digital seperti poster/feeds/twibbon, kliping, lettering, dan mind mapping.",
    features: [
      "Desain by Canva atau PPTX, bisa request tema",
      "Gambar manual & digital",
      "Feeds IG, twibbon, poster, banner, logo",
    ],
    plans: [
      { group: "Ketik PowerPoint — Materi dari Customer", info: "",
        items: [
          { d: "Template kosongan", p: 2000, f: "per slide" },
          { d: "Template software", p: 3000, f: "per slide" },
          { d: "Template desain", p: 5000, f: "per slide" },
        ] },
      { group: "Ketik PowerPoint — Materi dari Penjoki", info: "",
        items: [
          { d: "Tanpa rangkuman", p: 2000, f: "per slide + harga template, atau 4k/slide kosongan" },
          { d: "Dengan rangkuman", p: 7000, f: "start from, 7–10k/slide" },
          { d: "Bahasa daerah/bahasa asing lain", p: 90000, f: "per 10 slides" },
        ] },
      { group: "Gambar Manual", info: "Tergantung kesulitan dan usaha.",
        items: [
          { d: "Kertas A4 (gambar)", p: 35000, f: "start from, 35–100k" },
          { d: "Kertas A4 (gambar + warna)", p: 65000, f: "start from, 65–150k" },
          { d: "Kertas A3 (gambar)", p: 50000, f: "start from, 50–120k" },
          { d: "Kertas A3 (gambar + warna)", p: 75000, f: "start from, 75–150k" },
        ] },
      { group: "Gambar/Desain Digital", info: "Poster, pamflet, infografis, feeds, banner, twibbon, logo.",
        items: [
          { d: "Desain digital", p: 30000, f: "start from" },
          { d: "Feeds IG sederhana", p: 15000, f: "start from, per 3 feeds" },
          { d: "Feeds IG aesthetic/rumit", p: 30000, f: "start from, per 3 feeds" },
          { d: "Twibbon", p: 30000, f: "start from" },
          { d: "Animasi Blender 3D modelling", p: 150000, f: "start from, 150–400k" },
          { d: "Animasi Blender 3D 30 detik", p: 700000, f: "start from" },
          { d: "Ubah background foto", p: 20000, f: "start from" },
          { d: "Generate gambar by AI", p: 3000, f: "per gambar" },
          { d: "Animasi custom ibisPaint/Procreate", p: 60000, f: "start from" },
          { d: "Desain vektor CorelDRAW/Illustrator", p: 60000, f: "start from" },
          { d: "Edit foto by Photoshop", p: 60000, f: "start from" },
        ] },
      { group: "Kliping, Lettering, Mind Mapping", info: "",
        items: [
          { d: "Kliping kertas HVS", p: 15000, f: "start from, 15–30k/halaman" },
          { d: "Kliping kertas karton/manila", p: 50000, f: "start from, 50–120k" },
          { d: "Lettering full", p: 10000, f: "start from, 10–25k/halaman" },
          { d: "Lettering judul saja", p: 5000, f: "start from" },
          { d: "Mind mapping digital (sederhana)", p: 15000, f: "start from" },
          { d: "Mind mapping manual A4", p: 20000, f: "start from, 20–50k" },
          { d: "Mind mapping manual A3", p: 30000, f: "start from, 30–75k" },
        ] },
    ],
    notes: [
      "Harga adalah estimasi, berlaku untuk 2x revisi",
      "Harga menyesuaikan deadline, tingkat kesulitan, dan revisi yang diberikan",
      "Sistem DP minimal 30%, pelunasan sebelum hasil dikirim",
      "Khusus mahasiswa tingkat akhir, karya lomba, jurusan menyangkut keselamatan nyawa/legalitas hukum, dan kebutuhan komersil/lembaga, harga bisa naik karena menyewa jasa profesional",
      "Standar halaman: A4, Times New Roman 12, justified, spasi 1,5, margin 4433 (1 halaman ±300 kata)",
    ],
  },

  {
    id: "joki-translate-parafrase", name: "Translate & Parafrase", cat: 'joki', domain: '',
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%2310b981%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%230ea5e9%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Ctext%20x%3D%2764%27%20y%3D%2782%27%20font-family%3D%27Arial%2Csans-serif%27%20font-size%3D%2746%27%20font-weight%3D%27700%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%3ETP%3C%2Ftext%3E%3C%2Fsvg%3E",
    tagline: "Turunkan plagiasi & AI, translate manual",
    desc: "Jasa parafrase untuk menurunkan plagiasi dan deteksi AI, serta translate dokumen bahasa asing secara manual.",
    features: [
      "Parafrase bertingkat sesuai target penurunan",
      "Translate manual, bukan asal mesin",
      "Harga start from, menyesuaikan kesulitan",
    ],
    plans: [
      { group: "Parafrase (Plagiasi & AI)", info: "Harga start from, sesuaikan kesulitan.",
        items: [
          { d: "Penurunan 1–10%", p: 10000, f: "start from, per halaman" },
          { d: "Penurunan 11–30%", p: 15000, f: "start from, per halaman" },
          { d: "Penurunan 30% ke atas", p: 20000, f: "start from, per halaman" },
          { d: "Paket 10 halaman (tanpa jaminan turun)", p: 25000, f: "per 10 halaman" },
        ] },
      { group: "Translate Bahasa Asing", info: "Tergantung kesulitan.",
        items: [
          { d: "Translate manual", p: 30000, f: "start from, 100–500/word atau 30k/halaman" },
          { d: "Translate otomatis", p: 15000, f: "per file" },
        ] },
    ],
    notes: [
      "Harga adalah estimasi, berlaku untuk 2x revisi",
      "Harga menyesuaikan deadline, tingkat kesulitan, dan revisi yang diberikan",
      "Sistem DP minimal 30%, pelunasan sebelum hasil dikirim",
      "Khusus mahasiswa tingkat akhir, karya lomba, jurusan menyangkut keselamatan nyawa/legalitas hukum, dan kebutuhan komersil/lembaga, harga bisa naik karena menyewa jasa profesional",
      "Standar halaman: A4, Times New Roman 12, justified, spasi 1,5, margin 4433 (1 halaman ±300 kata)",
    ],
  },

  {
    id: "joki-video-vo", name: "Edit Video & Voice Over", cat: 'joki', domain: '',
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23f43f5e%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23f59e0b%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Ctext%20x%3D%2764%27%20y%3D%2782%27%20font-family%3D%27Arial%2Csans-serif%27%20font-size%3D%2746%27%20font-weight%3D%27700%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%3EEV%3C%2Ftext%3E%3C%2Fsvg%3E",
    tagline: "Edit video, voice over, transkrip, script",
    desc: "Jasa edit video pendek dan panjang, generate video AI, voice over, penulisan script, dan transkrip.",
    features: [
      "Konsep & script bisa dari penjoki",
      "Voice over + script sekalian",
      "Generate video by AI per scene",
    ],
    plans: [
      { group: "Edit Video", info: "",
        items: [
          { d: "Edit video", p: 10000, f: "start from, 10–15k/menit" },
          { d: "Konsep & bahan ada, video pendek", p: 40000, f: "start from, per video" },
          { d: "Konsep & bahan ada, video panjang", p: 60000, f: "start from, per video" },
          { d: "Konsep & script video", p: 35000, f: "start from" },
          { d: "Generate video by AI", p: 7000, f: "per scene" },
        ] },
      { group: "Voice Over/Transkrip", info: "Tergantung kesulitan dan lama waktu.",
        items: [
          { d: "Voice over", p: 5000, f: "start from, per menit" },
          { d: "Voice over + script", p: 5000, f: "5k/menit + script start 25k/halaman" },
          { d: "Script saja", p: 25000, f: "start from, per halaman" },
          { d: "Transkrip", p: 5000, f: "start from, 5k/menit atau 20k/halaman" },
          { d: "Voice over, script sudah ada", p: 20000, f: "start from" },
        ] },
    ],
    notes: [
      "Harga adalah estimasi, berlaku untuk 2x revisi",
      "Harga menyesuaikan deadline, tingkat kesulitan, dan revisi yang diberikan",
      "Sistem DP minimal 30%, pelunasan sebelum hasil dikirim",
      "Khusus mahasiswa tingkat akhir, karya lomba, jurusan menyangkut keselamatan nyawa/legalitas hukum, dan kebutuhan komersil/lembaga, harga bisa naik karena menyewa jasa profesional",
      "Standar halaman: A4, Times New Roman 12, justified, spasi 1,5, margin 4433 (1 halaman ±300 kata)",
    ],
  },

  {
    id: "joki-cv-dokumen", name: "CV & Dokumen Penting", cat: 'joki', domain: '',
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23334155%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%236366f1%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Ctext%20x%3D%2764%27%20y%3D%2782%27%20font-family%3D%27Arial%2Csans-serif%27%20font-size%3D%2746%27%20font-weight%3D%27700%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%3ECV%3C%2Ftext%3E%3C%2Fsvg%3E",
    tagline: "CV aesthetic & ATS friendly",
    desc: "Pembuatan CV template sederhana sampai ATS friendly, dan dokumen penting lainnya.",
    features: [
      "Bebas pilih CV aesthetic atau ATS",
      "Template sederhana sampai ATS friendly",
    ],
    plans: [
      { group: "Curriculum Vitae (CV)", info: "Tergantung kesulitan.",
        items: [
          { d: "Template sederhana", p: 25000, f: "start from" },
          { d: "ATS friendly", p: 50000, f: "start from" },
        ] },
      { group: "Dokumen Lain", info: "",
        items: [
          { d: "Dokumen penting lainnya", p: 35000, f: "start from" },
        ] },
    ],
    notes: [
      "Harga adalah estimasi, berlaku untuk 2x revisi",
      "Harga menyesuaikan deadline, tingkat kesulitan, dan revisi yang diberikan",
      "Sistem DP minimal 30%, pelunasan sebelum hasil dikirim",
      "Khusus mahasiswa tingkat akhir, karya lomba, jurusan menyangkut keselamatan nyawa/legalitas hukum, dan kebutuhan komersil/lembaga, harga bisa naik karena menyewa jasa profesional",
      "Standar halaman: A4, Times New Roman 12, justified, spasi 1,5, margin 4433 (1 halaman ±300 kata)",
    ],
  },

  /* ===================================================================
     GAMES
     =================================================================== */
  {
    id: "mobile-legends", name: "Mobile Legends", cat: 'games', domain: "mobilelegends.com", badge: "Best Seller",
    logo: "data:image/jpeg;base64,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",
    tagline: "Top up diamond, WDP, bundle & joki rank",
    desc: "Top up diamond Mobile Legends denom biasa dan combination, Weekly Diamond Pass, bundle, Twilight Card, plus joki pro player per bintang.",
    features: [
      "Data aman, bahan melimpah",
      "Proses 1–2 jam, maks 24 jam",
      "Bisa request hero untuk menaikkan MMR (joki)",
    ],
    plans: [
      { group: "Denom Biasa", info: "Diamond double +Rp5.000.",
        items: [
          { d: "275 Diamond", p: 75000 },
          { d: "565 Diamond", p: 145000 },
          { d: "730 Diamond", p: 185000 },
          { d: "840 Diamond", p: 215000 },
          { d: "1155 Diamond", p: 275000 },
          { d: "1765 Diamond", p: 400000 },
          { d: "2040 Diamond", p: 465000 },
          { d: "2380 Diamond", p: 540000 },
          { d: "2975 Diamond", p: 650000 },
          { d: "6000 Diamond", p: 1290000 },
        ] },
      { group: "Combination", info: "",
        items: [
          { d: "Weekly Diamond Pass (WDP)", p: 30000, f: "minimal 4" },
          { d: "55 Diamond / Elite Bundle", p: 18000 },
          { d: "165 Diamond", p: 45000 },
          { d: "Epic Bundle", p: 80000 },
          { d: "Elite + Epic Bundle", p: 95000 },
          { d: "Twilight Card", p: 145000 },
        ] },
      { group: "Joki Pro Player", info: "Per bintang, bisa request hero untuk menaikkan MMR.",
        items: [
          { d: "Epic", p: 7000, f: "per bintang" },
          { d: "Legend", p: 8000, f: "per bintang" },
          { d: "Mythic", p: 9000, f: "per bintang" },
          { d: "Honor", p: 10000, f: "per bintang" },
          { d: "Glory", p: 11000, f: "per bintang" },
          { d: "Immortal", p: 12000, f: "per bintang" },
        ] },
    ],
    notes: [
      "Proses 1–2 jam, maks 24 jam",
      "Pastikan akun tidak bug KGM agar admin bisa login",
      "Dilarang login ke akun selama proses (denda Rp20.000 jika melanggar)",
      "Harga bisa berubah jika kurs naik, tanyakan terlebih dahulu",
    ],
  },

  {
    id: "free-fire", name: "Free Fire", cat: 'games', domain: "ff.garena.com",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAEEElEQVRoge2YXWgcVRTHf2c2ElMoBGnzIKJWsaj4BTFt8KvWJjs1pEWhFUVEoeKDSsUHRUTxSSIU+yB98UH0yUJFqRVCN19rU1tM3NavYrENJRQLfZFUyWrdnZnjQ7Npdnfmzp3sdAXZ39vc83H/hzv3zL0DLVq0aPFfIkmcdYK78dmLsvZKCaqekLfFZcjk0pYoocdHwG2NaLJG2Y/P7jg3xzpfjm6guyFR9hwCdsoA/8Q5JlmBe0JHlT9weAGfwwh+gnzhZPClj99t3ZMU0B86Knwi/ezTPNdRYjvKVQly1uOBHjS7yGbevzy9BZrnakqcRLix3sidQBGH4yidicQuj4Jk6ak82O0BZX2oeOG8uJxAeL5J4mfJ8NjSAbsCPO6PsHwLgLC9IVk2COcosUU2cW7psF0BwkMRlnHNsQbllkb1xVBGeU0GOVFriC1AD7ACvfzO1aSdiLSlifKOZNkbZopfgQ4eBK4JsZyUAX4hw6YG5ZkIEN4ly3tRDvFttIOjFMkiCLAG2A2sAKYAUJ4wxgu7gEMElGLnkpquGHBGNjNjDrFEcwwi7AFuuDTAcwg/At9HB/GpuDxtO8dyiF0BPUoH87wFvLlEWEAbY/hsMcWWA/sv6nIxroDmWUWJ/UhNG1WmxKVXR/gM2GacQZlEmA8ZDxKovCBZngkzmVfA4yVgJcpPCJ3A9QBkOKKnaWcWF42dPLwFJzrI83J0egt0ktWU+ICAJwHIsJWAOZTDiWQsB2GX9PN6lDn+OzDOOi5SWBQvzOMwSsDD6amM5Av6eMPkEFmAKqJj7MRnksqrAxAwLRu5CPSlJjMM4RRFdoiY90r0HhhhD8KLIZZJPUIXRR5oVKOBs3i48jgX4hyjC8jwFbr4sdoGCy1T+Jp51iNkImMvdR2PIHaLL42p+J7B41kZYNYuLAYd5VWUIaAd5TdWspa/GCLgFUNYj2Qp2AholMgV0AOsooOPUQYXBx0Kch9/66jh/KPMidsc8RBRgOboRtiHclONaVyHuR3ljsiMsnBHaBJ1Begw7cAw0FXn7TGFsC4m55fpSLOjvo22sRUJEa/8zBTHYo/PPrnU1FkQ9h1wQz2FAhtwgHsjsykz8qhd90iL+gKCiBuWMIZPD3BrZDZp3uatUFWA5ujC4a46L6FMhmMLBZiyfZ6uvHicmqfw25XynTzCr4jx+KCUGElRmxXVBSgbQr2USc3TidJryHVcBvgzRW1WVLdRh96qo5PgoXxDwIf49CCsNuRqav+vUF1AwAxwEOEUyjQBBXEpAugoO2JyDV8hjUaSXOonEDZGmM9KduGy32Ss/szpODcjIcdnZQ4hT4anUldmidXvda/MtW0Os8APCNM4TFPmNC7nRRIcmVu0aNHif8e/92siIyAYggwAAAAASUVORK5CYII=",
    tagline: "Top up diamond via ID & member",
    desc: "Top up diamond Free Fire via ID, plus member mingguan dan bulanan.",
    features: [
      "Via ID, tinggal kirim ID untuk dikirim diamond",
      "Member mingguan & bulanan tersedia",
    ],
    plans: [
      { group: "Diamond via ID", info: "Kirim ID untuk dikirim diamond.",
        items: [
          { d: "100 Diamond", p: 20000 },
          { d: "200 Diamond", p: 32000 },
          { d: "300 Diamond", p: 48000 },
          { d: "500 Diamond", p: 70000 },
          { d: "600 Diamond", p: 85000 },
          { d: "800 Diamond", p: 115000 },
          { d: "1000 Diamond", p: 140000 },
          { d: "1200 Diamond", p: 165000 },
          { d: "1300 Diamond", p: 175000 },
          { d: "2000 Diamond", p: 260000 },
          { d: "3000 Diamond", p: 385000 },
          { d: "4000 Diamond", p: 505000 },
        ] },
      { group: "Member", info: "",
        items: [
          { d: "Member mingguan", p: 30000 },
          { d: "Member bulanan", p: 85000 },
        ] },
    ],
    notes: [
      "Pastikan username & display name sudah benar",
      "Minimal usia 18 tahun",
    ],
  },

  {
    id: "roblox", name: "Roblox (Robux)", cat: 'games', domain: "roblox.com", badge: "Best Seller",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAJ1BMVEVHcEwzX/8zX/8zX/8yX/8zX/////8lV//P2P9UeP/t8f+nuP9+l//FdHWAAAAABXRSTlMA0Z9OF0flwMwAAAQQSURBVHicxZvrtqsgDITrBcXL+z/vAa17eWwyGRAlv7vMV2YSEOHzkaLvu65r27aJ4W7E9oDwoPC4vhdTSdm79l5WjaXtGIbugdwniq5qehOhb59OH6NVhejeSB9DGYRX/v4ebeX8IsGr+QWCl/P/ELye/0Lwmv/PcaqFvkZ+5/qaAsRoqwoQ4xDh8f6vRVN5AI4hqDYA3yGoVAJ79KwCk3Pj+ABAx9agH/yyTuUZQiX2jAWmeQgx+yUwFIVoegpgXIe/8OtUUI0AQFlgGc5RUo2OAhjn4RJRjSK+pADG6Zr/gFhvM3RMEZwtcGXwkeEGREsBeA1gp1hu+JICmH4sUE6NlpgJxtUE2CHW6MtEgIYBWOzs2WowAA5bQFBj5H3JAMhFCINvVc3H/IlehJiBmzgYAN4Cl5gZSxAAVA3oI2GoYQNkWOA6En7V1TAB8hX4gcgESCpCzCAhmABTMYBhyBmBzCIUw2cBlLHAFovkQxOgoAJrFkC5/LNYBgaAshrLCi92AgvgaQuYEhS0QFYjsldjdMxyL8YARbtADoAraAGxCE2AggrIFjAAUBEm2lPswxYAskAoqnXx/AjJRWgBgH8ZJA1rjGllGRQLGBLoDz8kDSudiRkIzQIQAClwkjQymGooRWgAgCL8X9JxU2MBDJoFsATYAj+8yDKaAhAA9GFZUj3/rCYBANACwojCos0CoC2Q93sbAHhKVEC3wKx1AewBPb84tQLLaH0YAqRawKX+3gRIK8Lk35sASNJJAgCW0ZPoAGhrSpQUTN3KaswAAEUldoGsIkQSgAcWtAAASJN0TO7bFgCQ1Au7HeTUzQPAVyJh7ynXAjqAseb82XtCU3EGAJL0iO8npP3pyAIgvQ5AvhLN309IyX3bBEh4Jdq26hOL1gRIfStGS1JUhCpAwbdiWIQaQMm3Yn01hgCe3poyAZ5/K4YARbemcH4F4PGtKQvg8a0pA6BgEQ7WRxsJ4IWtKQPgRQvIEpSzAHglQgDF8g/iRxITYErYe7IAzA+HcifEux0JYSqgL8nGuAF2m8JUAL0bjok7gUKgVyITYIe4p4ZZhAHA+no+UrtwStgWoM4PuLDonNY1vTtYUzEN4PaB4PZET2FNxSkAB0ZUgwYgLJAI4LZTKuwOtd2HI0DOidpYHIQahAW4c0QyhDPVsPvwHQD3bVVeHwlCgQBw80wtalWEAuRxPjskSxB9uByAEyYOoggjAHWmlGX4Tw3GAuSZ0hSIv3bJFGEEKH60/jt5MX14P2D/xNHyuG/DDMB2sLn60e7qh9vrH++vfsGh/hWP6pdc6l/zqX7Rqf5Vr/qX3V667annf3sMal+5FPPXv/Ra/9rvp/rF5w3h0VEw029C1L38vjMUuv7fOPP6/z+gLkyYyW9pSQAAAABJRU5ErkJggg==",
    tagline: "Top up Robux via send & via login",
    desc: "Top up Robux via send (kirim username) atau via login (admin login dan proses). Harga via login flat sesuai pricelist terbaru.",
    features: [
      "Via send: kirim username untuk dikirim Robux",
      "Via login: admin login & proses Robux",
      "Harga via login flat, kelipatan tanpa potongan",
    ],
    plans: [
      { group: "Robux via Login 80r", info: "Harga flat, kelipatan tanpa diskon/potongan.",
        items: [
          { d: "80 Robux", p: 15000 },
          { d: "160 Robux", p: 30000 },
          { d: "240 Robux", p: 45000 },
          { d: "320 Robux", p: 58000 },
        ] },
      { group: "Robux via Login 500r", info: "Harga flat, kelipatan tanpa diskon/potongan.",
        items: [
          { d: "500 Robux / 450 Robux + Premium", p: 70000 },
          { d: "1000 Robux", p: 140000 },
          { d: "1500 Robux", p: 210000 },
          { d: "2000 Robux / 2200 Robux + Premium", p: 275000 },
        ] },
      { group: "Robux via Send", info: "Kirim username untuk dikirim Robux, kelipatan 100.",
        items: [
          { d: "100 Robux", p: 20000 },
          { d: "200 Robux", p: 40000 },
          { d: "300 Robux", p: 55000 },
          { d: "400 Robux", p: 70000 },
          { d: "500 Robux", p: 85000 },
          { d: "1000 Robux", p: 165000 },
        ] },
    ],
    notes: [
      "Via send = kirim username. Via login = kirim username + password agar admin bisa login & proses",
      "Pastikan username & display name sudah benar",
      "Wajib aktifkan verifikasi 2 langkah / autentifikasi",
      "Minimal usia 18 tahun",
    ],
  },

  {
    id: "steam", name: "Steam", cat: 'games', domain: "steampowered.com",
    logo: "data:image/png;base64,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",
    tagline: "Game Steam bundling & satuan, 100% ori",
    desc: "Ratusan game populer Steam dalam paket bundling, atau beli satuan per game bisa request. 100% ori, bukan crack/inject.",
    features: [
      "Ratusan games populer, terus dikurasi & ditambah",
      "100% ori, bukan crack/inject",
      "Permanen, garansi seumur hidup selama admin masih hidup",
      "Aktivasi 1x di awal, setelah itu main tanpa antri",
    ],
    plans: [
      { group: "Steam Bundling", info: "Ratusan games populer, akan terus dikurasi & ditambah.",
        items: [
          { d: "1 Bulan", p: 110000 },
          { d: "3 Bulan", p: 220000 },
          { d: "6 Bulan", p: 375000 },
          { d: "Lifetime", p: 650000 },
        ] },
      { group: "Steam Satuan", info: "Semua game di Steam bisa dijual, bisa request.",
        items: [
          { d: "Per game", p: 45000, f: "start from, bisa request game" },
        ] },
    ],
    notes: [
      "Setelah aktivasi berhasil dan akun masuk game, uang tidak dapat dikembalikan",
      "Sebelum membeli, pastikan laptop/PC kuat dengan game yang mau dimainkan",
    ],
  },

  {
    id: "turnitin", name: "Turnitin", cat: 'edu', domain: "turnitin.com", badge: "Best Seller",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAGFBMVEVHcEwAlv8Alv8Alf8Alv8Alv8Alv8Alv+8JK2lAAAAB3RSTlMA4oojU7s9dppTuQAAAsxJREFUeJztm9tywyAMRMO1///HbToGhC1iQKLb8bB9qie2DovELc7rtbXVKRf9rKJC+BjM17SMvPVhPvqPghhA0HoNACeMLwawwvhiAGl8aRJ6MYDQAVkFbIC3hDlAAOyIVgCM3BafA2DQAHAH0AAODgDPATTAdgDuwAYgAEMP2gAb4DkAEQ1AHBhaXq9wAAOAd2DyQYpLsiwLAZjVBtgAG+A5AGQgOoYjVusAyIM+aCFA3zGhv9w3u5y/qO+g9vqVgBpA3ynd9b6oBdAVnwmh5kBXfGapouWA6wJgVgpaDswWgZoDs0Wg5oCLlXge4643qlVBjcMbwC2X1aqAKja+vuIAVjjQnBa45fICB9pf3zFFsMKBU3zyL5ODCxw4FYCJnwOoO3CKH0hFsPO9tgOnArR0jGQ3rcoO1Alo3llnKc3nOxQA6lVBrC9xRaAMUE1Jv+2nAdg3JFQB6g7wp2vcTKAMUFXA0eOlCvmDE00Ax8S/KwJVAJqBOdpNEWgC0Dmo9Hd5PlsEmgA0A0u+cdfWAFADiNt3j9cDIBlA0q3kYGPnpwZAS4CYbTmqJQD0/QX2Mp+DK3ZGldd/BkAGQTrku2CS+CJQAygtrfvauXj8lUv1S3w6AKQGGy0tau/iBAC3yc5+VhGg+HhrQPsoQ/Ii08hDmgYMHfPXKq7eG9AEaNVJj7KrHQYMbdw6VWq5MdpQtXJQckpY1vYdH24BdLA3lSu7x0W+CCQJQBrV0Qp+72xF8XOjeprhmBNs8SvVCUD+ZvKkkquSPBIp9aSsIxUAUPETAOY7n/8EACuCVAVwAFwXWHQVwAHSGgM2EqYZTrCmESpoTOoSeXQf4MdCi7YgL7Q0fi82JQ/vhLwsQ1VC7gTYlJRPqQwqE8vBA2pEJHsOj8kE8isLI9zrzIoeOQUbARCu2vxiZicfRk6Mlsh5a6AAB4W3sGFxa4G+AeatWOk3MpYKAAAAAElFTkSuQmCC",
    tagline: "Cek plagiasi, no repository",
    desc: "Jasa cek plagiasi Turnitin sekali cek. Kirim file ke admin, dokumen tidak tersimpan di repository dan tidak bocor ke publik.",
    features: [
      "Sistem no repository, dokumen tidak bocor ke publik/tersimpan di server luar",
      "Cek tanpa batas halaman & bisa semua bahasa",
      "Bebas pilih tampilan lama/baru v1 v2, bisa request",
      "Filter bibliography, quotes, matches",
    ],
    plans: [
      { group: "Cek Turnitin", info: "Kirim ke admin file yang ingin diperiksa.",
        items: [
          { d: "Sekali cek", p: 13000 },
        ] },
    ],
    notes: [
      "Kirim ke admin file yang ingin diperiksa",
      "Sistem no repository. Dokumen tidak akan bocor ke publik/tersimpan di server luar",
      "Cek tanpa batas halaman & bisa semua bahasa",
      "Bebas pilih tampilan lama / baru v1 v2 bisa request",
      "Filter bibliography, quotes, matches",
    ],
  },

  {
    id: "gptzero", name: "Cek AI GPT Zero", cat: 'edu', domain: "gptzero.me",
    logo: "data:image/png;base64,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",
    tagline: "Cek deteksi AI per karakter",
    desc: "Jasa cek AI GPT Zero untuk memeriksa seberapa besar teks terdeteksi AI, harga per rentang karakter.",
    features: [
      "Cek tanpa batas halaman & bisa semua bahasa",
      "Filter bibliography, quotes, matches",
    ],
    plans: [
      { group: "Cek AI GPT Zero", info: "Kirim ke admin file yang ingin diperiksa.",
        items: [
          { d: "1–50k karakter", p: 6000 },
          { d: "50k–100k karakter", p: 8000 },
          { d: "100k–150k karakter", p: 10000 },
        ] },
    ],
    notes: [
      "Kirim ke admin file yang ingin diperiksa",
      "Cek tanpa batas halaman & bisa semua bahasa",
      "Filter bibliography, quotes, matches",
    ],
  },

  {
    id: 'convert-saldo', name: 'Convert Saldo', cat: 'others', domain: '',
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23059669%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%230ea5e9%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Cpath%20d%3D%27M34%2048h48M70%2034l14%2014-14%2014M94%2082H46M58%2068L44%2082l14%2014%27%20fill%3D%27none%27%20stroke%3D%27%23fff%27%20stroke-width%3D%279%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%2F%3E%3C%2Fsvg%3E",
    tagline: 'Tukar saldo bank, e-wallet & internasional',
    desc: "Jasa convert saldo Bank ke E-Wallet, Bank ke Bank, dan transaksi internasional PayPal/Visa/MasterCard ke Bank.",
    features: [
      'Bank ⇆ E-Wallet & Bank ⇆ Bank biaya admin Rp1.000',
      'PayPal/Visa/MasterCard ⇆ Bank harga khusus',
      'Nominal penukaran maks Rp300.000 atau 20 USD',
    ],
    plans: [
      { group: 'Convert Saldo', info: 'Biaya admin per transaksi.',
        items: [
          { d: 'Bank ⇆ E-Wallet', p: 1000 },
          { d: 'Bank ⇆ Bank', p: 1000 },
          { d: 'PayPal/Visa/MasterCard ⇆ Bank', p: null, f: 'Harga khusus, tanya admin' },
        ] },
    ],
    notes: [
      "Nominal penukaran maks Rp300.000 atau 20 USD",
      "Khusus transaksi internasional dengan PayPal, Visa, atau MasterCard, jual beli valas disepakati di awal sebelum transaksi",
      "Transfer melalui QRIS toko sesuai nominal yang ingin ditukar. Setelah itu tunggu uang masuk ke dalam rekening tujuan",
      "Untuk transaksi dalam negeri, bayar biaya admin sebagai jasa operasional setelah uang masuk ke rekening tujuan. Khusus transaksi internasional tidak dikenakan biaya tambahan",
    ],
  },

  {
    id: 'getcontact', name: 'Getcontact', cat: 'others', domain: 'getcontact.com',
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAFVBMVEVHcEwAe/8Ae/8Ae/8Ae/8Ae/8Aev9eb+dBAAAABnRSTlMApEDUcxoD5ShZAAACjklEQVR4nO1aW5LjMAiMnvc/8u54Esd2GoQwIlVT9LciWtBggfJ4BAKBQCAQCAQCATvk0ntdsnP7v3MZbp37hmxvv/7u3Bu/rDyXJWv7qb/AH64L182iduHO5b3O0glH+3wU8mFdGYRLjnSy3wu3Nh98YBWGi/1RmlXxSiHq1f7oZK2YMsif9vkgPE4+uy3FBuyPt812DAokMJTXIQz3ooACsGGC+S0GhAMknpUWTxakA4YfhccxffQViXSASFxvBlr7OAXkx9oZjPJ2uAGCRFtpZjEAEwFhgu8MdELk7Avdup9BY5/JAfGWu4w0FZGVgFRY+ykUQeAJSI/0koEiEz4uAieIT/T6wXwmsATkB9qDME2AzULFQaZdwBGYKe97JswSYEIwJ2mtC2gCsyn1/NlsLSAJTKd01XmAqAOahqOoNIBLserT2pKGOL4OmDVcAqA8NG+8OSAVLpg90EAi8IwAvJH4EgAxcA0BioGrCGEMfAmAYrhmCkgB1SJXAkiG33fB1zNR2+npgFzgm4roVuBbjQABXxnAe4knAfhV9hUicoErAxgEVwbwgs4mY67VNFVgl0YzeBJOdsmCL8hEFA6L7ShM9AjnpWafLtwmAQZXqmZ1m+gUr1L7dJXZ2xExLjj7GIrFKh8IBmm8xkgI5Oj4vT81VDESAj28rlucMz3UMaqbzOy0FHam5cBghO8zMFLiDQY2BG4wsCoHagZmRZl9SmJg11I1PuPWExjMsSkY2h+9JUAYdzP8cwqAeVM9KcUV3dxMGNYMFeRhWDXUkObjwqGKqCyu7ebHcVg9TWi8GF3GKbQXitcwBV8H3cz/oNXrf86q7zxvI5FrSiWlZNycBwKBQCAQCAQCfx7/ABXFQEcObGHXAAAAAElFTkSuQmCC",
    tagline: 'Cek nama kontak dari nomor telepon',
    desc: "Jasa cek Getcontact untuk melihat nama/tag kontak dari nomor telepon. Bisa sekali cek atau paket 1 bulan.",
    features: [
      'Cek nama/tag kontak dari nomor telepon',
      'Pilihan sekali cek atau paket 1 bulan',
    ],
    plans: [
      { group: 'Getcontact', info: 'Kirim nomor yang ingin dicek ke admin.',
        items: [
          { d: 'Sekali cek', p: 1000 },
          { d: '1 Bulan', p: 15000 },
        ] },
    ],
    notes: [],
  },

  /* AI tambahan (katalog heavenprem, 23 Des 2026) */
  {
    id: "bolt", name: "Bolt.new AI", cat: 'ai', domain: "bolt.new",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAZlBMVEUAAAD////V1dUqKir5+fn8/Pzz8/Ph4eEMDAzr6+uRkZHm5uYvLy/S0tK+vr5wcHAkJCScnJw8PDxnZ2d4eHiioqLHx8dERES4uLipqakXFxewsLBbW1tSUlLb29t+fn6IiIgdHR3ikiAJAAADlUlEQVR4nO1aa7OqMAxE5f1Q3qLy/P9/8iCe60HZAtoY5850v+I0a5smm6SapqCgoKCgoKDwn8EOdwA2H4Eq305R+3wEmg0Cn30tQ/ZzRgI5IpDx2bcNRODAR+CI7DsVHwHog8GOj8AeESj47GsWIhDx2a9MYF9ndIFUBwTMMx+BEzqBLZ/9MwxDjC7gQx9M+AiUyL7BmApbRKDu+AgUiMCFzz4OQy6f/R1KhTpjKkzQBliMPgjVUHD/7JeNG0VuWoYfsm/DMHS6favc2vg9IUO3svITGTqGPlhePx32z0mijuiPpkSpcHMtCSKUo6yUmgAMQ05PzEMfeuxjWgIXaERLHIH9fhNoGUAXaBq0/ff9ORLat5EFA27LZ/YAKvINrBNG2NMRgGFoGXSRGoahZZBVzqHosi2BSrElMAytgEckWGAYWgUizbhw32ZA0z3o3vTBHiYJgfhdF+g1E8kZQEW+EiSq0ZUgQFK+B6LVnTxrG/cUzBxRTnERBevrWXVrUnYl7F0M2BIEwyNOOsE42TWiTaBIiTgMFY8t2lSQGj0CVQCLsuC5RRxhAqZ8C+UMfXCSZsL6UwSwIp+uCzsoFH3EA1x4+jus3AmUIQxD1vR3PlTIBLcA3vHT9HdnqFoC+WIR7mw7/Z0NCeTSA5UOLWuW0x9i3SavjKEPIrWJdZt8NhQUZVO0H+qhwPiC1C4MmKZ0LorRyRrABWJ4Cz1Z+/hkdZDkcS6Q1yNwXdCijnGhDLbqRcCTnYYh3MremNLtIpzjJvHVFkgi+RMQqCHnsQd0FNg3GmkCOBX2bliMspwratR48oIQJ/kBWzctq6pML2JNTFAcCxX5AMdxZosm+YFSONeFWgRBMz+RIUAx1ZUpypBoeRniimcZHsHbDn8rQYCiXQyntStBMk4ShaEVoOnQCcqtFTBo2rS42loBk6hH+nYUkE9CA2K0trPcMiOb5sHGQICr5TFFsom24NGIP78HFE2ZG2zog9dKY6ZzahJOcyuoMwaZmYokSC6vQv/QwFLn92NkTb96Be28EIUh577DflM81CxO0RJP6oDS1aMHmR0eD9Elr4P8EiVH+qFx+NwbMk/Ef3EBz4p8z/hmacDDiwGdehS7AmMfzBmf69xxV0NG/Q3zWvcv1mzbb5jvffAmx0z3U48yljAoco/xrdgzrgkno5zAv4gu0C/8N28EP/uK6//BZnyzrqCgoKCgoKDwPfwAPMsrIHljTMsAAAAASUVORK5CYII=",
    tagline: "Bikin website & aplikasi dari prompt",
    desc: "Bolt.new adalah AI builder dari StackBlitz yang mengubah prompt teks menjadi website, web app, sampai aplikasi mobile yang benar-benar jalan, langsung di browser. Kamu cukup menjelaskan aplikasi yang diinginkan, lalu Bolt menulis kode, menyiapkan tampilan dan backend, dan menayangkannya — cocok untuk membuat MVP, landing page, dashboard, atau prototipe produk tanpa harus coding dari nol. Revisi tinggal chat: minta ubah warna, tambah fitur login, sambungkan database, dan sebagainya.",
    features: [
      "Website, web app & aplikasi mobile dari prompt teks",
      "Kode, tampilan, dan backend dibuatkan otomatis",
      "Bisa pakai domain sendiri",
      "Revisi lewat chat, tanpa setup lokal",
    ],
    plans: [
      { group: "Bolt.new AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk founder, marketer, freelancer, dan developer yang butuh MVP/prototipe cepat",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "easemate", name: "EaseMate AI", cat: 'ai', domain: "easemate.ai",
    logo: "data:image/png;base64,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",
    tagline: "Satu platform, banyak model AI populer",
    desc: "EaseMate AI adalah platform multi-model yang mengumpulkan berbagai model AI populer dalam satu akun, sehingga kamu tidak perlu berlangganan banyak layanan terpisah. Dari satu dashboard kamu bisa chat, menulis, membuat konten, dan mencoba model yang berbeda-beda untuk tugas yang berbeda, dengan sistem kredit yang fleksibel mengikuti pemakaian.",
    features: [
      "Akses banyak model AI populer dalam satu akun",
      "Chat, penulisan, dan pembuatan konten",
      "Sistem kredit fleksibel sesuai pemakaian",
      "Tidak perlu langganan banyak layanan terpisah",
    ],
    plans: [
      { group: "EaseMate AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk pengguna yang ingin mencoba banyak model AI tanpa banyak langganan",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "flowith", name: "Flowith AI", cat: 'ai', domain: "flowith.io",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFoElEQVRogdWay28TVxTGf3cmNphEaY1lxVbNQzERxAKV8lwBgqhECLVddJcSAZtKSEVC/AH8A7DkD0BtVcSCBYoAgYlwiKxEYIN4CBZBCHAedgDxMontmfHpwiRtmLFxTIKTbznneOb77j33m3N9RwGIiAv4DvgJ+AXYDjSxcGABo8AV4G/gLvBOKVVUH8lvB34HOoFvABeg1YlsOVhADnhOScRfwDAislJE/hSR9yJSlIWPoogMi8gfItKoAXuAH4FGQNVtfKuHAgLAb0BYA7oAL4uD/BR0oA34QQO2Uqr5xYalwOYG4Nt6M6kRCmhaaE4zayx6AQ21/lBEMAwD0zRtMV3XcblcaJqGaZrkcjlExJbndrtxu90oVbt/1CTAMAyePHlCPB5nfHx8RkzTNLxeL1u3biUcDtPX10cymSSXy9ny2tra6OzsJBgMfj0BIsKzZ884efIk58+fd5wBj8fD/v376erq4sSJEwwNDVEsFm15fr8fgO7ubnRdr4F+DQLy+TyxWIyLFy/y5s0bx5yJiQnu3LnD+vXrGR4eJpvNOualUimGhoYwDKNmAbNexKlUiitXrvDq1auKeZZlOda9U55lWbOlMY1ZCTAMg/7+fm7duoVhGDU/dC5RtQAR4enTp1y6dInR0dH55DQrVC1gcnKS69evMzAwsGBGH6oU8P/RT6fT881pVqjKhXK5HPF4nJs3bzraIYBSioaGBjRNw+12s2bNGpqbm+eUrBOqEjAyMlLWeZRSeDweQqEQGzZsIBAIEAwG2bFjB+/fv59zwp/iswJM06Svr49EImGrfaUUwWCQffv20d3dTTgcxuPxsHTpUnRd58aNG/NGfAoVBUy9dXt6ehgbG5vh60opQqEQR48e5fDhwyxfvhxN+29Jfa2FXlFALpcjGo2SSCQoFAozYj6fj0OHDnHgwAF8Pt8XNWRfgrIuNOU8ly9fJpPJzIjpus6mTZs4ePAggUCgbuShgoB8Pk9/fz+JRMLWsPl8Pjo7O1m9enVdyUMFASMjI1y9epWXL1/aYs3Nzaxbt25GzdcLjgxM0yQWi5XteTweD4FAYN7JVQPbIhYRUqkUFy5cIJPJOHaUuq7jdrvnnIyIICLTnWxDQwNKqYplahNgWRa9vb0kk0mb88wnisUi6XSaZDLJ8+fPMU2TVatWsXHjRlasWFF2vzBDgIiQTqe5du0a4+PjVfXzcwER4dGjR5w+fZpoNDr9bL/fz+7duzl+/DiRSMRxJmwzkMlkpkfga+H169ecOXOGs2fP8vbt2+nr2WyWFy9eYBgGp06dwu/320TYFrFpmmUbtvmAiHD//n2i0Sjv3r2zxT98+EAsFiMajTryqrsPiggPHz4sW7JTZV2uE667APj8/nnKmZxQdwFKKcLhMF6vt6xder1e2tvbHeM2Abquf/YNO7V5qSbnc62Gruts3ryZPXv2sGzZMlvc4/Gwc+dO9u7d62ilNhYtLS20trby4MEDx2lzuVy0t7dXHDEo/fO2cuVK1q5dSy6Xs7maUopAIEAkEiEUCnHkyBEKhQI9PT1ks1lEhKamJnbt2sWxY8cIh8OOz1PySfEZhsHt27fp7e113FE1NjbS0dHBli1bcLkqHysUCgUGBgaIx+O2e+m6TiQSoaOjg5aWFizLYnh4mMHBQR4/fkyhUKC1tZVt27bR1tbmNOMTwDmbACi9FScnJ51XvaZN77iqQaV7LVmyxNaSmKZJPp9HRHC73bhcrnIzXV7AIsEEcK7uLvSl0Cidvy5WWBowxuIUYQFjGnCd0gn4YoIAr4BBDTgLpD5eXCzIA/3APQ0YpPTdwSjw9Xro2iCUyN8F/gHSSkQ0Sl+q/Az8CmwAPCy8k/si8AaIA2eAG0qpCQUgIooS6VZgC/A9pa9WFgosSmZzE7gHjCqlTIB/AfJlKK6ePPvBAAAAAElFTkSuQmCC",
    tagline: "Workspace kanvas AI multi-model",
    desc: "Flowith adalah workspace AI berbasis kanvas tak terbatas: percakapan, hasil generate, referensi, dan cabang ide tersusun visual dalam satu ruang, bukan satu utas chat lurus. Kamu bisa mengirim satu prompt ke beberapa model sekaligus untuk membandingkan hasil, bercabang ke arah lain, lalu menggabungkan yang terbaik — enak untuk riset, perencanaan, dan produksi konten multi-langkah. Dilengkapi agent yang bisa mengerjakan tugas panjang dan sistem pengetahuan untuk menyimpan konteks proyek.",
    features: [
      "Kanvas visual: prompt, hasil, dan referensi tersusun rapi",
      "Satu prompt ke banyak model, bandingkan hasilnya",
      "Agent untuk tugas riset & kreasi multi-langkah",
      "Cocok untuk proyek yang butuh konteks panjang",
    ],
    plans: [
      { group: "Flowith AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk peneliti, kreator, dan tim yang mengerjakan proyek kompleks",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "gamma", name: "Gamma AI", cat: 'ai', domain: "gamma.app",
    logo: "data:image/jpeg;base64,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",
    tagline: "Presentasi, dokumen & website dari prompt",
    desc: "Gamma mengubah prompt atau teks mentah menjadi presentasi, dokumen, dan website yang sudah terdesain rapi dalam hitungan menit. Kamu tinggal memberi topik atau menempel materi, Gamma menyusun struktur, menulis isi, memilih layout dan gambar, lalu kamu poles seperlunya. Hasilnya bisa dipresentasikan langsung, dibagikan lewat link, atau diekspor — jauh lebih cepat daripada menyusun slide manual dari kosong.",
    features: [
      "Presentasi, dokumen, dan website dari prompt/teks",
      "Layout, isi, dan gambar disusun otomatis",
      "Edit bebas setelah jadi, bagikan via link",
      "Hemat waktu bikin materi presentasi",
    ],
    plans: [
      { group: "Gamma AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk mahasiswa, guru, marketer, dan profesional yang sering presentasi",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "kapwing", name: "Kapwing AI", cat: 'ai', domain: "kapwing.com",
    logo: "data:image/jpeg;base64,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",
    tagline: "Editor video online dengan AI",
    desc: "Kapwing adalah editor video online yang diperkuat AI untuk kebutuhan konten media sosial. Fitur AI-nya membantu membuat subtitle otomatis, memotong dan mengubah format video untuk berbagai platform, membersihkan audio, dan mempercepat repurposing satu video panjang menjadi banyak potongan pendek. Semua berjalan di browser tanpa instal aplikasi berat.",
    features: [
      "Subtitle/caption otomatis dengan AI",
      "Ubah format video untuk TikTok, Reels, Shorts, dll",
      "Repurposing video panjang jadi klip pendek",
      "Edit langsung di browser, tanpa instal",
    ],
    plans: [
      { group: "Kapwing AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk kreator konten, admin sosmed, dan tim marketing",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "morphic", name: "Morphic AI", cat: 'ai', domain: "morphic.com",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAP1BMVEVHcEwAAAD////g4OAAAAAAAAAAAAAAAAAAAAAAAACvr6+ZmZkcHBzx8fE8PDxvb298fHzLy8tWVlYqKir6+vrZ4CxUAAAACnRSTlMA////QiFgv4DccWG9vAAAAqZJREFUeJzt29tygyAQAFARrYqCcvn/b602sQFyAXVhOx32MQ/Zw30G3Kqyom36biBJY+j6pq1eR9t3aZPvsRpepk/cdjuG/qkXmkyt/yV4nfCVsfl3wZedv8+dfoveaj9GfkJ++6DJ3v+32OdBm3n+PaJr8SbALXrMAdhiaHE74KcL8GbAFussaDDzE9LgjsA2BqgjsI5BhbgGbgDc/IQUQAEUwL8AaCEEHmBSI6OUjkgAvcj6FgsKQEhzz1+zCQGgaF1jAuz8KAA7PwaA1bgAxZEBbgfkBwiKDJgNMmCpkQFjfoBYjx057udeCDCJmTG2aDCAYpRvwy6nGICeJd2WqWFAgGncJ71REQDF7puEoTAAJR+Z5jBgeSxRGIC213wYMFp7JAhAyPoIYLb3aAjA5G66IYC7RUIAZvfUCQFcLgDA64AQQLhbNADAO3ZDAO93AICf6TNAS/fn6wB/BAIA/5S+DhBekwIAb8ZCALwm/XXAUgAFUAAFUAAFUAAFUAAFUADJAQYZYPjnOyIfIKEBtdSHANdvyZ7uhMkRAJ+hAXx/nIoDyOB73lHAfk8ZBzDht7SDgP2aMhIggze1RwGP98kYAFXv/vUswL6NDAN4zGPmIQCzejQMiMp/AGCo84ehGxIjI/o/BjCN9/Sju6I+X1JxGX4piAQQzaiUbPEX9Lt7wlmuwVRkergnG4P9ZmTOfkAABghu+okBMXtOUsDZKQAGODsCUICIUycp4PQMgAKcHgAYQNypkw5AL7Qf4PnesPOfcV0CaMY5p/LpkMoGIFrNKv7QSwAAigIogALAByB/3j/gFzigl3igF7mgl/mgFzpVLWapV/MXit3wy/3QCx7xSz7xi17xy37zFz53T9Xf2KXfWyfkK35/W3+fvvy/88v/vwGbgGSmdajWBAAAAABJRU5ErkJggg==",
    tagline: "Studio visual AI, karakter tetap konsisten",
    desc: "Morphic adalah studio visual AI untuk membuat gambar dan video dalam satu workspace produksi. Keunggulannya menjaga konsistensi karakter, gaya, dan aset dari satu adegan ke adegan berikutnya, sehingga cocok untuk storyboard, iklan, dan seri konten yang tokohnya harus sama terus. Generate, edit, dan susun hasil akhir dilakukan di tempat yang sama tanpa bolak-balik ekspor.",
    features: [
      "Generate gambar & video AI dalam satu workspace",
      "Karakter/aset konsisten antar adegan",
      "Cocok untuk storyboard, iklan, seri konten",
      "Akses berbagai model visual populer",
    ],
    plans: [
      { group: "Morphic AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk kreator video, agensi, dan brand yang butuh visual konsisten",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "oneover", name: "OneOver AI", cat: 'ai', domain: "oneover.com",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAY1BMVEUcHBz///8AAAAXFxcUFBT7+/saGhoODg4JCQn4+PjW1tavr69GRkbu7u7g4OCRkZHBwcG5ubmlpaUmJiYtLS07OzsyMjKHh4dNTU3Jycl2dnbo6OhSUlJubm5iYmKfn59/f391sIm5AAADeUlEQVR4nO2Z6XLjIAyAXYEN+L7jM+77P+WSAI638ZFNcWZ2Rt+vJs5YQjeq4yAIgiAIgiAIgiAIgiDIf4tHOQCjlAIAJR+XLmWH33naStLg0hCAT+pAoR6zyP2acaO0q4B+SLwH4RR/PdHnw2eswHkSPYu/EeUOnCXVY8AJ4cAIdP26+LsKl5OMADBMt4DLRza52/IlgcPsi6fke/a5WJ6399MgyPx+6ZK44rbl8ypbOapIk0Za5gYJk+yhQ9xY1oBVKyHvBgMF6qlfECqLwjTbJq6seoGWz0En2vpn0lNwMqNCXNisCDx4Pr9frJyRss5okFk0AR911Is4CHwjIVnNdwjj3edvAa0268hkuF19/WldADcaCGtOIExnXAgy4jxeaAnhupF5qG0U2DIBv6oXXsB8Frs2hlE9F1dLYQDJ/X19aCpsoZyQbZ3QxGxgqRhArsJ+dimk9y/aLQUIVyVJhHaiACalwOMLFZTppo+1zWan/VaBi4rBRp/Hq+ODICOVKly+HQVYo86T69eZ83XbrwcVBW5ppTF7oOqQGG+1l0Kj06ze9jBXBdEd7eSBjkJp9KEuBzMMbIeA9EEZ/WW0X0IH02iF789/7p4O4kMl/wWuvb5kP8lBjQ+treEMnsYRf3/wM6lbWFLAc9If8nci8K6AsplfWlJAZsL3YugT09Hga10B+crGNPo+uB7Glm0X3N+pvBA3JT8u8boSWQvCxTv7l64doBpmanM4Ni3hlRZHit5mIVLQRpXAV2Y9pmeSzqYFCFF58Mq4q4u3W1m9JeoofMEHpmFvzK1vK9CpNJyOk1CFi83J/IYZM4RzYAIP1A/dxvK+xLTloyjQVcjq5eiOacvuzizkPMb2/Yb9FsYEItxJL1brm6ytYWABcXRHirc1YLW+un3ZvaErTHhLDTaOx2f5x8nylgbmoi5GvlJkPLiaTULqnSFfFnnTlEXAfrYlDyA3l/eoOmlluVjWREkFDzMQBvVlXqREw2nbQt481kV90JWgKcb88SC6Wl+TLTRYLqxEFGdTkkyBHy2Wd9FwonzphWJtZbcgrU6zv4KyROzIz73zV+ZQBBsqiNOPr6BwXVPBzUY4of6twnh48cVya+3GScM+Jf4GBajHPG19SZvmXQUf+3/JjKw+4BVlWRAOa6UZQRAEQRAEQRAEQRAEQf4X/gD2dCPnKgpkhAAAAABJRU5ErkJggg==",
    tagline: "Semua model AI dalam satu akun & saldo",
    desc: "OneOver mengumpulkan model AI dari berbagai lab besar — chat seperti GPT, Claude, Gemini, Grok, plus model gambar, video, suara, dan musik — dalam satu akun dengan satu saldo kredit. Jadi kamu tidak perlu lima langganan terpisah: satu login, satu tagihan, dan kredit yang sama bisa dipakai untuk chat, generate gambar, membuat klip video, voiceover, sampai musik.",
    features: [
      "Chat GPT, Claude, Gemini, Grok, dll dalam satu tempat",
      "Generate gambar, video, suara, dan musik",
      "Satu saldo kredit untuk semua model",
      "Satu akun, satu tagihan",
    ],
    plans: [
      { group: "OneOver AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk pengguna yang memakai banyak model AI sekaligus",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "pixverse", name: "PixVerse AI", cat: 'ai', domain: "pixverse.ai",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAWlBMVEVHcEwsDFYWBSoSAyMYBS9OLTIMAhcQAyAVBCkeBzsZBTEbBjYoC1AiCEQwDl77nFvlg4jvj3HOZO/aeJzicOaxWePPbLDsfcJxQciGSc3EYcRZN8CTVVNOKYebrawUAAAABXRSTlMAt2HejYdpxokAAAfbSURBVHicxZuLlqI6EEURH6A8GlRQUP//NyfvVCWVENSeLmfm3tU95OzsquD0WpJlocrz3WazZVWwOrxR7LKSX7/Z7PI8GENnb8p3Ehd4NokU+fb74bq2ywy730uXtYvv/rfjeUUs/KJ8WNu/3L4sUsJ/zCcJfn36cHmz+F/3zyv/43yX4P/nHw5/cP5wbf+0AbzyP20Arz86gbZ2nwko9/tPCT6YgH33w6t/fgSQv3sE9v2PqU8Qtm924PnT9z+Gof+A4L0OPHuY/xEB78Hmnfy+/46DDQNY++/Pp4nvP5+DYv0IPPuOvRwF7xOsBnh2nQH4BsHaGeT5HengzZtSvg5A5AccvEeQr3oj0PlfJNitOYXPW3dzCNBZeOcnyM0KAJF/6y5hB28BJL8TPG83YOBbBNtkgL3IZ78uEYL1t8R0gJsoruAiu9BTc7CaIBngedPVXWIO1t6QtqlvBTdjQBBcgmdhJUGRJZ2dYn+zZfL7gAO2ZPKJTAQAHeBj6ClwHBSyUhYuYwDFQS7C/piBAdYCS0A52FsCfn2EhCXE3gyLwiw03lAPaAc/HkGx7CIEoK+0AFcMEHVQugRF0AMJ4F5dMICro6Czo0icBWKNgAgfgLxwvN6uluHiOqBuicQyFIMLQIGzy2YZf3V6YI+jT0Cv5DFkCfH8FFyhgsuIHfTEHKQSZIvpyoAikAwaIHYWntEFCYDoX+ctAA5G6aCLnoU0gmwx3RiADkbdhdhRiBJohiwhXs7AVTMIgNGdA6oNCwSFBljKNwasAp4/orPQU6fRuyX6CFlCPDQg8q/MgOegpxwsE2QJ+daAGsWFHkCCxf0lAaAZkF0YCQfUHHRLBCsNmC7IeHsUgnOw/7IB5UApcE8jcVdeUvCmATOGbhP8H1y/BnDGDOM4huYAOyi/BODk2xbg24Ftgr4nLgxBHKBULwFwxhCz6yAwBx8ACHklKwag8s9eD+g5AA4qtdBqgFKlC4DhfHYRxnkOjQFsw8+hNJtZAcC963hWwoDbhHGcA3MA3xw7tozcTDJACTfvGgAUzEDEgR6DvVoppIE0wJlRCYCz42AkALyfGruD2QWtwQUQU++WMHAFDGelwCBcxsAcHLHKJQNEODAAe3AWB9F30GEHe2I3ZQzAkw9mwJRWMM8LDoj8wvWQLceDGZDxRsMcddA/C3I3GMEAlP7ohQwYB0iB6+BC6CcQMrD9cLktUA5UviGw94Ouex6iK5YOQBnePmVAW5ixA9uGZ2w5ddIgQDTeM2AtzMiBfVvg9k8LBhRBtqhfAfCXRzDPlANm/8RrcdlSApTR/YulDjLe9QB6MNv4sjiBWiLIYts3q/AWuArErXH2HLRFCePF7xhBFk0vT8CA34bzdZixA23fq2BMCEDjKwOTyccI8zwAB459RwQpgAbA6RIgSGDy5zYQb5ZLNeDGS4DBtgEwDIN28ArZBwxJAH68asEA0i2Cyp/YRVUc4ERK8ADIy4SB84AYtAIxBsx+ZWqVBBeAvlC2APbAULAeMPsgfokiChC4piokwDD4EgZu34uPUUQAAvFVdZhAOJYwtEUoPiyCBgjGV9gAnsb7IZZPIqBJyEC6j6AXcVqgEc7DdJ9av/9rLGQ6nxBgl/ANCAIWP02v05HXKoTSWsjC9sECLoDIZ+HTnVVxhLXCggWIhtMAw8DjxaupjikIDoN+e8hS8gkAES8E3FUPliFIB5mfT1zKASYnX+3/fn+UPkDIgy8h87io6xjA5MXL/bOqKIAAg5eWLebzpaQBRaHiWb5CeIUISAosoXIMkPHHY2kNTLKk/XtwCCIIjoFtJN+sUUxKwDRZAF2PexzARUAA2wgAWKHE8XL7k4p/3NsFAJchCBCI5wZY2e2jBjAAMQQNeyUShABC8dxAIJ7tn/86NbKiFCRBAMC9tgjmC4RHe2xsBSkIgnKTbRLyuYGAfqngBQE4A41AKAAAkXy23gMRGP8cgVfV+JVCwAzs3HwKvTmemhc1fg+h4PGoCQCKwSPYZflSvl3s5e1fxT8eLzI+iiBzcxcgmM8Xq14ifoIEEYC4BA2QJecDBCee1ZGOpxgAQVVmEiCQTy12ah9eAwRALV5kfACBJ/NP9RqA+O5F8YyjQHAMNDKcZvD6oACqE/9c78YI8OMxg1y9VggPWC/2ZfYN8ZtgcB0YBfxDrTkNEAhXKcf6hQTwr9rvEhCBMRAfrabzCf1yeybpZfPbuq5rhNDEECqjQH60mwAgWq/Wt2URWvcbSgNqApKgIuVHu3MfAHe/tu6dal6sWuLrBAJ2IEs94uABOLtvtHtURC5CaHwLHoB+wCGW3/juVXwrGFrzoiAwgktgHjaKABB7V3FtjaNpilAToAA1BXS+v3OxbfafVvxRy/9rARZyUNcBB3YC1EEw8QBAnmhfvI2uTbbGwB7wHQHej6ojeuiOFuDv3ezcK43hMWAHwAB+1KvyBNSo/61isLulSv8NnF4TAFXjPmzmG4D2+bYSqzY+wCTWHoH3wN8OC0C9BwOfhiB6YRD0zRkCEI+e5s4EIAFpyZgBHAk4i/T+NQFKb8z0te8gOATAgdt/exopAaniSQoK4Rh66JVL8PS3xsD6dDiIoAnxh5933gC8u3tDYc8Cr/iDz8LCFtyB0kd/yYF4T0t49FsybNovCQAK2tSH3w0Ff/z/K7WLPf7/D6cCovQWG1wBAAAAAElFTkSuQmCC",
    tagline: "Generator video AI text & image to video",
    desc: "PixVerse adalah platform generator video AI untuk mengubah teks atau gambar menjadi klip video bergerak. Dilengkapi model video buatannya sendiri, kontrol gerakan kamera dan subjek, serta template efek siap pakai yang lagi tren — cocok untuk konten TikTok/Reels, animasi foto, sampai kebutuhan iklan pendek. Hasilnya bisa dibuat dari prompt sederhana maupun gambar referensi.",
    features: [
      "Text-to-video dan image-to-video",
      "Kontrol gerakan (motion control) subjek & kamera",
      "Template efek siap pakai",
      "Cocok untuk konten sosmed & iklan pendek",
    ],
    plans: [
      { group: "PixVerse AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk kreator video pendek, marketer, dan penjual online",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "spikes", name: "Spikes AI", cat: 'ai', domain: "spikes.studio",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAElBMVEVHcEyfl/+cl/6el/6plv6FmP4zT9amAAAABHRSTlMAir5Hzc+vyQAAAfpJREFUeJzt29uOwzAIBND69v+/vFtFm21jbJMYZl7gufIcxZVALXm9ouBVci7M+PquTMvP9ajEiU/1LHI8A1BqZQJKrlTANR4MSF08FFCEeCBAjscB+suHAqTLBwIm8RDANB8AmOcDAPN8f8DiAfgDFvkegO9RCw64jlpoQDdqYQHCqIUEiKMWDjAYtVCA4agFAoxHLQhgNmoBAPNRyx2wGrW8ActRyxegGLU8AapRyxGgG7X8AMpRyw+gPNgNoB213ADagw0Bz0YtM0Bp77o/alkBcjvq9qhlA/iL/y0GILXGBJTWmICSGxVwjQcDUhcPBRQhHgiQ43GA/vKhgGE8BiB995CAaT4AMM8HAOb5/oDFA/AHLPIDEIAABCAAAQhAAAIQgADQAf4/0ykfAAuQyICP/UMK4HP7kAD4Xr+EA67bn2hAt/+KBQjrt0iAuPmKAwxWf1GA4fIzCDDevYYAZmvPi3Ofr/EsL1938O0ndVZSxa8Ovt+0/isvLl9zcFJ+TgQo9/6V+Yz/jpPyc06Ap03LCvC4adkANpqWBWCrae0DNpvWLmC7aW0C9pvWFsCiaW0A5md4PYBzjceqad2vY4/OrGk9KNum5VbkeH3TQgNwbxqS4/VNCwdAv2R5jYe/Zsq7fAFAecGUHK9vWn6lbFqORX7DOkpbP7OTeSp8lVKgAAAAAElFTkSuQmCC",
    tagline: "Potong video panjang jadi klip viral",
    desc: "Spikes AI membantu memotong video panjang — podcast, webinar, live streaming, gameplay — menjadi klip-klip pendek siap unggah. AI-nya memilih momen paling menarik, menambahkan caption animasi yang enak dibaca, dan memberi penilaian potensi viral tiap klip, sehingga kamu tidak perlu menonton ulang berjam-jam untuk mencari bagian terbaik.",
    features: [
      "Klip otomatis dari video panjang",
      "Caption animasi siap unggah",
      "Skor potensi viral tiap klip",
      "Hemat waktu editing konten pendek",
    ],
    plans: [
      { group: "Spikes AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk podcaster, streamer, dan kreator klip",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "videotto", name: "Videotto AI", cat: 'ai', domain: "videotto.com",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAZlBMVEUKCgr///8AAAD6+vp8fHw4ODjm5ub19fUFBQXp6emIiIi9vb0iIiJYWFjx8fFpaWnFxcXQ0NCwsLARERHW1tYzMzPg4OBjY2NycnKPj489PT23t7cnJyeenp6VlZVMTEwbGxtFRUUKcCrjAAACzElEQVR4nO2Y2ZKqMBCGoRMhLGFfFQTf/yVPgqJY2hwk48XU9Fc1U8ME6T+9pcWyCIIgCIIgCIIgCIIgCIIgiN8E7ED8pP3u8Dkh/Jx9mXrOp3in8eEDQ2/kib0Dp7ub1RExsA8ywoywBF2yT7NNAXGRlAYKwEeN9JChazHM28+YHV1MBKSYjeoAeHSuZQBW46mLIN+fBhCiNjIoC2wt1VsWUAZMX51NHMAxG+4Ag4cttqC9z53rnfIrEUgAYoaJUyZhCG5XlUFbghLdpATcO2kI4N8/mX2lBgJhQYstRrxeeM4kAuKEOblWTu4xAapHLG41aMtQOpgDdJbhbWBJYhIBiTnA2i6g/YYAXz90LQQPotpEQFe9237Fp2dCjQVoSTGanIYvVeAWQR/PWQXHHu2Fd0yKUHfTxnMVkVck2ZnXQxlai3EHILzwk+NiDUljEoGrjbIMc3TWEvp/neT/O5a2mdo55enVGLOfbnZAXg51HNfqp2k4577vt22rfnPexFIOhy5/JwN0FGRzRkcTf7OA8Ri3p3dJr1A5UBVJkPFBLOYr9Wcuz0HquHgGsA/6sH5eeIz7lecx5gbNCLfbD36ymn5TBLrPinCK9qVNVvZkXyc8kfdrN83sKkKAUa7UN+Pb2+D13s9RkcaOQXXO6bzC0/6JKNzbBqHD8noSIEJ0UnpiexG+KkCPOu3WlWH9ie1F+CoAn0bVzA/4V5Kn1DwaCED36A0r06CdXc6Pi2o0EIB296qDEGlY6vBVZfyQ3u+3L3LUycWaA6YKmSt0bxFODuBojwsgR0uADaCL+KbAMUkBtA+oTQ7oWjF13lmBSREe0CirzMbF3TqvgOlbkcE4Cg1qww7wYZg187BmaZHdN9rQKt79TQSMCTOoAUu5kO1g4XN1thu9mDnyHTzNn8Ls3dSed4NG76IIgiAIgiAIgiAIgiAIgiCIP8c/NC8k1rt6tpEAAAAASUVORK5CYII=",
    tagline: "Repurposing & clipping video otomatis",
    desc: "Videotto AI adalah alat repurposing video: satu video panjang diubah menjadi banyak klip pendek lengkap dengan subtitle otomatis. Cocok untuk mengolah rekaman webinar, podcast, atau video YouTube menjadi konten TikTok, Reels, dan Shorts secara massal tanpa edit manual satu per satu.",
    features: [
      "Video panjang jadi banyak klip pendek",
      "Subtitle otomatis",
      "Format siap TikTok/Reels/Shorts",
      "Produksi konten massal lebih cepat",
    ],
    plans: [
      { group: "Videotto AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk kreator dan bisnis yang mengolah ulang konten video",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "weshop", name: "WeShop AI", cat: 'ai', domain: "weshop.ai",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAflBMVEX///91MP769//49P+AQf5+Pf6XY/6DRf6yi/7Ruv95Nv7z7f+pfv6vhv7h0v/AoP/k1v/Gqv/dzP+NVf7w6f/s4v/Wwf/Kr/+1kP6UX/6dbP6+nf+QWf6ZZ/7byP+fcP65l/7Dpf/Msv+kdv7Xw//SvP/p3v+mev6ITP6wif6r/T+pAAABfUlEQVQ4jZVTWZuDIAwED7zRWu96YG273f//BzcQrOA+7Ld5aAMzJMMQCflH1DzRWdP8RpOUQvisdQhxAzpUJ7z1qQ5vJR38PW38To0IYko3G3cC2M+4w/MeOfGpQwt7D0y5oqQnBRml/WchqyU2XowG4QJ4a+NlTA/ZiUfpaON1jMKGqCyLWtrBbYLc2sxremleOgYBLBK2ETKuq6txF1YzIZW4nij+7ajAnMMwbw0n7fuARULZtlPW3SCN1MXzUTImPIa1A5aGsXHFQhqWIyO1egeTUEa+wBFfsysR2PpUn3VviHY1wjcocqQq+cR7w7JSj3Bz+dzKjqo2POwiJeRKpQ8KA7xupO2GyWKEzEb76YUPpsdjkC1etn1LgYCaCDh6UQO6cJfMnYeUr2jU4rBTf8xXEcZ7oTeIqX1l2wK/zpnxroijPgTQlMs12zqRMcMHr1dUIY8ttsq4Hz95h4WFAQ932OAMqR+bk+ibMTZk+WMfouqZhs2++CN+ADYcEmplrf2vAAAAAElFTkSuQmCC",
    tagline: "Foto produk & model AI untuk e-commerce",
    desc: "WeShop AI adalah studio kreatif AI khusus e-commerce dan fashion: membuat foto produk, model AI, dan virtual try-on tanpa sesi foto mahal. Kamu bisa mengganti background, menempatkan produk pada model, mencoba pakaian secara virtual, dan menghasilkan visual katalog yang rapi untuk marketplace dan iklan — semua dari foto produk biasa.",
    features: [
      "Foto produk & model AI tanpa sesi foto",
      "Virtual try-on untuk fashion",
      "Ganti background & rapikan visual katalog",
      "Cocok untuk marketplace dan iklan",
    ],
    plans: [
      { group: "WeShop AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk seller online, brand fashion, dan tim marketing",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "colab", name: "Google Colab AI", cat: 'ai', domain: "colab.research.google.com",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFAklEQVRYhbVXW2xUVRRde99hpp3pdFKehYJiLZTysDyMPCSm0qAIajB+oNFEjP1AMdoETUBDAgZQJHw0GqMoIRp8kBhjNDRAgy9SBIqBQmgk0AEkLS2F0qGd6bQz52w/5nnn3rZTxPV179777LXOuefusw8hS2it8wE8KSJLAJQDKAbgjbtvA7gEoJGIDgPYz8y3s809FHGpUmqPUqpXsoRSKqSU2q21nnLHxCLiVkrtVEpFsyW2ERJRSu3QWucOd9ZTlVLn7pTYRsgZrXWJHRfZkM8VkYPMPDrTp661oO/XQ4icOonoFT90oAsQAef7YNxbDGf5XLgql8EommQ3qQ5mfoyITg8oQGs9VUTqM8lVWyuCuz5C35FfAJHBl48Irocr4FnzJozCCRYRRLSImS9aBGitPSJygpmnpw8K19Wip2Y7JNw7OHGmjlw3vOvehatiaaaIs0Q0n5l7AYATDhF5L5M89N2X6N6+adjkACC9IfQ3/GmxM/MsEdmcFBpXVSoi55jZSDjCdbXo3r7JNrmjuATOhxbBGF8EEEG1tqC/4SiizReSMTkrnoG3ej1Alm0GrXWUiMqY+SIBgFJqDzOvTgSoay24VfU8pC9sGmiML0Je9Xo45823FdZ/8hi6d26Fa3EF8taus41JE7HbMIwqEhGf1rqNmXMSzmDNGwj9fMw0YETZTPi21YC8XkuydEgoCHJ7Bo2JCwgRUSGLyIp0cun1w1W2C64HO5LBPHIU8rfsHJIcQFbkAMDMbgDLWWK1PTWD9n2AoeFe2gLPyssgp8DzylqwryCrxMOBiCxxIHawpIydvyWfnWVdcBTlwVm57K6Tx1HuQOxUSwkINpkijCkLAIdjwAyV24JZs21c6ULFdFOuYkbqSI0h0mF6pVzbEn5HaO2yVFEf2wX+X+iPWss4I9ZMpDBijOlVQhdwt+BxWYpSwIFYJzMqYaG8GZDO9mREW1cTxuooRrD9Pjj8jv1vd6lDo+pzcwkf57MI8DOAxnQLFTyafD7QNxHPtRaj9vLvtiSD4USzstimjjcyTY0c7+FSAsatQgQO7Oh5AJu75yIMA5+c/QY3w11Zk/eEBd8fj5hs94xmFGasABEdZgD7tdbJtaLcyfjMswE/hCcnAzvDAVT/sQ2B/u4hySMK2PJjHzqD5g33RLn5E8ZLcS3Hu9dv052rZq2B25FjGvD3LT9ePPg2jrT+NSD5ha4reHX/PjT4+032kR7CU3Mse+hrIupJHMdTRKSJObXTDlw5go3HamyJJucXYWHhHEzKKwQR4XrvTZy63oTGG+chEBjhErjbXwdFY+V787M5WFya+v5a60j8OG5OfhSl1A5mfiudaO/5n1Bz+qsBZzwYSHmR2/4aXp5XjtWPOE0+rfUHhmFsANJaMhFxa62PM/PM9OBD/9Rja8OnCEWH1xUZZKCq7AVUzXo6k7yRmRcQUdgkIO4sEZGjzGyqRm2hG/i4cS/qrtZDD9WUApg3dgaqZ7+EaQWmYwZa63ZmXkRE/oTNUhlEZLbW+lCmCAC4FuxA3dV6NLSfRXPgKm71BSAC+Fxe3OudgNljpqFy4kKUFtxnEaW1bieix5m50eK0CS5RSp25ixeT0yJSPCRxhohcpdSHSqnIfyDuV0q9LyI5QzMOvhpfKKWCwyAOKqV2aa3vHyq/tWceWIgXwHIxX899cXcAgB/x6zkR1RJRTzZ5/wXdyH6XrEznkwAAAABJRU5ErkJggg==",
    tagline: "Notebook Python dengan GPU untuk ML",
    desc: "Google Colab adalah lingkungan notebook Python di cloud untuk menulis dan menjalankan kode machine learning dan data science tanpa perlu komputer berspesifikasi tinggi. Paket berbayarnya memberi akses GPU/komputasi yang lebih besar dan sesi yang lebih panjang, cocok untuk training model, eksperimen AI, dan tugas kuliah yang berat di laptop biasa.",
    features: [
      "Notebook Python langsung di browser",
      "GPU/komputasi lebih besar untuk training ML",
      "Tidak membebani laptop pribadi",
      "Cocok untuk data science & eksperimen AI",
    ],
    plans: [
      { group: "Google Colab AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk mahasiswa, data scientist, dan praktisi ML",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "tripo", name: "Tripo AI", cat: 'ai', domain: "tripo3d.ai",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAACnUlEQVRogdWaT4vTUBTFf5kZEcSNLl2MFcGVCGLX9eWzuLBLd24seUUZ8CMMRXDjxm8gFVIVZRgGC7py7UYRceMIdWFctB3a5v1vHkkOXGjam7xzzr03SduAGteAA+AYOAWKmuJ0weFgwcmKPWBYI2FbDBccldgHPjSApC3eLbiWnP/UAHKu8XGzEg8aQMo3DgES4Bzwd7MkLcH1XeAFcLNuJoG4lAA/gct1MwnE9wT4x7yV2ogiYT4QrYX2omDCxQtV05jj9x//fYIrMJuG7GXHk0N4cwJvT9zyd1ySpJTkeV5aKAYe3YfxCAZ9t/xdQJoSpJRkWUan0yFJEiaTCTB36G4Xrl7ZjrAOvS7kx/D1mznPqQJLZFm2tv04UhWWeHjPnmOdgaJY/3g4HCKlPNse9KF3x7xIr1t+z6XHXx/B02f2POM9hwpCCOd7lkGfYjYtx6Bf2T2ROSHP85KAPM+bQt5+IRNClM5AAGmang20DuORun3O3y6voYLt+EtYVaqqUMyHoxL3VZBSVtNCQCGE8F5ERX42LedJKb3N8RZgqoJqoF3d15H3cN9dgK4KqoEej8Jbx9N9dwEmxzar0OuGt46n+34CdK1kq0KEwQ0X4DPQg/5ciKv7AeT9BeiqoGolnzYMdD9MgM9Au4oPJB8mwOSkqQoR3A8XoHPTVIUI5LcT4DPQIRWLLkBXhaJY7+lIrVONANNACyG0n2+KrE2AyWETKnK/GgGgv6+JTL7w+lJvQpqmVR3KG5W5oRvoWO5TZQu5iIhAvnoBUB7q5Rkpxlqt/3l9B/hVN4st8GMHGNfNYgu8SoAbwJe6mQTi1vLFcyIMWOR4uapkD/jcAFKuMUXx79I+cNQAcrZ4j+JRg9VKtPZhj1W05nGb/9lUqK+34kR8AAAAAElFTkSuQmCC",
    tagline: "Buat model 3D dari teks atau gambar",
    desc: "Tripo AI mengubah teks atau gambar menjadi model 3D yang siap dipakai, tanpa keahlian modeling manual. Hasilnya bisa digunakan untuk game, animasi, desain produk, sampai cetak 3D, dan bisa diekspor ke format umum untuk diolah lagi di software 3D lain. Cara cepat membuat aset 3D dari ide atau sketsa.",
    features: [
      "Model 3D dari prompt teks atau gambar",
      "Siap untuk game, animasi, dan desain produk",
      "Ekspor ke format 3D umum",
      "Tanpa keahlian modeling manual",
    ],
    plans: [
      { group: "Tripo AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk developer game, desainer 3D, dan kreator aset",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "venice", name: "Venice AI", cat: 'ai', domain: "venice.ai",
    logo: "data:image/png;base64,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",
    tagline: "AI privat & minim sensor, multi-model",
    desc: "Venice AI adalah platform AI yang menonjolkan privasi dan kebebasan: chat, generate gambar, video, dan audio dari banyak model populer maupun open-source dalam satu tempat, dengan pendekatan minim sensor dan tanpa menyimpan data percakapan untuk model privatnya. Cocok untuk pengguna yang ingin fleksibilitas model sekaligus kendali atas privasi.",
    features: [
      "Chat, gambar, video, dan audio multi-model",
      "Menekankan privasi, minim sensor",
      "Banyak pilihan model dalam satu akun",
      "Cocok untuk kreasi tanpa banyak batasan",
    ],
    plans: [
      { group: "Venice AI", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk pengguna yang mengutamakan privasi dan kebebasan kreasi",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  {
    id: "nopecha", name: "NopeCHA (CAPTCHA Solver)", cat: 'ai', domain: "nopecha.com",
    logo: "data:image/png;base64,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",
    tagline: "Pemecah CAPTCHA otomatis via API/ekstensi",
    desc: "NopeCHA adalah layanan pemecah CAPTCHA otomatis yang bekerja lewat ekstensi browser (Chrome/Firefox) atau API untuk kebutuhan otomasi. Paket Basic-nya menyediakan kuota solve harian yang besar, sehingga alur kerja yang sering terhalang CAPTCHA — misalnya pengujian web atau otomasi yang sah — bisa berjalan lebih lancar tanpa menyelesaikan tantangan manual berulang kali.",
    features: [
      "Solve CAPTCHA otomatis via ekstensi/API",
      "Kuota solve harian besar",
      "Untuk otomasi & pengujian web",
      "Panduan integrasi tersedia",
    ],
    plans: [
      { group: "NopeCHA (CAPTCHA Solver)", info: 'Harga dan durasi tanya admin.',
        items: [
          { d: 'Paket Premium', p: null, f: 'Tanya admin' },
        ] },
    ],
    notes: [
      "Cocok untuk developer dan pengguna otomasi web",
      'Harga dan ketersediaan tanya admin',
    ],
  },

  /* Jastip Dalam Negeri (24 Des 2026) */
  {
    id: "jastip-dalam-negeri", name: "Jastip Dalam Negeri", cat: 'others', domain: '',
    logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23f97316%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23ec4899%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27128%27%20height%3D%27128%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Cpath%20d%3D%27M34%2046h60l-5%2052a8%208%200%200%201-8%207H47a8%208%200%200%201-8-7z%27%20fill%3D%27%23fff%27%2F%3E%3Cpath%20d%3D%27M48%2046v-6a16%2016%200%200%201%2032%200v6%27%20fill%3D%27none%27%20stroke%3D%27%23fff%27%20stroke-width%3D%279%27%20stroke-linecap%3D%27round%27%2F%3E%3C%2Fsvg%3E",
    tagline: "Jasa titip belanja marketplace pakai voucher",
    desc: "Jasa titip (jastip) belanja dalam negeri: kirim link barang dari marketplace, kami carikan voucher diskonnya (Shopee VIP+, Grab Unlimited, event khusus, atau pengguna baru) lalu pesanan diproses untukmu. Biaya admin menyesuaikan nominal akhir setelah dipotong voucher.",
    features: [
      "Voucher gratis ongkir: fee admin Rp1.000",
      "Voucher khusus: admin mulai Rp3.000 sesuai nominal belanja",
      "Kami carikan voucher diskon terbaik yang tersedia",
      "Pembayaran via 2 QRIS (QRIS asli Shopee + QRIS toko untuk biaya admin)",
    ],
    plans: [
      { group: "Voucher Gratis Ongkir", info: "Fee admin per transaksi.",
        items: [
          { d: "Fee Admin", p: 1000 },
        ] },
      { group: "Voucher Khusus", info: "Biaya admin berdasarkan nominal akhir setelah dipotong voucher.",
        items: [
          { d: "Belanja Rp1.000–300.000", p: 3000 },
          { d: "Belanja Rp300.000–1.000.000", p: 5000 },
          { d: "Belanja Rp1.000.000–3.000.000", p: 10000 },
          { d: "Belanja Rp3.000.000–5.000.000", p: 15000 },
          { d: "Belanja Rp5.000.000–7.000.000", p: 20000 },
          { d: "Belanja Rp7.000.000–10.000.000", p: 25000 },
          { d: "Di atas Rp10.000.000", p: null, f: "Metode pembayaran khusus, tanya admin" },
        ] },
    ],
    notes: [
      "Drop link barang dari marketplace mengikuti format jastip",
      "Kami carikan voucher diskon (Shopee VIP+, Grab Unlimited, event khusus, atau pengguna baru)",
      "Biaya admin disesuaikan berdasarkan nominal akhir setelah dipotong voucher",
      "Pembayaran melalui 2 QRIS (QRIS asli dari Shopee + QRIS toko sebagai biaya admin)",
      "Di atas Rp10.000.000 metode pembayaran khusus karena akan limit",
      "Setelah dibayar, pesanan tidak bisa dibatalkan",
      "Kesalahan toko di luar tanggung jawab kami. Apabila setelah dipesan barang tidak sampai, tidak sesuai, rusak, dll bisa diajukan pengembalian sesuai prosedur Shopee. Biaya pengembalian ditanggung customer",
      "Hubungi owner untuk penawaran lebih lanjut: 089524046454",
    ],
  },
];

/* Logo tambahan 30 produk KHUSUS AI (favicon resmi tiap domain, 23 Des 2026).
   Digabung ke APP_LOGOS dari logos.js; data.js dimuat setelah logos.js. */
if (typeof APP_LOGOS !== 'undefined') {
  Object.assign(APP_LOGOS, {
  apob: 'data:image/png;base64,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',
  artcraft: 'data:image/png;base64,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',
  captions: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAY1BMVEUAAAD////39/fs7Ozg4OBBQUGqqqpaWlpycnKDg4Py8vK+vr7j4+PIyMh7e3vn5+cgICBUVFTZ2dlfX19HR0clJSVoaGjS0tKNjY2Tk5O3t7c2NjaZmZkODg6goKAqKioXFxcrDg1DAAAD2ElEQVR4nO2bCZasIAxFHREcy6FArXLY/yq/bY2tCCgiv8/xbSBXhOQZomFqlnECnAAnwAlwApwAfw3ADzMSgTLGeVq4LxWphyFqa0KcxFIFYIUZiL3i1htMXd0UV5Fj7wvgOy122YEn6jwUiUEIABB4WxX8pcYD/g4Adr4p+kOXQBrAkgj/o1oWIJEEwLIAJpIDSKQBzGjbFhyF+FlB5Bhm5boz+FADa5GkJJiI/KCC4hQXDwFHMCWuScW+AzA3eFdF3Pe+GsAOs+AeY8/teoHHvxU5hmWdJQJpiAvg29Edplfhxf9W42IEQl5CZgAMFWBjEv6F4ZWBzdgPSwDJPZWO/dENRasA7PuWc8dRTK8LFAAiU35YaloRgGTPpZ9pXpumALXK8IPwdD9OAIDi+IaRMgHsXjmAAVgAkfr40yX4DZAdAIBZACa/2EiLMAEspYfwR9N0NMsDldLwRTaNN8+ESawsfEfJxrRa4N+VhM+pBWmhGpLqsm90vGQQl/1A1u51JNwyWDYETEdkOaDEUkuRojZiu1O+J0wIQJs8WV4FAtaYAWAlWY3y1L32zaanb/rBn3qwJQ7LndIB/CQocdFvikvRLY9BtuBO5wCWc9/Bi87VeyiiLMU0FQdxpyD4W14bsgACqDL4U25r0wEU5T+acjIHsNRVAJo6MgFQ7wWnwvYXQKjcBdBUvwGCbYlGWvET4PjlfykfAY4woktCPwAqsp6wItMIdMY3CtPQcgA+coydrdda6X0Bg/QdwTeA0urLV22o6scIimjeBd2QiLS+g3oAIBrjw7EYqe5LLSt9lmNdBJ71MiRES0Gqvi2Z2rYETW7225T6B5vSd6/gY8utA235V6viP/oweSxDEG+7HhFUzv40ezBo/Th9bckkQN5+ObopYCv+ef6W7WQA5elNrkERtxFzrILforGzqNzWogFk+sJXA1jRmgvTua4eApypkmUAq950ZTxXP2yA1QBOtfNBgEuTDDQAu1WSC6BgqzZRlw6vIs1qxe16hwNgqTbJzfQ9HH5l04QsgCN6BYgFoP3azj/gI6FlARxgkAuLCaD98npIg5qv703tAwzjKugd4RjlA7hj9yityEIc5p3RXmM8NC8qAjAuhOQgUy0zyPTR6lEuWALRCd+/Mcw27AeycpyvFppkEwTwBR58Lrdc3PnrAMh2j3ClZZ61AJJ9A+54NQ8glIu/w1ivpEOQHmw2LRmXflscIxQHGD4UqmJT9AvkzC6IAoxVQed4/xNC5w8OX3r94jEI5l5RjP93eOMvHvdA6S8eqnQCnAAnwAlwApwA2gH+AVVlRFddbFIxAAAAAElFTkSuQmCC',
  chatly: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFkUlEQVRogc2aQWgUZxTH/+9rYtjZWfdSgz2ZVHYN4sFDY0mDWOg5ekmg7cEIQlx2hUrioQVpFFooNAhCLEsgyApViB6UPRSkl4WmAb2k4NJ11tCCQiEHc3C+GUFnXg+ZibvJzO5+s9PY3yn7vnnf938z+8333tsQYmBjY+NAb2/vCSIaJqLDAAaYuR9A0rtEAlgnor8AVInoETNXNE171u3aFNWRmd+3bXsSwAQzfxxpcaIV13XvOI5TSqfTLyLNoepg2/YB13UvAjgfZcEQHCKaBzCnadpzFUelAKSU3wK4ouKjiANgNplMft+pQ0cBSCk/AnAdwLGIwlT5nZkLuq6vtruwbQC2bZ92XbcUjy4l3gghJhOJxK1WF4lWg5Zlzbwj8QDQ47ruz5ZlfdXqotAnYFnWDDPPxa9LHWa+oOv6taCxwADe4dcmFCL6UtO02zvs2w3ehn20K6rUeM3Mw7qu/9FoDNoD13dJkCq9Qoj57camJxDXe75cLsMwjCZbNpvF2NhYt1ODmb/Rdf0H/3OP/4d3wsZySBmGgatXrzbZpqen45gaRHRFSllKJpP/AA1fIS89UKZcLuPJkyfKfvV6Hffu3Yuy5B5m3tIqgM3EDBFym3K5jFwuh3PnzikFUa/XMTU1hUKhECkIIUSBmfcCXgBeVqmEL94XlMvlOgrCF+/vkUKhgPv37yutzcx9pmlOAm+/QhMqEzSK9zEMA7lcDvV6PdRvu3iffD6PcrmsIgFENAEAYmNj44BqPn/o0CEMDg7usBuGgampqVC/IPHA5htqaGhIRQKI6LhpmvvJNM3TRKR86tbrdZw9exZra2uqrk1ks1ksLCwgk8ko+xLR54KIhqMsnMlksLi4iIMHD0ZxB9CdeABwXXdYeDVsJPwgstls4PjIyAhGRkYCx7oVDwBEdJgsy1pj5g87cQg6YX22H1wAcPfuXQDA+Ph4kz0O8QDAzLUer3vQEUEnbBiXL1/euvvFYnHrrRWXeAAgon09eNv6iIUjR44gn8/j1KlTWzY/BzIMAydPnoxFvEeyZUUWJ67rAgCIIndyAunBZtNJj2vCx48fI5/P4+nTp5iZmQEA3LhxA5cuXQIAPHjwAEtLS0in012vxcySpJRrACJtYiICMwMI3sSlUgkvX77E+fPNaVYikUC1WkVfX18X8gEAf5JlWb8y82dRZwhKK3yOHj2KV69eoVarBY4vLy9jYGAg6tJg5l8EgGrUCVqJB4DV1dVQ8QAwOjqKlZWVqMsDQFUQUaT6t534ThkfH1dO5HyEEA8FM1dUHVuJz2azgdXX9PR06Imdy+UiBeE4TkVomvaMiLp6jj7+IRXGwsJCaBCqMHMllUqtCwBwXfeOivPY2BiKxWKTrZMTNpPJBAZRLBaVC34iWgK8gsZxnBI2O8Md0xiESnqwPYgo4gHYUsqbgNeVSKfTLyzLmmfmln3I7fgLDw0NKaUHfhC1Wi1Sq4WI5vv7+02goa0CYA6bhf17KpNF7fVkMpmoOZHtOM5Wz3YrAE3TnkspZwF8F0lRA0Fvohg372wqlVr3Pwf1RpcBfBLLajHDzBVd1z9ttO3IRpm5AODNbonqFCKyPG1N7AhA1/VVIYRyn2gXOJNKpXakPYH1QCKRuEVEF/57TR1T0DQt8KwKLWg0TbvGzP+HIArJZPKnsMG25ZFlWV8wcwlAb6yy2kBEFoAzYXfep21JqWnabWYeJqLfYlPXBmauOI5zrJ14QPGHbtM0vyaiKwD2RFbXGpuZZ3Vd/7FTB+UKW0r5ATNf9FrcXdeEHjYRzTuOM9d4SHVCN//ssdc0zUkimiCi4xHnqBDRkpTypp/bqBJLj8M0zf1CiBOu6w4T0WFmHiSiffB6TswsiWidmf8GUBVCPHQcp6J6t4P4F0vOcsMV2SNLAAAAAElFTkSuQmCC',
  cuty: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAIVBMVEVHcExK3oBK3oBK3oAAAQBL44MRMx1CyHM5q2IhZDoui1BSHpRzAAAAA3RSTlMASauayUryAAADyUlEQVR4nO2b29LjIAiA098g6vs/8EYTlZP9u7M79QauWg/wiYiaGY/jkdcrfFFer4PL6+eb5qv8MISvjr7La7N9QrDJ/iDYZv8h2Gj/Jvh6/FP52eyA6oLtAHvth+AADuAADuAADuAADuAADuAADuAADuAADuAADvCPALAugyZmKwiIvwMAIlr6qWDRyjE12wFTKfkWBNYKUo75NwDAcp5nxkX1I/E8L0iAMdoL+jxjzlcFFaoHsFV2dBvgMn+riG+dgK1FSFVKqQOOwvKQIuwPKAsAQhp63hHculJZ2OSSup6hOoMNcJlnPSsBhJxVwxCa6bIaNJf4zEKeJTYAYOY9K3otS8oVtzM/s/8AAFFuewCVQy/D0ApVQOKj+jOC5kliP5oxoP1Z28E9VBkOnwDEEZZ1IDjbdm0UQHm/Sqngz08xWd1ZFkGMuSSs+aZHVPX41J/7aCgAGppKa/f8EQCPuihX/T0+qAmitntqI0Ch9UECQNLuL8iGyuMQejPEmu5KSWm4MJJmXW2fstZlaDqmfWE8l5HKO0CmAKNDhCGBTLh0FF2vpLoDgPB/TjN/z8m2ZoBgzUEQUtCJKpEFddj2kW0yhmNJxJTZtOiiQD1vOLID0PiPmS84y9Q0Nv05J4X1l7HNc+ohfHe2XULsnl0D29OIt3pZNE2AkVolAEkAMYHIN5OOlo4e0xraJsTyKlz9IRwQdcqfniWFYwKmu+1YZbByFBrA2n0NABLZM6KGG+UYgIahcIAAMHd/A4CEjNFM7VrUw7KSA0g8E4CmVNJjlJa1hss7so4BaHbevf1jy4r2WEVAUKcgDfDo1NUcoO4wfMdMOgtqJcQBeoqfZRiX8HQZFeTnhUIcOla7skGyrDHFB+s99h8bQAgP2X7Y1QrmkjWG9wCM/S4nBCLUP0rMhKvzyIwAo27shsxGbNv7JXcPuVNZ6tZxPNeMGWKHbGUasQBEwk9WKae3HDA8sHJz6wRGpbDUAVSYEQcY5tcHki7t9iBPS6a2aAIQvfYda54JFwT3nMrjspHt7ibiKEHYzSzLDqVmHEShxrTCmvC6uUUuLtrsXpDUvaAvdQqXk/ldwk4Ec5ux7aurWcqRXLHnTF8pONaaWIKRq5oUKwp66raTrAFQs/192a+XfmKrfvNATG9v69mw1L9HrPoZ3wfuFDguNqTC/iZEJBW13d4fO1YT8N+/kpnTU8fyLYC/FwdwAAdwAAdwAAdwAAdwAAdwAAdwAAdwgP2P3bYDbH/wuP/J5/ZHr/uf/e5/+Lz/6ff+x+8bn///AUg8z/qXQTRLAAAAAElFTkSuQmCC',
  flora: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAIVBMVEUAAADu7u7T09MfHx+urq4PDw8/Pz+VlZVhYWGEhITBwcHUQIGqAAACcElEQVR4nO1a6XrEIAhMjPf7P3Bz7G43WY/RSPnaMr8RJ4AE0GkSCAQCgUAgEAgEggzmFJR2fimtMt5FlVw6hsAO7XNrrM6vGkhgNUSSQmn7wQTm2ZmrvAnlFYMJzOoSCkva83QELgyq+48ncGJQ35+AwKxecWDq+1MQmMNTthJ/ZARme4guiCwJAX2IAg4gInCYwEKiNAR2ExQTIDGB7SAYSJKIwOYDzANUBAJ2BukIaDQEqAioaYrcBKAsIAQ6CGB6NRoDqpkApncl4FDBRmB61+rUQ4KumQCmF86E2VI+CyjF756FoqXYzqSBZLjdsEgubg8BzLT7dyEFUbsHIBM8Iqser+2HEDLBszCvF+VdBqg796W2dmLaz+CBSrkfviXLTlAfjSSKom3jm1pTypvXNnIQg3j6rAKDO/sXGFz782x3fm//nOLUhMInuYZu/7+QMIJLftXyGYra3t5+w3n2okLWqIt7J6sGbb/B2KCjUio6X1FqvdaroNLB3je+4BubC3bD6roL3O6roS6w+hRb6TOwYQmnE0NyBtqO4d0sNPEnomwqvio2uR8i0a/gh35G3L/jSkHyVueUa6fugqRWbMIlWSjtkke1N8KL0r6EUO944LK8py+BmkO4MekxAdKaBcwAXSaAJtB4c9p+ENjbc/YBBTZ/dKhgbCaADakiSqC9P4bU/uk54S8hELkJsI/r2S8s2K9sDHZvS0aA/dqO++LykV8hE5AQeNSEkAkoCHBf33M/YOB+wsH9iIX7Gc9n25/tzykIpGcv6QkFAYH86MeTP2bbJpXFFmPxTqcN0UxAIBAIBAKBQCAQ/Bt8AYlOGl04shIrAAAAAElFTkSuQmCC',
  framer: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAIAAgAMBIgACEQEDEQH/xAAcAAADAAMBAQEAAAAAAAAAAAAAAQIGBwgEAwX/xABAEAACAQIDBQIGDwkAAAAAAAAAAQIDEQQFBgcSIUFREzEUUmFxlNEXIiMnMlNVYmOBhJGxs9IVJTNFc5Oho/D/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8A1aAgAYCABgIAGAg4AMBAA7gIAGAgAYXAQCuG8RcAL3g3iAAreGlfuYUtx1YqrJxg5LekleyvxduZuTLNkOU5hg6OMwGoqtfDVo71OpGhG0l94GnVBvkx9m+jN3LYvg/lqv8A2I+sr2GcJ8s1vR4+sDR3Zy6MNx9Gbx9hnCfLNb0ePrE9jGDf85rejx9YGjWmhXaN3z2KYOSf77rr7PH1mpNWZVDIdSZhlNOq6scJUUFUcd1yvFS7vrA/M3guQAF7wbxAAACuIChMOInwswFKSRl2znX+J0djuyr79fKa8/dqK4um/Hh5eq5+cw6XefKfeB2VluPwuZ4GjjcDXhXw1aO/TqQd1JHpOXtmu0DFaPx3YYjfr5PWnetQXF0348PL1XPznTGXY/CZngqONwFeFfDVoKdOpB3TX/cgPSAAAHLW1J22iZ6vp4/lwOpTlfaq/fHzz+tD8uAGOxlco+MWfRPgBQEjAm4XJuK4FqRLfEVyWwPfkmV4nPM2wuWYHs/CcTJwp9pK0bpN8X0smZ1HYtqi3tpZZ6TL9Bj+yt++NkS+mn+XM6f7RAc/y2Kana4Syx/aZfoMx2b6T1ro7HOjWqZfXyitK9bDrFSbhLx4e07+q5mz99C310QGI57tR0/kGZ1cuzanmFDE0u+Lw101ykmnZp9TwezVo/4zHeiv1n62vdHYHWWWdjXao42im8NikruD6PrF80czZ3lOPyPM62XZnQdHE0nxje6a5NPmn1A6C9mrR/xmO9FfrNHa4zbC57rHM80wG/4NiakZU9+O67KEVxX1GPn0ggPqi4s+aKuBdwuRcLgTcLgAAKTsMiXcBlOyl22jZG/pZv8A1zOl1VXU5g2a14YbXmS1ak4wj27jvN83GSX+WkdIqqvKB7u1Qdqjw9sn3Aqt3bj0A93aJmMa70lgdYZX2Nf3LHUU/BcV4jfJ9Yt96LlqzT0JOM89yuMlwcXjad0/vBat07yz/KfTqX6gObM4ynHZJmNXL8zoOjiKT4xfdJcpJ80+TPNE37rSno7V2XKjiNQ5NRxlJPwbFeHUm6b6P23GL6fWaDtuylG8XuyavF3TtzT6AUh3JQwC4XAAEFxXFvIBkyZV+B82AoycWpRbUk7pp2aZuTZzrz9qQpZTnFVRx8Vu0a0n/HXR/O/E00OMnGUZRk4uLupLvT6gdSur1k+A41U5pbz4voa20DrZ5tCGV5pVUcxgrUar4LELo/n/AImc0KkvCKafBb3cBzPH4MfMhih8BeYYAXG6IRYFpjuSnYN4CrhcW8FwIuFybhcBh5xXC4CYAADjJxkpJtNO6knZpm3tn2t8PmboYDPcRDD42k1u4mpJRhXiur5T/E1AHerPivKBMPgrhyKAAGMkdwKuFybh3gMdybhcBAAAAAAAAAAAAAAAAAAAAAAAAAAH/9k=',
  freedomgpt: 'data:image/png;base64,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',
  hailuo: 'data:image/png;base64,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',
  hyperwrite: 'data:image/png;base64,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',
  jenni: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAHlBMVEVHcExLbd82RdhglOcyPtY0QtdjmegzP9dkm+gyPdbSMmGtAAAACHRSTlMAMWGK6prNxCoWu1sAAALBSURBVHic7dvZjoMwDAXQCS3b///wUDNqgcbLdTYxip9mEfJR4iwQ+Pnp0aNHj9vEcx5Cy/xh3aKlYVj3aGYY13e0MczrMeahOuC5nuNZ27B+R1VDiACqGhhAPcPIAl6GsbxBBJCh8NCcFUDxdriOwuoGG6BgX1jzlzLwo7CSAQVkNwx6wpgh37LpA2Q0aPOQbGgM2GJMBhgmQinS2+DugPRCNM/EpQBp+dfk/Ikt8EwHpDVAc8DcGpA+DzkWww44RvpE2AF3B6QvBR3QAR3QHJC4HHfAfwCMSXcmPkCYTotYGP1bcx9g2WI6Xeo2uADTsscjg8EDCMsnktvBsyFZznFth+KAx/IVCQYH4Dv/t2EwG3BApAFSDDiAzf8qyYvBMEXBd0Z8A/gMMGBSAKgBBQQ9/244XSUYUIDWA5whcAb0AYU5f8wQmyZBgLEHjoZDPWQA2HsgYohODOBDKsMYiMXeFdEawABwD/zFwDYA+KDSCZjoYmalrgF4CA2AATw1uIXUANiWyAegBmBPliCAbxBQCnYyLg+gEuRvYaENgQsglmANAF3J75aLA6gHhMNNaD32jAK5BCsA6EI+PwZwzIRaD4DrMQ5QxgAKwKuQSkC6Y8QAeB/QVUJ+dEeC5ldLAAWg44BKQLwxQA8OwSpQSwA+uwWrgABifvjweIAAZM4LwMqAyGJ+x+Ex0As0COQHBa7Ta3MjGADO0+uHbTQQQH5E4D4+DxaDPg0kHR7rhsIA3WDoggxHp0JJGoowy/tkrMEAyJFfMLz+JU5EGd4h+Rgi5UB/L1sCpxiuBnUxyv+K6XlYaOMwZw+84zg0tR1RqXeNPwb6ld2RZHiPSjPI2/LCL77T0KSfMj0m9Rj2QyVmJFb8ICZah1W/RIkIKn8JE651UP9roNPT8tJfXTCEeTcU/+hDiLBFs+Q9evS4XfwCUOvRV2D+HYMAAAAASUVORK5CYII=',
  kling: 'data:image/png;base64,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',
  krea: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAM1BMVEX4+PgMDAxlZWXb29sbGxufn59HR0fMzMyRkZGCgoJzc3MqKiqurq7q6uq9vb1WVlY4ODh35vpXAAABd0lEQVRYhe1W2W7EIAzkvgIk//+1BTabxTRRB0Vq+5B5s5QZbPDYYezBg38MGbPtY6ujvfr2BHrjBYt+x07R+CcIvmNNLV7fccD4nnPCCJ/YIXzJO+QhToCA6wmBJIClIHqCYcz0sfh1gVKCuiVgme1D7icFwqDH45yASfQRa0YTAqq8WVoIfwH4VUAZ9zKP3GgCyB0yofzeb8kryocqYF7Wo6N2YqTXrsCgt5H6AupncU7HboAROxMoifHlBR8uwF3wkS5uuLgBmH8hgPNPS2hdjQqk73xT7t8u0EStCCfH19WAPuOgYFzJPbXVAHcy07uJiyvrqYepMsRuZrJRZ/tKufMkloLg/lOsdGQoQynUPlj3gTIMJGw5Ho1Ut/GgoKYE2naWdKogL9m3shjNjTiSeCGzTARmF8v91VZefrsrML2db/9gEDuX1iO3CBmyOzIMNYFz6VAwbQql4zcPXQy7nZWj8Qb/aLJmZ/qrGyM8jx48+At8AZvEChI0n6UkAAAAAElFTkSuQmCC',
  mage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAOVBMVEVHcEwAAAAAAAAAAAAAAAAAAAD///+ioqKTk5M0NDT4+Pjt7e3a2tpWVlZ3d3fCwsKBgYFJSUkfHx8SxewvAAAABXRSTlMAVace5JGpq3oAAAJDSURBVHic7dttj4MgDABgRacgqMD//7EnvmwCxblwo7lc+3G49bEgZCatqlPUdfv4erR1XcFRs+9n34JBhHLpQUJTl0zvom68/EVvfwt2EjQF1l4cbYN5/y6eNSg+/0fUyPkPAdIEuGDIBdhKgFiAtQSoBXAlQAeg7EGvaCvc/I8HAQhAAAIQgAAEIAAB/iBAGDOOxggBD9t93AibAbAijP3XDJ+VXEOpWY/h94zuT+P9lEC+B/RDGHz5VGg1dF6o/mQYeTjcDYq/MyQAXRgLYFLRp10n+V4b0UtgeDHy66m4DbDxZ3sGVwTL4fTPC7IB85xMIKeHSY8usc5fLiCcXU/Aock5x4XgLiAzemzAMCEDOpV6HEsBkpNQDCANMiBVgnIAhQ3o4DkoCIB3o88Aw3LKyqtNsXPncOJYmLMBcj187dgnCbN2j7vQ4NGgwGPxA4B67mY6IeiPFAISwA/ifYA87WUazv+6wAICCR7L9wH6fAF0/Hm77RQXCT4PbgP8zZwDAG+V25iYCfA3sglY6eLNT+QBgm+bGCD9RR7XKBPgryARVzh4zON1mgeQBCAAAQhAAAIQgAAEIAABCEAAAvx7wC/8Pfdf8lwDRh6G9t9/WB1dEdyfiS7gH7wlKxgEIAABCEAAAhCAAAQgAG6TjWuzQW9ywep028L1u6GWgKE1G26xtRyid9vhrYKj4xFrEl49n0iTcGr9RRF4rcdl255dRK3PrOhCaFnc+11yKbZNnH8RNKzIRDDWgPm3tVAg/Iw/Qq5TxmiVCuYAAAAASUVORK5CYII=',
  magicpatterns: 'data:image/jpeg;base64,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',
  magiclight: 'data:image/png;base64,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',
  mask: 'data:image/png;base64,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',
  merlin: 'data:image/png;base64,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',
  minimax: 'data:image/png;base64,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',
  mootion: 'data:image/png;base64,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',
  myclaw: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAJ1BMVEVHcEz7fGf6fGf7fGf7fGf7fGf7fGf6fGcmKCb+fmhoQTnRa1qiV0tFxJn4AAAAB3RSTlMAReS7IY9o2yuYOgAAAtpJREFUeJztmsuShCAMRVtAadT//95R8QmBBAR6FrmL2QxFDjchWm0+HxaLxWKxcqRUN/RSCiG0Xv5I2Q+dUo2Cr6GXuL7EilE9uhRg8BNCyHoMqpOx2JdkVyMbqo8e3TGiL41APfzdhp+GL4qgssJvCCUSofrc8Kve10KXUHqQxLs85Lt/6U0e3h7fKt+EV9m/q88KX8L+kyAjDSXj5xSCKpL+S6mFUKb88glKn38jSMhC+fNvBHQPqsRfCH7o/05Ay0Kx/uNL/jg+qSd2NeNrjRZivQKwQsugaAOGhJRB5QSsiiahdgJWRZNQ9QYcitwE1SK+1mELqlegVbAOG1SgVagOGxkQtKCZAaEHc5MrYAVfhHbxtYbiDy0BBgCgQRO8BLwclSxBY1AAvwxJJXjsHA1g9DyjO/llSGkCy9bjd9E8hRGMnpY1I7aV1woojwEzbeE3hBCB0XbNhGXBfSAQ7oCZv5dGkGCx6Pg3Jvce4Bkw0/euEQA4LRpRA7wc4JfQjA8A3+Tz+OEE3eRcRLwEHAMAl2/Hx+O7RYCXwKMCIAtSjr/q2QnwLuBmwAU4q48W3u0EhBpEAMbE+E4VogCG6gCtAFwAwut48Rp4vJ5TALBbYBJvQSoAoQ+Ymd6HHADKsxjvhMZMc4gOUJcI8CQAy92YoxtRPEgGID0Nj2KsArA/67/jHN2e9D6QB7CabBVfM1FKIA8AeRtLWpQJUE4MwAAMwAAMwAAMwAAMwAAMwAAMwAAM8K8AsJ/pxCb63pT19N8JhRy2SWXV9aSvy7Lflw/wCDgEEPut+DELiA/4PoZ5YxOxzx+rQ98LhPd5LY7gzxIHB7KdlfAycBJyCBoroC+yARfcb6fQPQiORgeMDQ2HgKb5VpGOE9kyNsntmwbAOgTIHKq7ZQz34+cBNOt2LMp4/nBzQcbDW4QLOWTWftGXe0+b+9v7wnLvacttX6AuZ7FYLBaL1Up/CV8P40C+oo0AAAAASUVORK5CYII=',
  pixmax: 'data:image/png;base64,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',
  reve: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAYFBMVEX///8AAADz8/MjIyOfn5+8vLx/f39oaGjPz8/a2tpYWFiMjIy0tLSSkpLi4uJFRUWsrKyZmZnJycnr6+s3NzelpaVgYGBycnJ4eHhLS0sREREcHBwwMDBTU1P5+fnCwsJjezX9AAADK0lEQVR4nO3a25KiMBAG4OkAAmKigAgqh/d/y1WHVCWRnICwq5v/JmUR8Rsdmg7w8+Pj4+Pj81npM5yrtuc4650CEMBNtf0GgFwDAtX2wAM8wAP+B8Bdtf2+GIAIKZ9jScjUnlB77FRv747t5NvUe2UTATTPcQdwMvAa5gSwe44NQKQHvKZmAIf1AAeA7Dnu5AAUDcV2gGKIxJ+CAJy3A5wByDvguB3gyACqKlQBoiosJ/ZYhhX3Y2qmyQBhVf0AgArQAaQTe04ALuzrC0AyMS0F6FSA54drAHspIGZfx1LA3gO+BdC2XDesA9zbdmXAOM0UME53ClAehhaAMZYAXQwBTHSFaDZAWYgMAPW55b4shJQdBd1Mf9j2XC8ECH8S0nwTMLZkwrRVAUZN6WaAMkm4s+DmgByAu16wOSAECN0AhizjKkueYxsAzrkvJsmywRIgiSlAEjWAa0rdAiaaUrEt1wBI3YQsIGxqYgGYaMtpDAH0ZEQB9GRkCFDEHBCzgNgDvg+gqYQ6gKYSeoAHWABImvbzAX2akoWAK98VWwIeXfHVHtCwgP1SALcuMLhKlmIcuQNEGE8tdafiBmARPUB5OnYOKE+HggUUh1O5KYBG0xV7wCcD6OX690rIFXkRMK6Oe6ESntRtzlR6hF7nAIR+F590LPnrAyJAnDaOdG/rRwRsHg9wDygJef37EPK7mqSjBCBM68e7ZQsy7zAUG5IFWacQzUgaRUQBeKzmExaQjOttCYBEkWkjQvMoxZUCYNkPVPalGI+leJ2O6FGKseEHpzgf3AGGXNsT0q7YDcDi3rEbgMXCRAQUxWADGIpiZcAYywsUHvANgOsbAFgAvVxPAfAGoD3hXIAkhndOaT4JMARB5g6QBcGgAdC4AVjknwEkxcCtRMYaKwOMFZsGDUWyEKA5DEWA5jCcAdAUIhGgKUQeYBGxKV0GmNGUim15s6ttAPWuYQEz2nIaTUsmAyxfmOgBk8+QbAYQV510DbsZQBYP+EJAHNyWAG5BrJpukWVP0awKMHq02xmg7y61alp96dibbOsDHE3/BECGrc6nltN9fHx8fP5m/gAVrz/MqYHobgAAAABJRU5ErkJggg==',
  runninghub: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAXVBMVEVHcEwAAAAAAAAAAAAAAADP/wnR/xfs/53u/6nT/yPx/7bq/5DX/zPn/4Pg/2Lk/3Td/1Ha/0H2/8TV/yuStgIwNRrS9zifujSuwlnU5Yqpwj2+xZplbUeLlWGgrG2S8gG8AAAABHRSTlMA8rFac7PmNwAABQBJREFUeJzNW+1ioyAQvFivMZqosfUa25j3f8wTEYWVBZEVuunPtkxmP9gd4M8fYG9JckoPslOSvMH1wOqHrS2hwDG8Hb86Nz2EEN9emI6FJNzyDEESd/3BAIKA9GsRBP/+AEGU9SUEwdIP2JwLEQJgQhCXgFRUpHjrp2lkAjgF0SKAWRLZA8wHUT3AfBCpCP0aAAkag8/P2b74Z23f7PP9/fWQ7fXq+2e7FcAJjcHPv4O9D3YZfi6Xj9Gu1+t9sPpe13XJrSorbjdmBbMzs+71JADAMVwYgsu4/PW+IFhAlDoIWZb92DHYALyPdpkouE4M3MX69bJ6dRsBFLeZgwFB3tkgWBmYAUwM6AkoAQMLgqYjBnCXfFByCublK8GAWJ4hyHMjCSQMVKsYKGQEjQnBDgAShLKWYhAywF3AzITAj4HaxEB2Fj7IG7wsbAPwjsTAlAUlzILzEgScAjwSNwGQ68B2BmQAuBO8YgAwsMSAlAY590FOCGALA4sP+PI4BaQMSJWwEOtzBE3z4wVgWwxMUQhckE9RQAUAz4JKxwCnYGAA8wFlFkAGzgoDiA/2BaFSiSu5H5AYkAhgFCClwMkFIwLWAkn2YB9hXVFoGRgR+DIwrf8P+31u/VSHClAHBtOXY2cXWACkaTcXQsCAPgqds8AKoNXXgabpPQC4MJC+9HWgeXkAcGEgbc8TAzMFoweQPHSuA3YA6ZqBBi/GBzDAwhDEgC8DDmkoAGjqgC8AZways1oKwwIAewGFCzxiwDsL9jGQqbshBYAPdwaWfiBwGip1oKFiIG4d8MmCOJUwy8jqgONecEAd8NwLmpGC8DGQ/YZKGGUv0MwFQWNg7ojoYsAtC3Q9YROwJ2x1s2Eeritub7rZEJ9OqXdDOBlJ/YAvgKknvK5GQ8nU2RB0xfpldiokilArCyR8PD4vCObRCFGJ9ikkM4RJoNBrRCoDXvrASiER+kQti/UVYEDtB/RJsFMhmTUSIZBAtVzTDyBi6Q4XXBcPoFrxItWKNMC00r0a0V2jEeEM5KgH3NPwvmZAUUplCuQ6gC1zoFIqKyTIRrAPwAatGNYBXCoOxQB+YnG0Ws4JQB2wRye0MLBKQ/P6nqdm2iyApRjNwH0AtjMwEZCZjy7JY0BlIM+MX38zAIczI4UB68EtjVo+L68ykFkObfcysL5F0GEMbDm/J+mKqxHBioFNFJB0xV8VYGCKQvOxtQsA21wgN4XKbkwEwDoZ9UtPVsg+yEw10AGAfTIqpUMj+fQc3wWdANhnwyfCQIadV7oB2DCadUtXrJZi230eKgDPm3pwOQOwpeL2GPgwz4YP/dGt5QYJ4XTcSnOJ2pIFApA+brAtn/oB835IKFDcIANiNiQAsEmgeGHH98ZUpJRoVnuB6MlMqUgJoFcr4TKdm1KR9NSsUy8wzBBILzKZADwLTR0wD0bEKlm3ngu4QoOnIi2AtoDjueUKC7lO+IASjXACmorESmkLr3Dk4vQcS0VqpfShqYSjD7wkGheptoASDcU9IhcA/boMcApQoRK72LxXLVfbYkkrxtRy7Gr33hOTXukJJa1Yn4qJGYDUDonB0AYg7cDis2lTMUGv97eIWQGgf6n7U/bQxv4fj7Tf8MQj+iOXmD44/Y6HTtGfesWjIPZzP+nhaewHj1EQgEensR+9BkegeXgc++FzQAim1+cBHGF9gJ8kp8NM8/z/P5SyoKob4yTyAAAAAElFTkSuQmCC',
  scispace: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAjCAMAAADL21gSAAAAwFBMVEX///9xv9j/gip2wdnCnHXJmWzMmGjTlWDakljkjkvnjEfri0P1hjb4hTLv+Pu53+yPsrOSsa+eq6Czo4jQlmO7n33bkVX/5NH/mVH/8ef/r3bwiT3/wZX/hjLWlFzuiT+Hyd3g8fea0uPT6/OMy9/l8/im1uf1+/2x2uaMwc6At8R7uszY6eyGtb2vy87p2cmhqp3S29inqJbkvJu0u7DBnXft7uq0oobloGrSt5v0xaH5pGf/+vb/4Mn/z63/vY7G5L0zAAABKElEQVQ4jdXQW1eCQBQFYGYACwFhuKioY4QBFVFE0Q3J//+vnMFsMXLUpx7az9/aZ68jSf8gcRhenyFphFiS0SljyaiNbB0lqx/CE65AMrpBQqK4bxLUS5LCY8SI02KI8GXCN26hJtkS76V399mhiXrfesjzXGAZ9PdHmxD7l2WO8gSglBDHKchuG/EVVV0D6tkpirIsbYRyV1HUgfcCIOmVEdd9d8uK1QwulpcTAL1x4vtVW8PM+AOq+twZVuMxMtaGXz0ymdKqU6NpQ10PRBLMMMZ6t0a/mht1l6wXFPMsOzXMmHQBINNjZl9jUGw0/XPsYLeGQsO50lrDakw6g14ufRvs4L5mGkCET9uwGW2N2Rwh7bQa80ubE4SnmZs1OOag7Tz522wButwc4hNzK+IAAAAASUVORK5CYII=',
  supercool: 'data:image/png;base64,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',
  uncensored: 'data:image/png;base64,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',
  viggle: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAALVBMVEVHcEz////5+fn///////////////////8AAACQkJDf399wcHA1NTWqqqrKysqdzOmqAAAAB3RSTlMAqv3eK3lLsCdxMAAAAmBJREFUeJztm9uWgyAMRVtErYL+/+fOOEuFIGC42Xk4+xnNIRewK+nrBQAAAADgIvt3Or38e3a4ebYfbs0P3ZhH18teMNbtUkO8M83/SWAui3khd/tphBWU7D+FUBT6h+yPb799+UwANnqvgOEx+wEXnBmwToks5tViia076zQqYPkkM50CVHSdOhR403BPARF/hxc9HwJuFs4QAAEQAAEQAAEQAAEQAAEQ0FrA/CUBH8V8tpmAj1Yb+m5ZOwFMIAACIAACIAACIAACIAAC/reAo2ExtbOvWQLm26/7bM7Ois++aVqtreyrw0LnFWDado18YDpL/rad1ThtkoireX2gdSqt7ndG6yyOsl4ecADt3VZOhMmy788AJwi/iVAxDNpqbY5dbILAViCqHQh65dp3OuiVEkHNfPvODMdaox4ne0/B/DOQLn6FRFgS7TuJUHozaHuw5db9B2Qcpqge7eof31z79EgqOZgz3O8LQ2490uq7n2FywlCcCDqp+q6U1iOpvsDcTJyyeiwIv8FKBJGWCGXhN5B6XPhhyK2+KwOpR679idgvML9hJwLvQ4m4X+S7/4CcCIz7kVZfuX0nDLf1qGq6f4fWY1yBXX0it/qukDDEEsEOf2RwMR3eh1K96rvCSYSq1XdBkjD4FJDqqxd+Q/xDqfTu4xBLhJbhN4Tvxyp3H0cBuR+NgubhN/gO5rQfHqWQ2dtVbb/7Hgm/gSSCmGd7+y3DbxGcAK9y93EIzIA3D79h8P2T4Bn371zn0BtX3xUnER50/8FgSeie3v4hQezmn9/+iZRfNA4AAFX4AZH2D16vwP5FAAAAAElFTkSuQmCC',
  wayin: 'data:image/png;base64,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',
  xbrush: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAGFBMVEVHcEzuAQHuAQHuAQHuAQHuAQHuAQHuAQHz8Zi6AAAAB3RSTlMA5jDLahOaoWG2eAAAAbhJREFUeJztmtmShCAMRVsW8/9/PG31aNnKkkCsWzVzz7MkR8GA4OtFCCGEEEIIIYSUCCml7BkwvwMGffoob5bklz8tW8CoVAjb1Rur00PI62/ARWWQo+ysPgLrETBqbimJ2Bp0ON2QiKZbz9eLttvqhO94ihbLuYGy2xr5L+HMApMG4RrNLjBlcM0/JKAbOUXSLdSYwKjBPf+owJhBIf+wwEhJWktxhgXsBsX8EwLGiSGX888IqIrYQawEmREwlOVQyz8noDao558UUBo08s8KqMryrfx6CigMmvnnBbpFsVT+fAXaBp38LgItg15+H4F6Wa6UP3eBmkE/v5dAcbWcG6+/u0BhaqpNPw8J3J6B6v49BS5luVV+HxL4MtDmdxUQOQyCuomvwD4OlP3vL7DXA9X4f0Tg8wgMD8BbQD4ChgZ/TQDeBehBCH8NwYUIXYrRkxF6OkYvSNBLMvSiFL0sR3+YoD/NwB+n6M9z9AYFeosGvUmF3qZDb1Sit2rRm9Xo7Xr0gQX6yAZ8aIU+tkMfXAKObuGH1/Dje/gPDA/+wiGm+dz9JxbLgAL/xkMIIYQQQggh5H/xAxqQZ5FLcyAkAAAAAElFTkSuQmCC',
  });
}
