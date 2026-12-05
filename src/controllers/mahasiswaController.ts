import { Request, Response } from "express";
import pool from "../db";

// 1. Create Mahasiswa
export const createMahasiswa = async (req: Request, res: Response) => {
  try {
    const { nama, nim } = req.body;
    const result = await pool.query(
      "INSERT INTO mahasiswa (nama, nim) VALUES ($1, $2) RETURNING *",
      [nama, nim]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal menambahkan mahasiswa" });
  }
};

// 2. Menampilkan semua data mahasiswa
export const getAllMahasiswa = async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM mahasiswa ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal mengambil data mahasiswa" });
  }
};

// 3. Mengupdate data mahasiswa berdasarkan ID
export const updateMahasiswa = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { nama, nim } = req.body;
    const result = await pool.query(
      "UPDATE mahasiswa SET nama = $1, nim = $2 WHERE id = $3 RETURNING *",
      [nama, nim, id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ message: "Mahasiswa tidak ditemukan" });
      return;
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal mengupdate mahasiswa" });
  }
};

// 4. Menghapus data mahasiswa berdasarkan ID
export const deleteMahasiswa = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await pool.query(
      "DELETE FROM mahasiswa WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ message: "Mahasiswa tidak ditemukan" });
      return;
    }

    res.json({ message: "Mahasiswa berhasil dihapus" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal menghapus mahasiswa" });
  }
};

// 5. Menambahkan mahasiswa ke dalam mata kuliah tertentu, beserta tanggal dan jam kelas
export const addMahasiswaToMatakuliah = async (req: Request, res: Response) => {
  try {
    const mahasiswaId = req.params.id;
    const { matakuliah_id, tanggalKelas, jamKelas } = req.body;
    const result = await pool.query(
      `INSERT INTO kelas (matakuliah_id, mahasiswa_id, "tanggalKelas", "jamKelas")
       VALUES ($1, $2, $3, $4)
       RETURNING id, matakuliah_id, mahasiswa_id,
         TO_CHAR("tanggalKelas", 'YYYY-MM-DD') AS "tanggalKelas",
         TO_CHAR("jamKelas", 'HH24:MI') AS "jamKelas"`,
      [matakuliah_id, mahasiswaId, tanggalKelas, jamKelas]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal menambahkan mahasiswa ke mata kuliah" });
  }
};
