import { Router } from "express";
import db from "../config/db.js";
import { validarNombreUnico, validarFiltro } from "../middlewares/validaciones.js";

const router = Router();

// Crear tarea
router.post("/", validarNombreUnico, (req, res) => {
  const { nombre, completada = false } = req.body;
  db.query(
    "INSERT INTO tareas (nombre, completada) VALUES (?, ?)",
    [nombre, completada],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: "Tarea creada", id: result.insertId });
    }
  );
});

// Listar tareas (opcionalmente filtradas)
router.get("/", validarFiltro, (req, res) => {
  let sql = "SELECT * FROM tareas";
  const { completada } = req.query;

  if (completada !== undefined) {
    sql += " WHERE completada = ?";
    db.query(sql, [completada === "true"], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    });
  } else {
    db.query(sql, (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    });
  }
});

export default router;
