const express = require('express');
const { sequelize } = require('./models');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || 'mi-api-key-secreta';

// Middleware: Parser JSON
app.use(express.json());

// Middleware: Logger
app.use((req, res, next) => {
  const ahora = new Date().toISOString();
  console.log(`[${ahora}] ${req.method} ${req.url}`);
  next();
});

// Middleware: Validar API Key
app.use((req, res, next) => {
  const key = req.headers['x-api-key'];
  if (!key || key !== API_KEY) {
    return res.status(401).json({ error: 'API Key inválida o no proporcionada' });
  }
  next();
});

// Rutas públicas (solo necesitan API Key, NO jwt)
const authRoutes = require('./routes/auth.routes');
app.use('/auth', authRoutes);

// Rutas protegidas (necesitan API Key + JWT)
const peliculasRoutes = require('./routes/peliculas.routes');
app.use('/peliculas', peliculasRoutes);

// Sincronizar BD y levantar servidor
sequelize.sync({ force: false }).then(() => {
  console.log('✅ Base de datos sincronizada');
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
}).catch(err => console.error('❌ Error al conectar BD:', err));