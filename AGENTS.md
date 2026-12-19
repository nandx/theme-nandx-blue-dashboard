# AGENTS.md — NandX Blue Dashboard

Panduan singkat untuk agen AI dan kontributor yang mengerjakan repository **NandX Blue Dashboard**.

## Ringkasan Proyek
- **Tipe**: Template HTML admin dashboard statis (tanpa build step).
- **Gaya Visual**: Clean, simple, modern, **sidebar biru dengan teks putih** dan area konten putih/abu muda.
- **Stack**: HTML5 semantik, CSS3 (CSS Custom Properties), Vanilla JavaScript (ES6+).
- **Library Eksternal (Opsional via CDN)**: Google Fonts (`Inter`) dan `Chart.js` (`4.4.7`) untuk grafik. Ikon menggunakan inline SVG ringan. Hindari framework CSS/JS berat kecuali diminta eksplisit.

## Struktur Direktori
```text
theme-nandx-blue-dashboard/
├── index.html            # Dashboard Overview (KPI, grafik & transaksi)
├── analytics.html        # Laporan & statistik detail
├── users.html            # Manajemen pengguna & tabel data
├── products.html         # Katalog produk, stok & harga
├── orders.html           # Daftar transaksi / pesanan
├── invoice.html          # Detail pesanan / invoice siap cetak (@media print)
├── calendar.html         # Kalender & jadwal bulanan penuh
├── pricing.html          # Paket & harga (toggle bulanan/tahunan)
├── messages.html         # Inbox & pesan (2 kolom interaktif)
├── kanban.html           # Papan tugas Kanban
├── files.html            # File manager & modal unggah
├── roles.html            # Manajemen role & matriks izin
├── logs.html             # Audit & activity log
├── components.html       # Katalog komponen UI lengkap
├── blank.html            # Halaman starter kosong siap duplikasi
├── settings.html         # Pengaturan profil, keamanan & notifikasi
├── profile.html          # Profil pengguna & ringkasan aktivitas
├── notifications.html    # Daftar & filter notifikasi
├── help.html             # Pusat bantuan & FAQ
├── login.html            # Halaman login
├── register.html         # Halaman registrasi
├── forgot-password.html  # Halaman lupa kata sandi
├── reset-password.html   # Halaman reset kata sandi
├── 404.html              # Halaman error 404
├── 500.html              # Halaman error 500
├── maintenance.html      # Halaman mode pemeliharaan
├── assets/
│   ├── css/
│   │   ├── tokens.css    # Design tokens (warna, sidebar biru, tipografi, spacing, radius, shadow)
│   │   └── style.css     # Layout, komponen, media queries & @media print
│   ├── js/
│   │   ├── main.js       # Interaksi UI (sidebar, submenu 3 level, custom select, kalender, modal, drawer, dll.)
│   │   └── charts.js     # Inisialisasi & data dummy grafik Chart.js
│   └── img/              # Aset gambar/avatar lokal bila diperlukan
├── .gitignore
├── LICENSE               # MIT License
├── AGENTS.md
└── README.md
```

## Sistem Desain (Biru & Putih)
Gunakan CSS variables dari `assets/css/tokens.css`. Jangan menulis kode warna hex secara acak di luar file token.

- **Primary Blue**: `#2563EB` (`--color-primary`)
- **Primary Hover**: `#1D4ED8` (`--color-primary-hover`)
- **Primary Soft / Tint**: `#EFF6FF` (`--color-primary-soft`)
- **Accent Sky**: `#3B82F6` (`--color-accent`)
- **Sidebar Blue**: `#2563EB` (`--color-sidebar-bg`), teks `#FFFFFF` (`--color-sidebar-text`), state aktif putih dengan teks biru (`--color-sidebar-active-bg` / `--color-sidebar-active-text`), parent aktif putih transparan (`--color-sidebar-parent-active`), scrollbar tipis `3px`.
- **Background Page**: `#F8FAFC` (`--color-bg`)
- **Surface / Card**: `#FFFFFF` (`--color-surface`)
- **Border Subtle**: `#E2E8F0` (`--color-border`)
- **Text Primary**: `#0F172A` (`--color-text`)
- **Text Secondary**: `#64748B` (`--color-text-muted`)
- **Status**:
  - Success: `#16A34A` / soft `#F0FDF4`
  - Warning: `#D97706` / soft `#FFFBEB`
  - Danger: `#DC2626` / soft `#FEF2F2`
  - Info: `#0284C7` / soft `#F0F9FF`

### Tipografi & Spacing
- Font utama: `'Inter', system-ui, -apple-system, sans-serif`.
- Skala sudut (`border-radius`): `8px` (input/tombol), `12px` (card/panel), `9999px` (badge/pill).
- Shadow sangat halus — utamakan border `1px solid var(--color-border)` untuk kesan clean.
- Hindari gradien mencolok, warna neon, atau terlalu banyak dekorasi.

## Konvensi Kode
1. **HTML**:
   - Gunakan elemen semantik (`<aside>`, `<header>`, `<main>`, `<nav>`, `<section>`, `<table>`).
   - Pastikan navigasi sidebar (termasuk submenu 3 level **Laporan → Penjualan → Harian / Bulanan / Tahunan**) dan topbar konsisten di seluruh 19 halaman dashboard.
   - Beri class `.active` dan `aria-current="page"` pada menu sidebar sesuai halaman yang sedang dibuka.
   - Tambahkan atribut aksesibilitas dasar (`aria-label`, `aria-expanded`, `alt`, `for` pada `<label>`).
2. **CSS**:
   - Gunakan penamaan class yang jelas dan konsisten (mis. `.sidebar`, `.topbar`, `.card`, `.stat-card`, `.btn`, `.badge`, `.table-wrapper`, `.custom-select`, `.date-picker`).
   - Pastikan rapi di **375px (mobile)**, **768px (tablet)**, dan **1280px+ (desktop)**.
   - Tabel wajib dibungkus `.table-wrapper` dengan `overflow-x: auto` agar tidak merusak layout di mobile.
   - Bungkus `canvas` grafik di dalam container dengan `min-width: 0; overflow: hidden;` agar aman saat resize dinamis.
3. **JavaScript**:
   - Vanilla JS tanpa ketergantungan jQuery.
   - Cek keberadaan elemen DOM sebelum menambahkan event listener agar aman dipakai lintas halaman.
   - Gunakan data dummy yang realistis dan konsisten (Bahasa Indonesia).
   - Jangan gunakan `alert()`/`confirm()` bawaan browser untuk interaksi UI — gunakan komponen modal atau toast.

## Aturan Perubahan
- Jaga perubahan tetap minimal, rapi, dan langsung dapat dibuka di browser (`index.html`) tanpa proses build.
- Setiap menambah halaman baru, daftarkan tautannya di sidebar (seluruh halaman dashboard) dan perbarui `AGENTS.md` serta `README.md`.
- Pastikan tidak ada error console, link rusak, atau overflow horizontal pada layar mobile.
- Jika menambah library CDN baru, catat di `README.md`.

## Checklist Verifikasi
- [x] Semua 26 halaman dapat dibuka langsung via browser atau server statis sederhana.
- [x] Kontras teks biru/putih dan abu di atas putih mudah dibaca (minimal WCAG AA untuk teks utama).
- [x] Sidebar biru (scrollbar tipis `3px`) dan submenu 3 level berfungsi baik di desktop maupun mobile.
- [x] Dropdown, custom select, search select, multi select, kalender, tab, modal, drawer, dan form berfungsi tanpa error di console.
- [x] Tidak ada horizontal scroll tak disengaja di viewport 375px, 768px, dan 1280px.
