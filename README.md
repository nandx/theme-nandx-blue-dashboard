# NandX Blue Dashboard

Template HTML admin dashboard lengkap dengan tampilan **clean, simple, dan modern** menggunakan perpaduan warna **biru dan putih** (sidebar biru teks putih dengan scrollbar tipis `3px`). Dirancang ringan menggunakan HTML5, CSS3, dan Vanilla JavaScript sehingga dapat langsung digunakan tanpa proses build.

> **Status Proyek:** Template lengkap — **26 halaman HTML** beserta aset CSS & Vanilla JS (sidebar biru tipis 3-level menu, katalog komponen UI lengkap, kolaborasi, keamanan, kalender penuh, produk, pricing, invoice siap cetak, dan halaman error) siap digunakan.

## Fitur Utama
- **Desain Biru & Putih**: berbasis CSS Custom Properties (`assets/css/tokens.css`), mudah dikustomisasi dari satu file.
- **Sidebar Biru Responsif**: scrollbar tipis `3px` menyatu, drawer mobile, dan contoh **menu 3 level** (`Menu → Submenu → Submenu ke-2`) lengkap dengan highlight aktif pada seluruh rantai induk.
- **26 Halaman Siap Pakai**: dashboard, analitik, CRUD, kolaborasi, keamanan, autentikasi, error, dan blank starter.
- **Katalog Komponen UI Lengkap** (`components.html`):
  - Button, Badge, Alert, Progress Bar, Tabs, Breadcrumb, Stepper, Accordion, Tooltip
  - Modal Dialog, Drawer / Off-canvas Panel, Toast Notification
  - Custom Select Dropdown, Search Dropdown, Multiple Selector (chips), Calendar / Date Picker, Date Range Picker
  - Radio Button, Checkbox, Toggle Switch, Input Addon & Validasi, Show/Hide Password, File Upload / Dropzone
  - Avatar & Avatar Group, Copy-to-Clipboard, Timeline, Range Slider, Tag / Chip Input, Pagination, Star Rating, Skeleton Loader, Spinner, Empty State
- **Tanpa Build Tool**: cukup buka file `.html` di browser atau gunakan server statis sederhana.

## Palet Warna Utama
| Token | Hex / Nilai | Kegunaan |
|---|---|---|
| `--color-primary` | `#2563EB` | Tombol utama, tautan aktif, aksen grafik |
| `--color-primary-hover` | `#1D4ED8` | State hover elemen primary |
| `--color-primary-soft` | `#EFF6FF` | Highlight ringan |
| `--color-accent` | `#3B82F6` | Elemen pendukung & indikator |
| `--color-sidebar-bg` | `#2563EB` | Latar belakang sidebar |
| `--color-sidebar-text` | `#FFFFFF` | Teks & ikon sidebar |
| `--color-bg` | `#F8FAFC` | Latar belakang utama halaman |
| `--color-surface` | `#FFFFFF` | Card, topbar, modal, drawer |
| `--color-border` | `#E2E8F0` | Garis pemisah & border card |
| `--color-text` | `#0F172A` | Judul & teks utama |
| `--color-text-muted` | `#64748B` | Label, deskripsi, teks sekunder |

## Struktur Folder
```text
theme-nandx-blue-dashboard/
├── index.html            # Dashboard Overview (KPI, grafik & transaksi)
├── analytics.html        # Halaman analitik & grafik
├── users.html            # Manajemen pengguna & tabel
├── products.html         # Katalog produk, stok & harga
├── orders.html           # Daftar transaksi / pesanan
├── invoice.html          # Detail pesanan / invoice siap cetak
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
│   │   ├── tokens.css    # Variabel warna, sidebar biru, font, spacing, radius
│   │   └── style.css     # Styling layout, komponen & @media print
│   ├── js/
│   │   ├── main.js       # Interaksi UI (sidebar, submenu 3 level, custom select, kalender, modal, drawer, dll.)
│   │   └── charts.js     # Konfigurasi grafik Chart.js
│   └── img/              # Gambar & avatar
├── .gitignore            # Aturan pengabaian file Git
├── LICENSE               # MIT License
├── AGENTS.md             # Panduan konvensi untuk AI agent & kontributor
└── README.md             # Dokumentasi proyek
```

## Cara Menjalankan
Karena berbasis HTML statis, tidak ada instalasi `npm` yang diperlukan:

1. **Langsung di Browser**: klik dua kali `index.html`.
2. **Dengan Server Lokal (disarankan)**: gunakan ekstensi *Live Server* di VS Code, atau jalankan:
   ```bash
   python -m http.server 8000
   ```
   Lalu buka `http://localhost:8000`.

## Kustomisasi Warna
Ubah nilai CSS variables pada `assets/css/tokens.css` untuk menyesuaikan nuansa biru di seluruh halaman:

```css
:root {
  --color-primary: #2563EB;
  --color-primary-hover: #1D4ED8;
  --color-sidebar-bg: #2563EB;
  --color-sidebar-text: #FFFFFF;
  --color-bg: #F8FAFC;
  --color-surface: #FFFFFF;
}
```

## Ketergantungan (CDN)
- **Font**: Google Fonts — `Inter`
- **Grafik**: `Chart.js` `4.4.7` (dipakai di `index.html` dan `analytics.html`)
- **Ikon**: Inline SVG ringan (tanpa CDN ikon tambahan)

## Kontribusi & Panduan Pengembangan
Silakan merujuk ke [AGENTS.md](./AGENTS.md) untuk standar penulisan HTML/CSS/JS, aturan aksesibilitas, dan checklist verifikasi sebelum menyelesaikan perubahan.

## Lisensi
Proyek ini dilisensikan di bawah **MIT License** — silakan lihat file [LICENSE](./LICENSE) untuk detail lengkap.
