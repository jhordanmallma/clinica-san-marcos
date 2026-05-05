function toggleChat() {
  const chatWindow = document.getElementById('chatWindow');
  chatWindow.classList.toggle('abierto');
}

function handleKey(event) {
  if (event.key === 'Enter') {
    enviarMensaje();
  }
}

async function enviarMensaje() {
  const input = document.getElementById('inputMensaje');
  const mensajes = document.getElementById('chatMessages');
  const texto = input.value.trim();

  if (!texto) return;

  input.value = '';

  const msgUsuario = document.createElement('div');
  msgUsuario.classList.add('mensaje', 'user');
  msgUsuario.textContent = texto;
  mensajes.appendChild(msgUsuario);

  const msgCargando = document.createElement('div');
  msgCargando.classList.add('mensaje', 'cargando');
  msgCargando.textContent = 'Escribiendo...';
  mensajes.appendChild(msgCargando);

  mensajes.scrollTop = mensajes.scrollHeight;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mensaje: texto })
    });

    const data = await response.json();

    mensajes.removeChild(msgCargando);

    const msgBot = document.createElement('div');
    msgBot.classList.add('mensaje', 'bot');
    msgBot.textContent = data.respuesta;
    mensajes.appendChild(msgBot);

  } catch (error) {
    mensajes.removeChild(msgCargando);

    const msgError = document.createElement('div');
    msgError.classList.add('mensaje', 'bot');
    msgError.textContent = 'Ocurrió un error. Intenta de nuevo.';
    mensajes.appendChild(msgError);
  }

  mensajes.scrollTop = mensajes.scrollHeight;
}