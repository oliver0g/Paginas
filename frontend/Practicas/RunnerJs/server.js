const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Ruta del archivo de puntuaciones
const scoresFile = path.join(__dirname, "scores.json");

// Middleware
app.use(cors());
app.use(express.json());

// --- SERVIR FRONTEND COMPLETO ---
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

// --- FUNCIONES AUXILIARES ---
const readScores = () => {
  try {
    if (!fs.existsSync(scoresFile)) {
      fs.writeFileSync(scoresFile, "[]", "utf8");
      return [];
    }
    const data = fs.readFileSync(scoresFile, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error leyendo el archivo de puntuaciones:", error);
    return [];
  }
};

const writeScores = (scores) => {
  try {
    fs.writeFileSync(scoresFile, JSON.stringify(scores, null, 2), "utf8");
  } catch (error) {
    console.error("Error escribiendo en el archivo de puntuaciones:", error);
  }
};

// --- RUTAS DE LA API ---
app.get("/api/scores", (req, res) => {
  const scores = readScores();
  res.json(scores);
});

app.post("/api/scores", (req, res) => {
  const scores = readScores();
  const newScore = {
    name: req.body.name,
    score: req.body.score,
    level: req.body.level || 1,
    date: new Date().toISOString(),
  };

  if (!newScore.name || typeof newScore.score !== "number" || typeof newScore.level !== "number") {
    return res.status(400).json({ message: "Datos de puntuación inválidos." });
  }

  scores.push(newScore);
  scores.sort((a, b) => b.score - a.score);
  writeScores(scores);

  res.status(201).json({ message: "Puntuación guardada con éxito", score: newScore });
});

// --- RUTAS DEL FRONTEND ---
// Landing Page
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// Servir prácticas dinámicamente
app.get("/practicas/:practica/*?", (req, res) => {
  const practica = req.params.practica;
  const filePath = path.join(frontendPath, "practicas", practica, "index.html");

  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.status(404).send("Práctica no encontrada");
  }
});

// --- INICIAR SERVIDOR ---
app.listen(PORT, () => {
  console.log(`Servidor combinado corriendo en http://localhost:${PORT}`);
});
