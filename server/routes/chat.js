const express = require('express');
const router = express.Router();
const OpenAI = require('openai');
const db = require('../db/database');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

router.post('/', async (req, res) => {
  const { mensaje } = req.body;

  if (!mensaje) {
    return res.status(400).json({ error: 'Mensaje requerido' });
  }

  try {
    const config = db.prepare('SELECT * FROM config WHERE id = 1').get();

    const sistemaPrompt = `
      Eres el asistente virtual de ${config.nombre}.
      ${config.descripcion}
      
      Información de la clínica:
      - Dirección: ${config.direccion}
      - Teléfono: ${config.telefono}
      - Horario: ${config.horario}
      - Servicios: ${config.servicios}
      - Precios: ${config.precios}
      
      Responde de forma amable, breve y profesional.
      Solo responde preguntas relacionadas a la clínica.
      Si no sabes algo, sugiere llamar al teléfono.
    `;

    const respuesta = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: sistemaPrompt },
        { role: 'user', content: mensaje }
      ],
      max_tokens: 300
    });

    res.json({
      respuesta: respuesta.choices[0].message.content
    });

  } catch (error) {
    console.error('Error OpenAI:', error.message);
    res.status(500).json({ error: 'Error al procesar tu mensaje' });
  }
});

module.exports = router;