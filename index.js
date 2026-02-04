import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";



dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV;
const API_VERSION = process.env.API_VERSION;

const DEFAULT_USER = process.env.DEFAULT_USER;
const DEFAULT_PASSWORD = process.env.DEFAULT_PASSWORD;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));


app.get("/hola", (req, res) => {
  res.json({ mensaje: "Hola mundo" });
});


app.get("/api/config", (req, res) => {
  res.json({
    port: PORT,
    env: NODE_ENV,
    apiVersion: API_VERSION,
    user: DEFAULT_USER,
    password: DEFAULT_PASSWORD ? "********" : null,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
