const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'clinica.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS config (
    id INTEGER PRIMARY KEY,
    nombre TEXT,
    descripcion TEXT,
    direccion TEXT,
    telefono TEXT,
    horario TEXT,
    servicios TEXT,
    precios TEXT,
    mensaje_bienvenida TEXT
  );

  INSERT OR IGNORE INTO config (
    id, nombre, descripcion, direccion, telefono,
    horario, servicios, precios, mensaje_bienvenida
  ) VALUES (
    1,
    'Clínica San Marcos',
    'Atención médica de calidad para toda la familia',
    'Av. Arequipa 1234, Miraflores, Lima',
    '01-234-5678',
    'Lunes a Viernes: 8am - 8pm | Sábados: 9am - 2pm',
    'Medicina general, Pediatría, Ginecología, Cardiología, Nutrición',
    'Consulta general: S/80 | Pediatría: S/90 | Ginecología: S/100 | Cardiología: S/120 | Nutrición: S/70',
    '¡Hola! Soy el asistente virtual de Clínica San Marcos. ¿En qué puedo ayudarte?'
  );
`);

module.exports = db;