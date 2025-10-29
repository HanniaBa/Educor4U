import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Base de datos SQLite
let db;
(async () => {
  db = await open({
    filename: "./educor4u.db",
    driver: sqlite3.Database,
  });
  await db.exec("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT, score INTEGER)");
})();

// Rutas
app.get("/", (req, res) => res.send("Servidor EduCor4U activo 🚀"));

app.post("/api/save-score", async (req, res) => {
  const { name, score } = req.body;
  await db.run("INSERT INTO users (name, score) VALUES (?, ?)", [name, score]);
  res.json({ success: true });
});

app.get("/api/scores", async (req, res) => {
  const rows = await db.all("SELECT * FROM users ORDER BY score DESC");
  res.json(rows);
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
