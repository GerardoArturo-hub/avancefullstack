async function crearUsuario() {
  const nombre = document.getElementById('uNombre').value.trim();
  const correo = document.getElementById('uCorreo').value.trim();
  const password = document.getElementById('uPass').value.trim();

  if (!nombre || !correo || !password) {
    alert('Por favor, llena todos los campos.');
    return;
  }

  const form = new FormData();
  form.append('nombre', nombre);
  form.append('correo', correo);
  form.append('password', password);

  try {
    const res = await fetch('http://localhost/avance_proyecto/backend/guardar.php', {
      method: 'POST',
      body: form
    });
    const texto = await res.text();
    if (texto.includes('guardado')) {
      alert('¡Usuario registrado exitosamente!');
      mostrarLogin();
    } else {
      alert('No se pudo registrar: ' + texto);
    }
  } catch (e) {
    alert('Error de conexión con el servidor.');
  }
}

async function login() {
  const correo = document.getElementById('lCorreo').value;
  const password = document.getElementById('lPass').value;

  const form = new FormData();
  form.append('login_correo', correo);
  form.append('login_password', password);

  const res = await fetch('http://localhost/avance_proyecto/backend/guardar.php', {
    method: 'POST',
    body: form
  });

  const texto = await res.text();
  if (texto === 'OK') {
    alert('Login exitoso');
    window.location.href = '../frontend/almacen.html';
  } else {
    alert('Login incorrecto');
  }
}
