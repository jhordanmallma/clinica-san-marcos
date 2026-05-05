async function cargarConfig() {
  try {
    const response = await fetch('/api/admin/config');
    const data = await response.json();

    document.getElementById('nombre').value = data.nombre || '';
    document.getElementById('descripcion').value = data.descripcion || '';
    document.getElementById('direccion').value = data.direccion || '';
    document.getElementById('telefono').value = data.telefono || '';
    document.getElementById('horario').value = data.horario || '';
    document.getElementById('servicios').value = data.servicios || '';
    document.getElementById('precios').value = data.precios || '';
    document.getElementById('mensaje_bienvenida').value = data.mensaje_bienvenida || '';

  } catch (error) {
    console.error('Error al cargar configuración:', error);
  }
}

async function guardarConfig() {
  const body = {
    nombre: document.getElementById('nombre').value,
    descripcion: document.getElementById('descripcion').value,
    direccion: document.getElementById('direccion').value,
    telefono: document.getElementById('telefono').value,
    horario: document.getElementById('horario').value,
    servicios: document.getElementById('servicios').value,
    precios: document.getElementById('precios').value,
    mensaje_bienvenida: document.getElementById('mensaje_bienvenida').value
  };

  try {
    const response = await fetch('/api/admin/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (data.ok) {
      const alerta = document.getElementById('alerta');
      alerta.classList.add('visible');
      setTimeout(() => alerta.classList.remove('visible'), 3000);
    }

  } catch (error) {
    console.error('Error al guardar:', error);
  }
}

cargarConfig();