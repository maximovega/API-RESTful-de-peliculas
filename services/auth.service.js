const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario.model');
require('dotenv').config();

// Registrar usuario
const register = async ({ username, password }) => {
  if (!username || !password) {
    throw new Error('Username y password son requeridos');
  }

  const existe = await Usuario.findOne({ where: { username } });
  if (existe) throw new Error('El usuario ya existe');

  const hash = await bcrypt.hash(password, 10);
  const usuario = await Usuario.create({ username, password: hash });

  return { id: usuario.id, username: usuario.username };
};

// Login - genera el token
const login = async ({ username, password }) => {
  if (!username || !password) {
    throw new Error('Username y password son requeridos');
  }

  const usuario = await Usuario.findOne({ where: { username } });
  if (!usuario) throw new Error('Usuario o contraseña incorrectos');

  const passwordValido = await bcrypt.compare(password, usuario.password);
  if (!passwordValido) throw new Error('Usuario o contraseña incorrectos');

  const token = jwt.sign(
    { id: usuario.id, username: usuario.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return { token, username: usuario.username };
};

module.exports = { register, login };