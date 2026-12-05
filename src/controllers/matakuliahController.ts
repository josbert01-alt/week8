import { Request, Response } from "express";
import pool from "../db";

// 1. Create Mata Kuliah
export const createMatakuliah = async (req: Request, res: Response) => {
  try {
    const { nama, kode, nama_dosen, image_url } = req.body;
    const result = await pool.query(
      "INSERT INTO matakuliah (nama, kode, nama_dosen, image_url) VALUES ($1, $2, $3, $4) RETURNING *",
      [nama, kode, nama_dosen, image_url]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal menambahkan mata kuliah" });
  }
};

// 2. Menampilkan semua data mata kuliah beserta mahasiswa yang mengikutinya
// (setiap mahasiswa hanya ditampilkan satu kali pada mata kuliah yang sama)
export const getAllMatakuliah = async (req: Request, res: Response) => {
  try {
    const matakuliah = await pool.query("SELECT * FROM matakuliah ORDER BY id");

    const hasil = [];
    for (const mk of matakuliah.rows) {
      const mahasiswa = await pool.query(
        `SELECT DISTINCT mahasiswa.id, mahasiswa.nama, mahasiswa.nim
         FROM kelas
         JOIN mahasiswa ON mahasiswa.id = kelas.mahasiswa_id
         WHERE kelas.matakuliah_id = $1
         ORDER BY mahasiswa.id`,
        [mk.id]
      );

      hasil.push({
        id: mk.id,
        nama: mk.nama,
        kode: mk.kode,
        nama_dosen: mk.nama_dosen,
        image_url: mk.image_url,
        mahasiswa: mahasiswa.rows,
      });
    }

    res.json(hasil);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal mengambil data mata kuliah" });
  }
};

// 3. Menampilkan semua data jadwal kelas berdasarkan ID mata kuliah (tanggal dan jam)
export const getJadwalMatakuliah = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await pool.query(
      `SELECT TO_CHAR("tanggalKelas", 'YYYY-MM-DD') AS "tanggalKelas",
              TO_CHAR("jamKelas", 'HH24:MI') AS "jamKelas"
       FROM kelas
       WHERE matakuliah_id = $1
       ORDER BY id`,
      [id]
    );
    res.json(result.rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal mengambil jadwal kelas" });
  }
};

// 4. Mengupdate data mata kuliah berdasarkan ID
export const updateMatakuliah = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { nama, kode, nama_dosen, image_url } = req.body;
    const result = await pool.query(
      "UPDATE matakuliah SET nama = $1, kode = $2, nama_dosen = $3, image_url = $4 WHERE id = $5 RETURNING *",
      [nama, kode, nama_dosen, image_url, id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ message: "Mata kuliah tidak ditemukan" });
      return;
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal mengupdate mata kuliah" });
  }
};

// 5. Menghapus data mata kuliah berdasarkan ID
export const deleteMatakuliah = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await pool.query(
      "DELETE FROM matakuliah WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ message: "Mata kuliah tidak ditemukan" });
      return;
    }

    res.json({ message: "Mata kuliah berhasil dihapus" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal menghapus mata kuliah" });
  }
};
