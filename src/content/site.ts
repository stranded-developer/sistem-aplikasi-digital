/** Leadership (Direktur & Komisaris) section. Hidden for now: set to true to show it again. */
export const SHOW_TEAM = false;

export const SITE_URL = "https://sistem.techstacks.my.id";

export const CONTACT = {
  phone: "+62 858-3333-9997",
  phoneHref: "tel:+6285833339997",
  whatsapp: "https://wa.me/6285833339997",
  email: "admin@techstacks.my.id",
};

export type Media =
  | { kind: "video"; src: string; poster: string; frame: "phone" | "browser"; w: number; h: number }
  | { kind: "mock"; frame: "screen" };

export type Project = {
  slug: string;
  index: string;
  name: string;
  alias?: string;
  category: string;
  market: "ID" | "AU";
  location: string;
  year: string;
  summary: string;
  features: string[];
  stack: string[];
  url?: string;
  url2?: string;
  media: Media;
  theme: { bg: string; fg: string; accent: string; muted: string };
};

export const PROJECTS: Project[] = [
  {
    slug: "racegrounds",
    index: "01",
    name: "Racegrounds",
    category: "Booking · POS · Membership",
    market: "AU",
    location: "Sydney, Australia",
    year: "2026",
    summary:
      "Platform reservasi dan kasir untuk venue sim racing, VR, dan biliar. Pelanggan memesan dan membayar online, staf melayani walk-in dari POS, pemilik memantau semuanya dari backoffice.",
    features: [
      "Booking online + checkout Stripe",
      "Membership berlangganan (Silver · Gold · Diamond)",
      "Mesin harga terpusat: happy hour, promo, referral",
      "POS lantai: shift, PIN staf, override manajer",
      "Turnamen & leaderboard",
      "Email + kalender otomatis, cron harian",
    ],
    stack: ["Next.js 16", "Hono API", "Turborepo", "Supabase", "Stripe", "Resend", "Playwright"],
    media: {
      kind: "video",
      src: "/media/racegrounds.mp4",
      poster: "/media/racegrounds-poster.jpg",
      frame: "phone",
      w: 384,
      h: 800,
    },
    theme: { bg: "#100c19", fg: "#f2eefa", accent: "#d7ff3b", muted: "#8f86a6" },
  },
  {
    slug: "pantrio",
    index: "02",
    name: "Pantrio",
    category: "SaaS POS Multi-tenant",
    market: "ID",
    location: "Indonesia",
    year: "2026",
    summary:
      "POS untuk restoran dan kafe Indonesia: kasir, dapur, meja, modal per porsi, absensi berbasis wajah + GPS, hingga penggajian. Satu platform, ratusan outlet, masing-masing dengan brand dan domainnya sendiri.",
    features: [
      "Arsitektur multi-tenant + white-label domain",
      "Kitchen display realtime & split bill",
      "QRIS, kartu, GoBiz, PB1 & servis otomatis",
      "HPP per resep, laba bersih, titik impas",
      "Absensi face-match + geofence, payroll",
      "PWA, print bridge, OCR nota",
    ],
    stack: ["Next.js 16", "React 19", "Supabase RLS", "Turborepo", "face-api", "Vercel Domains API"],
    url: "https://pantrio.techstacks.my.id",
    media: {
      kind: "video",
      src: "/media/pantrio.mp4",
      poster: "/media/pantrio-poster.jpg",
      frame: "phone",
      w: 480,
      h: 1038,
    },
    theme: { bg: "#1d1f22", fg: "#f4eee0", accent: "#f0c46c", muted: "#8a8478" },
  },
  {
    slug: "eatzy",
    index: "03",
    name: "Eatzy",
    category: "Aplikasi Mobile E-Voucher",
    market: "ID",
    location: "Jakarta, Indonesia",
    year: "2026",
    summary:
      "Ekosistem promo restoran: pelanggan menemukan diskon di sekitar, klaim voucher, tebus di kasir dan memberi rating terverifikasi. Hadir sebagai aplikasi pelanggan, merchant, dan admin di Android dan iOS.",
    features: [
      "3 aplikasi: Customer, Merchant, Admin",
      "Voucher QR + verifikasi struk",
      "Promo live terjadwal via Cloud Functions",
      "Peta restoran & penemuan berbasis lokasi",
      "Rating terverifikasi transaksi",
      "Dashboard analitik untuk merchant",
      "Video iklan diprogram dengan Remotion",
    ],
    stack: ["Kotlin", "SwiftUI", "Firebase", "Cloud Functions", "Cloud Scheduler", "Remotion"],
    media: {
      kind: "video",
      src: "/media/eatzy.mp4",
      poster: "/media/eatzy-poster.jpg",
      frame: "phone",
      w: 480,
      h: 1052,
    },
    theme: { bg: "#e8361f", fg: "#fff4ec", accent: "#ffd23f", muted: "#ffc2b0" },
  },
  {
    slug: "gamelab",
    index: "04",
    name: "GameLab",
    category: "Platform Game Multiplayer",
    market: "ID",
    location: "Indonesia",
    year: "2026",
    summary:
      "18+ game multiplayer di browser dengan lobby publik dan privat. Main bareng tanpa instal: Tetris battle, 2048 Survival, duel kartu poker roguelike Hand Royale, catur, ritme, hingga trivia.",
    features: [
      "Room realtime hingga 4 pemain",
      "18+ game dalam satu platform",
      "Lobby publik & privat, tanpa registrasi",
      "Aset audio & visual yang bisa diganti per game",
      "Fungsi database aman untuk logika game",
    ],
    stack: ["Next.js 16", "Supabase Realtime", "Postgres Functions", "Tailwind 4", "Vitest"],
    url: "https://gamelab.techstacks.my.id",
    media: {
      kind: "video",
      src: "/media/gamelab.mp4",
      poster: "/media/gamelab-poster.jpg",
      frame: "browser",
      w: 1280,
      h: 800,
    },
    theme: { bg: "#0d0f1a", fg: "#e8e9f0", accent: "#7b5cff", muted: "#7d8199" },
  },
  {
    slug: "inti",
    index: "05",
    name: "Inti Atap & Prabu Inti",
    category: "Company Profile · Katalog · CMS",
    market: "ID",
    location: "Tangerang, Indonesia",
    year: "2025",
    summary:
      "Dua situs korporat untuk grup pemasok atap, fiberglass, dan material bangunan. Katalog produk lengkap, portofolio proyek, dan area dokumen teknis yang dibuka lewat OTP WhatsApp.",
    features: [
      "Katalog produk multi-kategori",
      "Panel admin: produk, FAQ, dokumen, video",
      "Dokumen terkunci OTP WhatsApp (Fonnte)",
      "Satu codebase, dua brand",
    ],
    stack: ["Node.js", "Express", "Firebase", "Fonnte WhatsApp", "Vercel"],
    url: "https://intiatap.com",
    url2: "https://prabuinti.co.id",
    media: {
      kind: "video",
      src: "/media/inti.mp4",
      poster: "/media/inti-poster.jpg",
      frame: "browser",
      w: 1280,
      h: 800,
    },
    theme: { bg: "#16191d", fg: "#f3efe8", accent: "#e8743b", muted: "#8a96a3" },
  },
  {
    slug: "kairos",
    index: "06",
    name: "Kairos Baut",
    category: "Industri · B2B Katalog",
    market: "ID",
    location: "Indonesia",
    year: "2025",
    summary:
      "Situs dan CMS untuk distributor baut dan mur industri. Katalog produk, halaman industri, berita, dan panel admin yang bahkan bisa mengganti pasangan font situs.",
    features: [
      "Katalog produk & halaman industri",
      "CMS: produk, artikel, beranda",
      "Crop & optimasi gambar otomatis",
      "Pengaturan tipografi dari admin",
    ],
    stack: ["Next.js 15", "Supabase", "Sharp", "Vercel"],
    url: "https://kairosbaut.com",
    media: {
      kind: "video",
      src: "/media/kairos.mp4",
      poster: "/media/kairos-poster.jpg",
      frame: "browser",
      w: 1280,
      h: 800,
    },
    theme: { bg: "#e9f4ec", fg: "#0e1a12", accent: "#1e9e4a", muted: "#4f6b57" },
  },
  {
    slug: "breakshot",
    index: "07",
    name: "Breakshot",
    alias: "POS Biliar · eks Rack & Roll",
    category: "POS Desktop · Offline-first",
    market: "AU",
    location: "Sydney, Australia",
    year: "2025",
    summary:
      "Sistem kasir untuk hall biliar dan snooker. Timer meja dihitung per detik, happy hour terpisah otomatis, kredit member atomik, dan antrean tulis offline yang tetap aman saat internet putus.",
    features: [
      "Timer meja per detik + pembulatan 5 menit",
      "Split happy hour otomatis",
      "Tier member & kredit atomik",
      "Voucher & sesi all-you-can-play",
      "Antrean offline dengan retry",
    ],
    stack: ["Python 3.13", "Tkinter", "MySQL", "TiDB Cloud", "PowerShell"],
    media: { kind: "mock", frame: "screen" },
    theme: { bg: "#0b3b2e", fg: "#eef6ef", accent: "#ffcf4a", muted: "#8fb3a3" },
  },
];

export const MORE_PROJECTS = [
  {
    name: "Pointhub",
    tag: "Loyalty multi-tenant untuk grup restoran",
    detail: "Monorepo · Drizzle · Postgres 17 · QR HMAC · MapLibre",
    color: "#ff4f1a",
  },
  {
    name: "FOKAS",
    tag: "POS kafe + billing meja mahjong",
    detail: "Supabase Realtime · print bridge Raspberry Pi · ESC/POS",
    color: "#d7ff3b",
  },
  {
    name: "Apsindo Ganancia",
    tag: "Profil & katalog distributor industri",
    detail: "Next.js 15 · Supabase · ID/EN",
    color: "#7b5cff",
  },
  {
    name: "Imi Studios",
    tag: "House of brands & toko merchandise",
    detail: "Checkout WhatsApp · OTP Fonnte · tema per brand",
    color: "#ff8fb8",
  },
  {
    name: "PokeJoe",
    tag: "Toko TCG dengan poin & vault kartu",
    detail: "Next.js · Firestore · loyalty ledger",
    color: "#ffd23f",
  },
];

export const SERVICES = [
  {
    n: "01",
    title: "ERP & Sistem Operasional",
    body: "Inventori, pembelian, HPP, keuangan, dan laporan dalam satu alur yang sesuai cara bisnis Anda bekerja.",
    tags: ["Inventori", "Akuntansi", "Multi-cabang", "Audit trail"],
  },
  {
    n: "02",
    title: "POS & EMS",
    body: "Kasir web dan desktop, kitchen display, printer termal, absensi wajah + GPS, shift, dan penggajian.",
    tags: ["POS", "Employee Management", "Payroll", "Offline-first"],
  },
  {
    n: "03",
    title: "SaaS Multi-tenant",
    body: "Satu platform untuk ratusan klien: isolasi data per tenant, white-label domain, billing berlangganan, dan RBAC berlapis.",
    tags: ["Row-Level Security", "Custom domain", "RBAC", "Subscription"],
  },
  {
    n: "04",
    title: "Payment Gateway",
    body: "Integrasi pembayaran lokal dan global: QRIS dinamis, virtual account, e-wallet, kartu, langganan, webhook idempoten, dan rekonsiliasi.",
    tags: ["Midtrans", "Xendit", "Stripe", "QRIS"],
  },
  {
    n: "05",
    title: "Integrasi AI",
    body: "Agen AI, RAG di atas data internal, OCR dokumen, face matching, dan otomasi alur kerja yang benar-benar dipakai tim Anda.",
    tags: ["AI Agents", "RAG", "MCP", "OCR & Vision"],
  },
  {
    n: "06",
    title: "Aplikasi Mobile",
    body: "Aplikasi native Android dan iOS, atau PWA yang bisa dipasang, terhubung dengan backend dan notifikasi realtime.",
    tags: ["Kotlin", "SwiftUI", "PWA", "Push"],
  },
  {
    n: "07",
    title: "Cloud, DevOps & Kubernetes",
    body: "Dari repo sampai produksi: CI/CD, container, Kubernetes, observability, backup, dan infrastruktur sebagai kode.",
    tags: ["Kubernetes", "Docker", "Terraform", "GitOps"],
  },
];

export const PAYMENTS = [
  { name: "Midtrans", note: "Snap · Core API · QRIS" },
  { name: "Xendit", note: "VA · e-wallet · disbursement" },
  { name: "Stripe", note: "Checkout · Billing · Webhook" },
  { name: "QRIS", note: "Statis & dinamis" },
  { name: "Virtual Account", note: "BCA · Mandiri · BNI · BRI" },
  { name: "E-wallet", note: "GoPay · OVO · DANA · ShopeePay" },
  { name: "GoBiz", note: "Order & settlement" },
  { name: "Paylater", note: "Kredivo · Akulaku" },
  { name: "Kartu", note: "Visa · Mastercard · JCB" },
];

export const OTHER_INTEGRATIONS = [
  "WhatsApp API (Fonnte)",
  "Resend Email",
  "Google Maps & OpenStreetMap",
  "Printer Termal ESC/POS",
  "Barcode & QR Scanner",
  "Face Recognition",
  "OCR Nota",
  "Kalender .ics",
  "Webhook & Cron",
];

export const STACK_ROWS: { label: string; items: string[] }[] = [
  {
    label: "Frontend",
    items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Server Components", "GSAP", "WebGL", "PWA"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Hono", "Bun", "Go", "Python", "tRPC", "GraphQL", "WebSockets", "Event Queues"],
  },
  {
    label: "Data",
    items: ["PostgreSQL 17", "Supabase", "Drizzle ORM", "Redis", "MySQL / TiDB", "Firebase", "pgvector", "ClickHouse"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Kubernetes", "Docker", "Helm", "Terraform", "ArgoCD", "GitHub Actions", "Vercel", "AWS", "GCP", "Cloudflare"],
  },
  {
    label: "AI",
    items: ["Claude API", "AI Agents", "Model Context Protocol", "RAG", "Embeddings", "Vision & OCR", "Speech", "Evals"],
  },
  {
    label: "Mobile & Kualitas",
    items: ["Kotlin", "Jetpack Compose", "SwiftUI", "Playwright", "Vitest", "OpenTelemetry", "Sentry", "Grafana"],
  },
];

// What we build — rotates in the hero. Medium-scale systems that are hard to get right in 2026.
export const BUILDS = [
  "ERP terintegrasi Coretax",
  "LMS & e-learning",
  "aplikasi POS",
  "platform booking",
  "chatbot AI WhatsApp",
  "aplikasi absensi",
  "HRIS & payroll",
  "SIMRS & SATUSEHAT",
  "AI agent operasional",
  "WMS & inventori",
  "CRM omnichannel",
  "SaaS multi-tenant",
];
