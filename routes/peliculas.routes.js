const express = require('express');
const router = express.Router();
const service = require('../services/peliculas.service');
const validarJWT = require('../middlewares/validarJWT');

router.use(validarJWT);

// obtener todas
router.get('/', async (req, res) => {
  try {
    const peliculas = await service.getAll();
    res.json(peliculas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// peliculas id obtener una
router.get('/:id', async (req, res) => {
  try {
    const pelicula = await service.getById(req.params.id);
    res.json(pelicula);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

//peliculas crear
router.post('/', async (req, res) => {
  try {
    const nueva = await service.create(req.body);
    res.status(201).json(nueva);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// peliculas id actualizar
router.put('/:id', async (req, res) => {
  try {
    const actualizada = await service.update(req.params.id, req.body);
    res.json(actualizada);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

//peliculas id eliminar
router.delete('/:id', async (req, res) => {
  try {
    const resultado = await service.remove(req.params.id);
    res.json(resultado);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

module.exports = router;