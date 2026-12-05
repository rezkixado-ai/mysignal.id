// Konten contoh yang dipakai otomatis saat tabel belum ada / masih kosong.
// Begitu lo isi data asli (lewat CMS / SQL), bagian terkait otomatis pakai data asli.

export const DEFAULT_SETTINGS = {
  footer_tagline: 'Media teknologi seputar jaringan, fiber optik, dan FTTH.',
  social_instagram: '#', social_youtube: '#', social_linkedin: '#',
  about_hero_title: 'KENAPA THE XI:GNAL?',
  about_hero_desc: 'Berangkat dari antusiasme dan respect yang besar dari founder The Xi:gnal.',
  about_cta_title: 'UNTUK INDONESIA YANG LEBIH TERKONEKSI',
  about_cta_body: 'Kami percaya teknologi dapat membuka lebih banyak peluang, memperkuat komunitas dan menciptakan masa depan yang lebih baik.',
  bg_artikel: '', bg_news: '', bg_reels: '',
  font_heading: 'red-hat',
  font_body: 'inter',
  article_author_name: 'Admin Xi:gnal',
  article_author_role: 'Content Creator · Xignal',
  article_author_photo: ''
};

export const FALLBACK_SLIDES = [
  { id: 'f1', eyebrow: 'Fiber Optik', title: 'Jelajahi Dunia Jaringan', description: 'Artikel, news, dan cuplikan lapangan seputar teknologi jaringan dan FTTH.', cta_label: 'Mulai membaca', cta_url: '/artikel', media_type: 'image', media_url: '' },
  { id: 'f2', eyebrow: 'FTTH', title: 'Dari Sentral Sampai Rumah', description: 'Pahami perjalanan sinyal lewat serat optik.', cta_label: 'Baca artikel', cta_url: '/artikel?kategori=Fiber+Optik', media_type: 'image', media_url: '' },
  { id: 'f3', eyebrow: 'Cybersecurity', title: 'Jaga Jaringanmu', description: 'Kenali ancaman dan cara menghadapinya.', cta_label: 'Baca artikel', cta_url: '/artikel?kategori=Cybersecurity', media_type: 'image', media_url: '' }
];

export const FALLBACK_VIDEOS = [
  { id: 1, title: 'Instalasi jaringan FTTH di perumahan', platform: 'Reels', views_label: '', thumb_url: '', link_url: '#' },
  { id: 2, title: 'Persiapan kabel dropcore sebelum instalasi', platform: 'Reels', views_label: '', thumb_url: '', link_url: '#' },
  { id: 3, title: 'Penataan OLT di ruang server', platform: 'Reels', views_label: '', thumb_url: '', link_url: '#' },
  { id: 4, title: 'Proses fusion splicing kabel fiber optik', platform: 'Reels', views_label: '', thumb_url: '', link_url: '#' }
];

export const FALLBACK_ARTICLES = [
  { id: 1, article_type: 'explainer', slug: '', title: 'Apa Itu Kabel Fiber Optik? Pengertian, Jenis dan Kelebihannya', category: 'Fiber Optik', excerpt: 'Panduan lengkap mengenal kabel fiber optik dan manfaatnya untuk jaringan modern.', cover_media_url: '', published_at: '2026-10-12', read_minutes: 8 },
  { id: 2, article_type: 'news', slug: '', title: 'Mengenal Teknologi FTTH dan Manfaatnya untuk Layanan Internet', category: 'Networking', excerpt: 'FTTH menjadi solusi koneksi internet stabil dan cepat untuk rumah dan bisnis.', cover_media_url: '', published_at: '2026-10-08', read_minutes: 6 },
  { id: 3, article_type: 'explainer', slug: '', title: 'Cara Memilih OLT GPON yang Tepat untuk Kebutuhan Jaringan Anda', category: 'Panduan', excerpt: 'Tips memilih OLT sesuai skala jaringan, fitur dan kebutuhan operasional.', cover_media_url: '', published_at: '2026-10-05', read_minutes: 7 },
  { id: 4, article_type: 'explainer', slug: '', title: 'Langkah-langkah Fusion Splicing Kabel Fiber Optik dengan Benar', category: 'Teknis', excerpt: 'Panduan teknis splicing agar hasil sambungan stabil dan minim loss.', cover_media_url: '', published_at: '2026-10-01', read_minutes: 5 },
  { id: 5, article_type: 'news', slug: '', title: '5 Masalah Umum Jaringan Fiber Optik dan Cara Mengatasinya', category: 'Troubleshooting', excerpt: 'Kenali masalah umum dan solusi praktis untuk menjaga performa jaringan.', cover_media_url: '', published_at: '2026-09-28', read_minutes: 6 },
  { id: 7, article_type: 'insight', slug: '', title: 'Dasar Keamanan Jaringan yang Perlu Diketahui', category: 'Cybersecurity', excerpt: 'Langkah awal menjaga jaringan rumah dan kantor.', cover_media_url: '', published_at: '2026-09-24', read_minutes: 5 },
  { id: 6, article_type: 'news', slug: '', title: 'Peran Infrastruktur Digital dalam Mendukung Transformasi Indonesia', category: 'Internet', excerpt: 'Infrastruktur jaringan sebagai fondasi pertumbuhan ekonomi digital.', cover_media_url: '', published_at: '2026-09-20', read_minutes: 6 }
];

export const FALLBACK_EVENTS = [
  { id: 1, slug: 'fttx-class-bandung-2026', title: 'FTTx Class Bandung 2026', category: 'Teknologi', event_date: '2026-10-28', end_date: '2026-10-29', city: 'Bandung', venue: 'Hotel Asrilia, Bandung', summary: 'Pelatihan intensif FTTH dari instalasi, konfigurasi dan troubleshooting bersama praktisi berpengalaman.', description: '', cover_url: '', register_url: '#', is_featured: 1 },
  { id: 2, slug: 'workshop-instalasi-splicing', title: 'Workshop Instalasi dan Splicing Fiber Optik', category: 'Teknologi', event_date: '2026-10-12', end_date: '', city: 'Surabaya', venue: 'Surabaya, Jawa Timur', summary: 'Pelatihan praktik instalasi dan splicing fiber optik untuk teknisi lapangan.', description: '', cover_url: '', register_url: '#', is_featured: 0 },
  { id: 3, slug: 'community-gathering-isp', title: 'Community Gathering ISP & Operator', category: 'Networking', event_date: '2026-10-05', end_date: '', city: 'Jakarta', venue: 'Jakarta', summary: 'Temu komunitas dan diskusi perkembangan industri ISP di Indonesia.', description: '', cover_url: '', register_url: '#', is_featured: 0 },
  { id: 4, slug: 'seminar-cyber-security', title: 'Seminar Cyber Security untuk Infrastruktur Vital', category: 'Cybersecurity', event_date: '2026-09-28', end_date: '', city: 'Medan', venue: 'Medan', summary: 'Membahas strategi keamanan siber untuk infrastruktur kritis di era digital.', description: '', cover_url: '', register_url: '#', is_featured: 0 },
  { id: 5, slug: 'ai-network-automation-workshop', title: 'AI for Network Automation Workshop', category: 'AI', event_date: '2026-09-20', end_date: '', city: 'Bandung', venue: 'Bandung', summary: 'Eksplorasi pemanfaatan AI untuk manajemen jaringan yang lebih efisien.', description: '', cover_url: '', register_url: '#', is_featured: 0 },
  { id: 6, slug: 'tech-demo-day', title: 'Tech Demo Day', category: 'Teknologi', event_date: '2026-09-15', end_date: '', city: 'Surabaya', venue: 'Surabaya', summary: 'Demo perangkat terbaru dan solusi lengkap untuk kebutuhan jaringan Anda.', description: '', cover_url: '', register_url: '#', is_featured: 0 },
  { id: 7, slug: 'xignal-tech-talk', title: 'Xi:gnal Tech Talk: Konektivitas Masa Depan', category: 'Networking', event_date: '2026-09-08', end_date: '', city: 'Online', venue: 'Online', summary: 'Diskusi insight teknologi bersama expert dan praktisi industri.', description: '', cover_url: '', register_url: '#', is_featured: 0 }
];

export const FALLBACK_TIMELINE = [
  { id: 1, year_label: '2022', title: '', body: 'Rasa ingin tahu: mulai mempelajari industri teknologi dan dunia internet.', icon: 'bulb' },
  { id: 2, year_label: '2023 - 2024', title: '', body: 'Mendalami teknologi jaringan, infrastruktur, dan cara dunia saling terhubung.', icon: 'layers' },
  { id: 3, year_label: '2025', title: '', body: 'Eksplorasi yang makin spesifik pada sistem, keamanan, dan teknologi digital.', icon: 'gear' },
  { id: 4, year_label: '2026', title: '', body: 'Fokus berkembang ke cybersecurity dan Artificial Intelligence (AI).', icon: 'chart' }
];

export const FALLBACK_FOUNDERS = [
  { id: 1, name: 'Founder', role: 'Technology Explorer', tags: 'Network • Security • AI', bio: 'Antusiasme pada teknologi dan bagaimana dunia digital saling terhubung. Setiap hari belajar, membangun, dan berbagi insight.', photo_url: '' },
  { id: 2, name: 'Founder', role: 'Content & Community', tags: 'Tech Education • Event • Collaboration', bio: 'Membangun komunitas dan konten edukatif supaya teknologi bisa dipahami lebih banyak orang.', photo_url: '' },
  { id: 3, name: 'Founder', role: 'Infrastructure', tags: 'Fiber Optic • FTTH • ISP', bio: 'Berpengalaman di infrastruktur jaringan fiber optik dan layanan ISP.', photo_url: '' }
];
