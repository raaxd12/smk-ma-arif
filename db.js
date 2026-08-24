// Backend mandiri untuk formulir PPDB. Jalankan dari proyek backend Node.js dengan: node db.js
// Dependensi: npm i express mysql2 dotenv cors
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();
const port = process.env.PORT || 4000;
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'smk_maarif1_wates',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4'
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'PPDB SMK MAARIF 1 WATES' }));

app.get('/api/jurusan', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, nama_jurusan, deskripsi, gambar FROM jurusan ORDER BY id ASC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mengambil data jurusan.' });
  }
});

app.post('/api/pendaftar', async (req, res) => {
  const { nama_lengkap, asal_smp, jurusan_pilihan, no_hp } = req.body;
  if (!nama_lengkap || !asal_smp || !jurusan_pilihan || !no_hp) {
    return res.status(400).json({ message: 'Semua field wajib diisi.' });
  }
  try {
    const [result] = await pool.execute(
      'INSERT INTO pendaftar (nama_lengkap, asal_smp, jurusan_pilihan, no_hp) VALUES (?, ?, ?, ?)',
      [nama_lengkap.trim(), asal_smp.trim(), jurusan_pilihan.trim(), no_hp.trim()]
    );
    res.status(201).json({ message: 'Pendaftaran berhasil diterima.', id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Pendaftaran belum dapat disimpan. Silakan coba lagi.' });
  }
});

app.listen(port, () => console.log(`Backend PPDB berjalan di http://localhost:${port}`));
