const express = require('express');
const router = express.Router();
const authService = require('../services/auth.service');

// POST /auth/register
router.post('/register', async (req, res) => {
  try {
    const resultado = await authService.register(req.body);
    res.status(201).json(resultado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST /auth/login  <-- genera el token JWT
router.post('/login', async (req, res) => {
  try {
    const resultado = await authService.login(req.body);
    res.json(resultado);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

module.exports = router;