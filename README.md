# SMK MA'ARIF 1 WATES

Website profil sekolah dengan gaya **Pesantren Modern Editorial**, dibangun sebagai frontend React pada proyek Manus. Versi HTML mandiri tersedia di `index.html` dan stylesheet mandirinya di `style.css`.

## Isi Paket

| File | Kegunaan |
|---|---|
| `index.html` | Versi website HTML mandiri dengan navigasi, profil, jurusan, PPDB, kontak, dan footer. |
| `style.css` | Gaya visual responsif, Flexbox/Grid, warna hijau Ma'arif, aksen emas, dan hover state. |
| `database.sql` | Database MySQL `smk_maarif1_wates`, tabel `jurusan`, tabel `pendaftar`, serta data awal jurusan. |
| `db.js` | Backend Express untuk endpoint `GET /api/jurusan`, `POST /api/pendaftar`, dan `GET /api/health`. |
| `client/src/pages/Home.tsx` | Implementasi aktif pada preview React dengan formulir interaktif. |
| `client/src/index.css` | Sistem desain aktif untuk aplikasi React. |

## Menjalankan Frontend React

Di proyek ini, jalankan `pnpm install` lalu `pnpm dev`. Preview Manus sudah mengarah ke aplikasi React dan menggunakan aset visual yang disiapkan untuk proyek.

## Menjalankan Backend dan MySQL

Pastikan MySQL aktif, kemudian import skema:

```bash
mysql -u root -p < database.sql
```

Salin konfigurasi database ke environment shell atau file konfigurasi lokal backend:

```bash
export DB_HOST=127.0.0.1
export DB_PORT=3306
export DB_USER=root
export DB_PASSWORD=kata_sandi_anda
export DB_NAME=smk_maarif1_wates
```

Di folder yang berisi `db.js`, pasang dependensi dan jalankan server:

```bash
npm init -y
npm install express mysql2 dotenv cors
node db.js
```

Endpoint formulir adalah `POST http://localhost:4000/api/pendaftar` dengan body JSON berikut:

```json
{
  "nama_lengkap": "Nama Calon Siswa",
  "asal_smp": "SMP Asal",
  "jurusan_pilihan": "Teknik Komputer dan Jaringan",
  "no_hp": "081234567890"
}
```

Untuk produksi, gunakan HTTPS, validasi nomor telepon di server, rate limiting, dan simpan kredensial database melalui secret manager. Jangan memasukkan kata sandi database ke file yang di-commit.
