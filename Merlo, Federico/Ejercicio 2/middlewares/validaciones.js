import db from "../config/db.js";

// Validar que no haya tareas con el mismo nombre
export const validarNombreUnico = (req, res, next) => {
  const { nombre } = req.body;
  if (!nombre) return res.status(400).json({ error: "El nombre es obligatorio" });

  db.query("SELECT * FROM tareas WHERE nombre = ?", [nombre], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) return res.status(400).json({ error: "La tarea ya existe" });
    next();
  });
};

// Validar filtro de completadas
export const validarFiltro = (req, res, next) => {
  const { completada } = req.query;
  if (completada !== undefined && completada !== "true" && completada !== "false") {
    return res.status(400).json({ error: "El filtro debe ser 'true' o 'false'" });
  }
  next();
};
