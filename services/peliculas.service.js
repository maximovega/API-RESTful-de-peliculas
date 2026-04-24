const Pelicula = require('../models/pelicula.model');

//obtener todas las peliculas
const getAll = async () => {
  return await Pelicula.findAll();
};

//una película por id
const getById = async (id) => {
  const pelicula = await Pelicula.findByPk(id);
  if (!pelicula) throw new Error('Película no encontrada');
  return pelicula;
};

// crear una pelicula
const create = async (data) => {
  const { titulo, director, anio, genero, sinopsis } = data;
  if (!titulo || !director || !anio || !genero) {
    throw new Error('Faltan campos requeridos: titulo, director, anio, genero');
  }
  return await Pelicula.create({ titulo, director, anio, genero, sinopsis });
};

// actualizar una pelicula
const update = async (id, data) => {
  const pelicula = await Pelicula.findByPk(id);
  if (!pelicula) throw new Error('Pelicula no encontrada');
  await pelicula.update(data);
  return pelicula;
};

//eliminar una pelicula
const remove = async (id) => {
  const pelicula = await Pelicula.findByPk(id);
  if (!pelicula) throw new Error('Película no encontrada');
  await pelicula.destroy();
  return { mensaje: `Pelicula con id ${id} eliminada correctamente` };
};

module.exports = { getAll, getById, create, update, remove };