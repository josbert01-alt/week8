import { Router } from "express";
import {
  createMatakuliah,
  getAllMatakuliah,
  getJadwalMatakuliah,
  updateMatakuliah,
  deleteMatakuliah,
} from "../controllers/matakuliahController";

const router = Router();

router.post("/", createMatakuliah);
router.get("/", getAllMatakuliah);
router.get("/:id/jadwal", getJadwalMatakuliah);
router.put("/:id", updateMatakuliah);
router.delete("/:id", deleteMatakuliah);

export default router;
