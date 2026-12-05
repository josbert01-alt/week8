import express from "express";
import dotenv from "dotenv";
import mahasiswaRoutes from "./routes/mahasiswa";
import matakuliahRoutes from "./routes/matakuliah";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/mahasiswa", mahasiswaRoutes);
app.use("/matakuliah", matakuliahRoutes);

app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});
