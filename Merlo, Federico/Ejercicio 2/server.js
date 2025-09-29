import express from "express";
import bodyParser from "body-parser";
import tareasRouter from "./routes/tareas.js";

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use("/tareas", tareasRouter);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
