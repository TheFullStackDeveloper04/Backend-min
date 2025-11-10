// backend/index.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const corsOptions = {
  origin: import.meta.env.FRONTEND_PORT || "http://localhost:5173/", // URL exacta del frontend (Vite usa 5173)
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Ruta de prueba
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Me gusta el pan' });
});
app.get('/api/ilikewhat',(req,res)=>{
  
  res.json({mensajito: 'I Like Bread'})
});

// Ruta con parámetro
app.get('/api/usuario/:nombre', (req, res) => {
  const { nombre } = req.params;
  res.json({ saludo: `Hola ${nombre}, bienvenido!` });
});

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});