-- Database: smk_maarif1_wates
CREATE DATABASE IF NOT EXISTS smk_maarif1_wates CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smk_maarif1_wates;

CREATE TABLE IF NOT EXISTS jurusan (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nama_jurusan VARCHAR(150) NOT NULL,
  deskripsi TEXT NOT NULL,
  gambar VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS pendaftar (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nama_lengkap VARCHAR(150) NOT NULL,
  asal_smp VARCHAR(150) NOT NULL,
  jurusan_pilihan VARCHAR(150) NOT NULL,
  no_hp VARCHAR(25) NOT NULL,
  tanggal_daftar TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO jurusan (nama_jurusan, deskripsi, gambar) VALUES
('Teknik Komputer dan Jaringan', 'Membangun fondasi teknologi, jaringan, dan sistem digital yang relevan dengan dunia kerja.', 'maarif-students.jpg'),
('Teknik Sepeda Motor', 'Mengasah keterampilan perawatan, diagnosis, dan teknologi kendaraan roda dua modern.', 'maarif-workshop.jpg'),
('Teknik Kendaraan Ringan', 'Belajar dari praktik nyata untuk menjadi teknisi otomotif yang teliti dan siap berkarya.', 'maarif-workshop.jpg'),
('Akuntansi dan Keuangan Lembaga', 'Mengembangkan ketelitian, integritas, dan kecakapan mengelola informasi keuangan.', 'maarif-students.jpg');
