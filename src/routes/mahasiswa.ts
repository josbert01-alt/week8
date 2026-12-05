import { Router } from "express";
import {
  createMahasiswa,
  getAllMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
  addMahasiswaToMatakuliah,
} from "../controllers/mahasiswaController";

const router = Router();

router.post("/", createMahasiswa);
router.get("/", getAllMahasiswa);
router.put("/:id", updateMahasiswa);
router.delete("/:id", deleteMahasiswa);
router.post("/:id/matakuliah", addMahasiswaToMatakuliah);

export default router;
