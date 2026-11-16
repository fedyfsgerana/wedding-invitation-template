# Kebijakan Keamanan

## Versi yang didukung

| Versi | Didukung |
| ----- | -------- |
| 0.1.x | Ya       |

## Melaporkan celah keamanan

Jangan laporkan celah keamanan lewat issue publik. Gunakan fitur **Report a vulnerability** di tab [Security](https://github.com/fedyfsgerana/wedding-invitation-template/security) repository ini, sehingga laporan hanya bisa dilihat oleh pengelola.

Sertakan dalam laporan:

- Jenis celah dan bagian yang terdampak, misalnya halaman admin, endpoint API, atau sesi login.
- Langkah untuk mereproduksi.
- Dampak yang mungkin terjadi.
- Saran perbaikan, bila ada.

Laporan akan ditanggapi secepatnya. Mohon beri waktu untuk perbaikan sebelum mengungkapkan celah ke publik.

## Cakupan

Yang termasuk celah keamanan, antara lain:

- Akses ke halaman atau endpoint admin tanpa login.
- Pemalsuan atau pembajakan sesi admin.
- Pengiriman RSVP atas nama tamu lain atau melewati batas kuota.
- Kebocoran data tamu, ucapan, atau kredensial Google.

Di luar cakupan:

- Laporan dari alat pemindai otomatis tanpa bukti dampak nyata.
- Masalah pada layanan pihak ketiga seperti Google Sheets, Vercel, atau Cloudflare.
- Serangan yang membutuhkan akses fisik ke perangkat korban.

## Praktik aman untuk pemakai template

- Jangan pernah meng-commit `.env.local` atau kunci JSON service account.
- Gunakan `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, dan `ADMIN_ROUTE_SLUG` yang berbeda untuk setiap undangan.
- Buat `ADMIN_SESSION_SECRET` dengan generator acak, minimal 32 byte.
- Atur akses umum spreadsheet ke **Restricted** dan bagikan hanya ke service account.
- Hapus atau cabut akses spreadsheet setelah acara selesai dan data tidak diperlukan lagi.
