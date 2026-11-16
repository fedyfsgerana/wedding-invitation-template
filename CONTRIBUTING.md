# Panduan Kontribusi

Terima kasih sudah tertarik berkontribusi ke Wedding Invitation Template. Proyek ini adalah template yang dipakai ulang untuk banyak pasangan, jadi kontribusi yang paling membantu adalah perbaikan bug, aksesibilitas, performa, keamanan, dan kemudahan menyesuaikan template.

## Melaporkan bug atau mengusulkan perbaikan

1. Cek dulu [Issues](https://github.com/fedyfsgerana/wedding-invitation-template/issues) supaya tidak ada laporan ganda.
2. Buat issue baru dengan judul yang jelas.
3. Untuk bug, sertakan langkah untuk mereproduksi, hasil yang diharapkan, hasil yang terjadi, serta browser, perangkat, dan ukuran layar. Tangkapan layar sangat membantu.

Celah keamanan jangan dilaporkan lewat issue publik. Ikuti [SECURITY](docs/SECURITY.md).

## Menyiapkan proyek

Ikuti langkah di bagian **Memulai** pada [README](README.md). Untuk mencoba fitur RSVP dan halaman admin, Anda butuh spreadsheet Google dan service account sendiri.

## Alur kontribusi

1. Fork repo ini, lalu buat branch dari `main`, misalnya `fix/countdown-zona-waktu` atau `feat/filter-ucapan`.
2. Buat perubahan sekecil mungkin dan fokus pada satu tujuan.
3. Pastikan pemeriksaan berikut lolos:

   ```bash
   npm run lint
   npm run build
   ```

4. Commit dengan format [Conventional Commits](https://www.conventionalcommits.org/), misalnya:
   - `fix: hitung mundur memakai zona waktu acara`
   - `feat(admin): filter ucapan berdasarkan kehadiran`
   - `docs: perbarui cara menyiapkan Google Sheets`
5. Buka pull request ke `main` berisi ringkasan perubahan, alasannya, dan tangkapan layar untuk perubahan tampilan di HP dan desktop, termasuk mode gelap.

## Gaya kode

- TypeScript di seluruh proyek, tanpa `any` kecuali benar-benar perlu.
- Kode tanpa komentar; nama variabel dan fungsi harus menjelaskan dirinya sendiri.
- Styling memakai Tailwind CSS dan token warna di `src/app/globals.css` (`background`, `surface`, `sand`, `border`, `ornament`, `highlight`, `accent`), bukan warna baru yang ditulis langsung.
- Section baru sebaiknya membaca datanya dari `src/lib/weddingData.ts` dan otomatis tersembunyi bila datanya kosong.
- Teks antarmuka dalam bahasa Indonesia yang jelas dan sopan.

## Data dan aset

- Jangan pernah meng-commit `.env.local`, kunci JSON service account, atau password.
- `src/lib/weddingData.ts` di repo ini harus tetap berisi data contoh. Jangan mengisinya dengan data pasangan sungguhan.
- Jangan meng-commit foto, musik, atau data pribadi milik pasangan.

## Lisensi

Dengan berkontribusi, Anda setuju kontribusi kode Anda dirilis di bawah [MIT License](LICENSE).
