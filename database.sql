-- Buat database akademik
CREATE DATABASE akademik;

-- Pindah ke database akademik
\c akademik

-- Tabel matakuliah
CREATE TABLE matakuliah (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    kode VARCHAR(20) NOT NULL UNIQUE,
    nama_dosen VARCHAR(100) NOT NULL,
    image_url TEXT
);

-- Tabel mahasiswa
CREATE TABLE mahasiswa (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    nim VARCHAR(20) NOT NULL
);

-- Pivot tabel kelas (many to many matakuliah - mahasiswa)
CREATE TABLE kelas (
    id SERIAL PRIMARY KEY,
    matakuliah_id INT NOT NULL,
    mahasiswa_id INT NOT NULL,
    "tanggalKelas" DATE NOT NULL,
    "jamKelas" TIME NOT NULL,
    FOREIGN KEY (matakuliah_id) REFERENCES matakuliah(id) ON DELETE CASCADE,
    FOREIGN KEY (mahasiswa_id) REFERENCES mahasiswa(id) ON DELETE CASCADE
);

-- Dummy data: 2 mata kuliah
INSERT INTO matakuliah (nama, kode, nama_dosen, image_url) VALUES
('Pemrograman Web', 'IF101', 'Budi Santoso', 'https://picsum.photos/seed/web/400/300'),
('Basis Data', 'IF102', 'Siti Aminah', 'https://picsum.photos/seed/basisdata/400/300');

-- Dummy data: 5 mahasiswa
INSERT INTO mahasiswa (nama, nim) VALUES
('Andi', '2024001'),
('Bella', '2024002'),
('Citra', '2024003'),
('Dimas', '2024004'),
('Eko', '2024005');

-- Dummy data: kelas
-- Pemrograman Web (id 1) -> Andi & Bella
-- Basis Data (id 2) -> Citra & Dimas
-- Eko ikut kedua mata kuliah
INSERT INTO kelas (matakuliah_id, mahasiswa_id, "tanggalKelas", "jamKelas") VALUES
(1, 1, '2026-12-08', '08:00'),
(1, 2, '2026-12-08', '08:00'),
(2, 3, '2026-12-09', '13:00'),
(2, 4, '2026-12-09', '13:00'),
(1, 5, '2026-12-08', '08:00'),
(2, 5, '2026-12-09', '13:00');
