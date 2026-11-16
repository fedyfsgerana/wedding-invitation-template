# Wedding Invitation Template

Template undangan pernikahan digital yang bisa dipakai ulang untuk pasangan mana pun: sapaan personal untuk setiap tamu, musik latar, hitung mundur, love story, galeri foto, RSVP dan ucapan, serta amplop digital. Daftar tamu dan ucapan dikelola lewat halaman admin rahasia dengan Google Sheets sebagai penyimpanan.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Google Sheets](https://img.shields.io/badge/Google_Sheets-API-34A853?logo=googlesheets&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Pratinjau desain](docs/undangan-desain.html)** — versi HTML statis dari desain undangan. Unduh lalu buka di browser untuk melihat tampilannya tanpa perlu menjalankan proyek. Tambahkan `?to=nama-tamu` di akhir alamat untuk melihat sapaan personal.

![Pratinjau Wedding Invitation Template](docs/preview.png)

## Daftar Isi

- [Wedding Invitation Template](#wedding-invitation-template)
  - [Daftar Isi](#daftar-isi)
  - [Demo](#demo)
  - [Fitur](#fitur)
  - [Alur Undangan](#alur-undangan)
  - [Tech Stack](#tech-stack)
  - [Memulai](#memulai)
    - [Prasyarat](#prasyarat)
    - [Instalasi](#instalasi)
  - [Konfigurasi](#konfigurasi)
    - [Variabel Lingkungan](#variabel-lingkungan)
    - [Google Sheets](#google-sheets)
    - [Isi Undangan](#isi-undangan)
  - [Membuat Undangan Baru](#membuat-undangan-baru)
  - [Perintah](#perintah)
  - [Struktur Proyek](#struktur-proyek)
  - [Halaman Admin](#halaman-admin)
  - [Deploy](#deploy)
  - [Dokumentasi](#dokumentasi)
  - [Kontribusi](#kontribusi)
  - [Lisensi](#lisensi)
  - [Pembuat](#pembuat)

## Demo

Setiap tamu menerima link personal, misalnya `/?to=budi-santoso`. Nama tamu dicocokkan dengan sheet **Guests**, lalu tampil di sampul undangan dan di form RSVP. Tamu yang membuka undangan tanpa link personal tetap bisa melihat seluruh undangan dan membaca ucapan, tetapi tidak bisa mengisi RSVP.

Halaman admin tidak ditautkan dari undangan dan berada di alamat rahasia yang diatur lewat `ADMIN_ROUTE_SLUG`. Alamat `/admin` sengaja dijawab `404`.

## Fitur

| Fitur           | Deskripsi                                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------------------------- |
| Sampul personal | Kartu pembuka bergaya undangan cetak dengan bingkai garis ganda dan sapaan tamu lewat `?to=nama-tamu`       |
| Musik latar     | Musik mulai saat undangan dibuka, dengan tombol putar dan jeda                                              |
| Hitung mundur   | Menuju acara pertama, mengikuti zona waktu WIB, WITA, atau WIT                                              |
| Profil mempelai | Foto berbingkai lengkung, nama orang tua, dan Instagram, dengan urutan mempelai yang bisa diatur            |
| Love story      | Timeline momen pasangan dengan foto opsional, otomatis tersembunyi bila kosong                              |
| Detail acara    | Akad, resepsi, atau acara lain dengan peta, link Google Maps dan Waze, serta tombol tambah ke kalender      |
| Agenda acara    | Susunan acara pada hari pernikahan                                                                          |
| Galeri foto     | Susunan mozaik dengan tampilan layar penuh dan navigasi keyboard                                            |
| RSVP dan ucapan | Konfirmasi kehadiran dan jumlah tamu sesuai kuota, satu kali per tamu, serta ucapan yang tampil untuk semua |
| Amplop digital  | Kartu rekening dengan tombol salin nomor, serta alamat pengiriman kado                                      |
| Halaman admin   | Login, statistik kehadiran, tambah dan kelola tamu, salin link personal, tandai terkirim, dan kelola ucapan |
| Tampilan        | Palet arang lembut dan gading, mode gelap, ornamen daun, tekstur kertas halus, dan indikator progres scroll |
| Keamanan        | Sesi admin bertanda tangan di cookie, batas percobaan login dan kiriman ucapan per alamat IP                |

## Alur Undangan

```mermaid
sequenceDiagram
  actor A as Admin
  participant W as Undangan
  participant G as Google Sheets
  actor T as Tamu
  A->>W: Tambah tamu dan kuota di halaman admin
  W->>G: Simpan ke sheet Guests
  A-->>T: Kirim link personal /?to=nama-tamu
  T->>W: Buka undangan
  W->>G: Cari nama tamu dari slug
  T->>W: Isi RSVP dan ucapan
  W->>G: Cek kuota, simpan ke sheet Wishes
  A->>W: Pantau kehadiran dan ucapan
```

## Tech Stack

| Lapisan     | Teknologi                                                   |
| ----------- | ----------------------------------------------------------- |
| Framework   | Next.js 16 (App Router), React 19, TypeScript               |
| Tampilan    | Tailwind CSS 4, Framer Motion, lucide-react, react-confetti |
| Tipografi   | Cormorant Garamond, Pinyon Script, Jost lewat `next/font`   |
| Penyimpanan | Google Sheets API lewat service account                     |
| Hosting     | Vercel atau Cloudflare                                      |

## Memulai

### Prasyarat

- [Node.js](https://nodejs.org/) 20 atau lebih baru dan npm
- Akun Google Cloud dengan service account dan Google Sheets API yang sudah aktif
- Spreadsheet berisi sheet **Guests** dan **Wishes** (lihat [Google Sheets](#google-sheets))

### Instalasi

1. Clone repository dan pasang dependensi.

   ```bash
   git clone https://github.com/fedyfsgerana/wedding-invitation-template.git
   cd wedding-invitation-template
   npm install
   ```

2. Salin konfigurasi contoh, lalu isi nilainya (lihat [Konfigurasi](#konfigurasi)).

   ```bash
   cp .env.example .env.local
   ```

   Di PowerShell: `Copy-Item .env.example .env.local`

3. Bagikan spreadsheet ke email service account sebagai **Editor**.

4. Jalankan server pengembangan.

   ```bash
   npm run dev
   ```

| Halaman               | Alamat                                     |
| --------------------- | ------------------------------------------ |
| Undangan              | `http://localhost:3000`                    |
| Undangan untuk tamu   | `http://localhost:3000/?to=budi-santoso`   |
| Admin                 | `http://localhost:3000/<ADMIN_ROUTE_SLUG>` |
| Gambar pratinjau link | `http://localhost:3000/opengraph-image`    |

## Konfigurasi

### Variabel Lingkungan

Semua variabel diisi di `.env.local` untuk lokal, dan di pengaturan environment variables hosting untuk produksi.

| Variabel                       | Keterangan                                                                                                                                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Alamat undangan tanpa garis miring di akhir, misalnya `https://undangan-andi-sari.vercel.app`. Dipakai untuk link personal tamu dan gambar pratinjau link                                                         |
| `ADMIN_PASSWORD`               | Password halaman admin. Kalau kosong, login admin ditolak                                                                                                                                                         |
| `ADMIN_SESSION_SECRET`         | Kunci penanda tangan sesi admin, minimal 16 karakter acak. Mengganti nilainya membuat semua admin harus login ulang. Buat dengan `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"` |
| `ADMIN_ROUTE_SLUG`             | Alamat rahasia halaman admin, misalnya `kelola/undangan-x7k2`. Bisa lebih dari satu, dipisah koma                                                                                                                 |
| `GOOGLE_SHEET_ID`              | ID spreadsheet dari alamatnya: `/spreadsheets/d/ID/edit`                                                                                                                                                          |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `client_email` dari kunci JSON service account                                                                                                                                                                    |
| `GOOGLE_PRIVATE_KEY`           | `private_key` dari kunci JSON service account, dalam tanda kutip dengan `\n` sebagai baris baru                                                                                                                   |
| `GOOGLE_GUESTS_SHEET`          | Nama sheet tamu. Bawaan: `Guests`                                                                                                                                                                                 |
| `GOOGLE_WISHES_SHEET`          | Nama sheet ucapan. Bawaan: `Wishes`                                                                                                                                                                               |

### Google Sheets

Buat dua sheet dengan header di baris pertama, persis seperti berikut:

| Sheet    | Kolom (A sampai F)                                               |
| -------- | ---------------------------------------------------------------- |
| `Guests` | `id`, `name`, `slug`, `quota`, `sent`, `createdAt`               |
| `Wishes` | `id`, `name`, `message`, `attendance`, `guestCount`, `timestamp` |

Satu service account bisa dipakai untuk banyak undangan. Setiap undangan cukup memakai spreadsheet sendiri yang dibagikan ke email service account tersebut. Atur akses umum spreadsheet ke **Restricted** supaya data tamu tidak bisa dibuka orang lain.

### Isi Undangan

Seluruh isi undangan diatur di `src/lib/weddingData.ts`, dengan tipe data di `src/types/index.ts`.

| Bagian      | Isi                                                                                     |
| ----------- | --------------------------------------------------------------------------------------- |
| `site`      | Judul, deskripsi, inisial, zona waktu, file musik, dan foto sampul                      |
| `couple`    | Data kedua mempelai dan urutan tampil (`groom-first` atau `bride-first`)                |
| `quote`     | Kutipan pembuka beserta sumbernya                                                       |
| `loveStory` | Momen pasangan. Kosongkan (`[]`) untuk menyembunyikan section                           |
| `events`    | Daftar acara. Tanggal memakai format ISO dengan zona waktu, misalnya `+07:00` untuk WIB |
| `agenda`    | Susunan acara hari H. Kosongkan untuk menyembunyikan section                            |
| `gallery`   | Daftar foto galeri                                                                      |
| `gift`      | Rekening dan alamat kirim kado. Kosongkan keduanya untuk menyembunyikan section         |

Warna tema diatur di `src/app/globals.css` lewat variabel di `:root` (terang) dan `.dark` (gelap).

## Membuat Undangan Baru

1. Buat salinan proyek ini untuk pasangan baru, lalu pasang dependensi.
2. Isi `src/lib/weddingData.ts` sesuai data pasangan.
3. Ganti aset di folder `public`:

   | File                               | Keterangan                         |
   | ---------------------------------- | ---------------------------------- |
   | `public/images/cover.jpg`          | Foto sampul berdua, posisi tegak   |
   | `public/images/groom.jpg`          | Foto mempelai pria, posisi tegak   |
   | `public/images/bride.jpg`          | Foto mempelai wanita, posisi tegak |
   | `public/images/gallery-1.jpg` dst. | Foto galeri                        |
   | `public/images/story-1.jpg` dst.   | Foto love story (opsional)         |
   | `public/audio/music.mp3`           | Musik latar                        |

4. Buat spreadsheet baru dengan sheet **Guests** dan **Wishes**, lalu bagikan ke service account.
5. Isi variabel lingkungan dengan `GOOGLE_SHEET_ID`, password, secret, dan alamat admin yang baru.
6. Deploy, lalu tambahkan tamu lewat halaman admin dan kirim link personal masing-masing.

Pastikan musik yang dipakai memiliki izin penggunaan, misalnya musik bebas royalti.

## Perintah

| Perintah        | Fungsi                  |
| --------------- | ----------------------- |
| `npm run dev`   | Server pengembangan     |
| `npm run build` | Build produksi          |
| `npm run start` | Menjalankan hasil build |
| `npm run lint`  | Pemeriksaan ESLint      |

## Struktur Proyek

```text
wedding-invitation-template/
├── docs/                     # Dokumentasi dan pratinjau desain HTML
├── public/
│   ├── audio/                # Musik latar
│   └── images/               # Foto sampul, mempelai, galeri, dan love story
└── src/
    ├── app/
    │   ├── admin/            # Halaman admin dan komponennya
    │   ├── api/              # Endpoint admin dan ucapan
    │   ├── globals.css       # Palet warna dan token tema
    │   ├── layout.tsx        # Font, metadata, dan SEO
    │   ├── opengraph-image.tsx
    │   └── page.tsx          # Halaman undangan
    ├── components/
    │   ├── layout/           # Navbar, FloatingControls, ScrollProgress, BackToTop, GrainOverlay
    │   ├── providers/        # AudioProvider, ThemeProvider
    │   ├── sections/         # Semua bagian undangan
    │   └── ui/               # Ornament, SectionTitle, Reveal, LoadingScreen
    ├── hooks/                # useCountdown, useScrollProgress
    ├── lib/                  # Data undangan, Google Sheets, sesi, batas laju, format
    ├── types/                # Definisi tipe TypeScript
    └── proxy.ts              # Pengalihan alamat rahasia admin
```

## Halaman Admin

| Bagian      | Isi                                                                                                                        |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| Login       | Masuk dengan `ADMIN_PASSWORD`, dibatasi 5 percobaan per 15 menit per alamat IP                                             |
| Statistik   | Total tamu, link terkirim dan belum, jumlah orang yang hadir, tidak hadir, dan masih ragu                                  |
| Daftar tamu | Tambah tamu beserta kuota, cari nama, filter status kirim, salin link personal, tandai terkirim atau belum, dan hapus tamu |
| Ucapan      | Daftar ucapan beserta status kehadiran dan jumlah tamu, dengan opsi hapus                                                  |

Batas percobaan login dan kiriman ucapan memakai alamat IP dari header `cf-connecting-ip` atau `x-forwarded-for`. Kalau di-host sendiri, jalankan aplikasi di belakang reverse proxy seperti Nginx yang mengisi header tersebut.

## Deploy

| Hosting    | Catatan                                                                         |
| ---------- | ------------------------------------------------------------------------------- |
| Vercel     | Paling mudah. Paket gratis (Hobby) hanya untuk penggunaan non-komersial         |
| Cloudflare | Paket gratis boleh dipakai komersial. Next.js dijalankan lewat adapter OpenNext |

Setelah deploy, isi semua variabel lingkungan di pengaturan hosting dan ubah `NEXT_PUBLIC_SITE_URL` ke alamat undangan yang asli.

## Dokumentasi

| Dokumen                                       | Isi                                          |
| --------------------------------------------- | -------------------------------------------- |
| [Pratinjau desain](docs/undangan-desain.html) | Versi HTML statis dari desain undangan       |
| [SECURITY](docs/SECURITY.md)                  | Kebijakan keamanan dan cara melaporkan celah |
| [CHANGELOG](CHANGELOG.md)                     | Riwayat perubahan                            |
| [CONTRIBUTING](CONTRIBUTING.md)               | Panduan kontribusi                           |

## Kontribusi

Kontribusi terbuka. Baca [CONTRIBUTING](CONTRIBUTING.md) sebelum membuat Pull Request.

## Lisensi

Kode dirilis dengan lisensi [MIT](LICENSE). Foto contoh di `public/images` diambil dari [Lorem Picsum](https://picsum.photos) hanya untuk pratinjau dan harus diganti dengan foto milik pasangan. File musik tidak disertakan. Foto, nama, dan data pribadi pasangan yang memakai template ini tidak termasuk dalam lisensi.

## Pembuat

**Fedy Fs. Gerana** — Full-stack Developer

- GitHub: [@fedyfsgerana](https://github.com/fedyfsgerana)
