const express = require('express');
const router = express.Router();
const db = require('../db/database');

router.get('/config', (req, res) => {
  const config = db.prepare('SELECT * FROM config WHERE id = 1').get();
  res.json(config);
});

router.put('/config', (req, res) => {
  const {
    nombre, descripcion, direccion, telefono,
    horario, servicios, precios, mensaje_bienvenida
  } = req.body;

  db.prepare(`
    UPDATE config SET
      nombre = ?,
      descripcion = ?,
      direccion = ?,
      telefono = ?,
      horario = ?,
      servicios = ?,
      precios = ?,
      mensaje_bienvenida = ?
    WHERE id = 1
  `).run(
    nombre, descripcion, direccion, telefono,
    horario, servicios, precios, mensaje_bienvenida
  );

  res.json({ ok: true, mensaje: 'Configuración actualizada' });
});

module.exports = router;