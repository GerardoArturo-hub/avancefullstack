// --- Productos ---
async function cargarProductos() {
  const res = await fetch('../backend/guardar.php?productos=1');
  const productos = await res.json();
  const grid = document.getElementById('productosGrid');
  grid.innerHTML = '';
  // Ordenar productos por nombre para mantener el orden visual
  productos.sort((a, b) => a.nombre.localeCompare(b.nombre));
  productos.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.alignItems = 'center';
    card.style.justifyContent = 'center';
    card.style.minWidth = '160px';
    card.style.maxWidth = '180px';
    card.style.margin = '0 auto';
    card.innerHTML = `
      <img src="../assets/icons/${p.icono}" alt="${p.nombre}" style="width:64px;height:64px;object-fit:contain;">
      <div class="nombre" style="margin:10px 0 6px 0;font-size:1.1em;font-weight:bold;">${p.nombre}</div>
      <div class="acciones" style="display:flex;align-items:center;gap:10px;margin:10px 0 6px 0;">
        <button style="font-size:1.3em;width:32px;height:32px;" onclick="actualizarCantidad(${p.id}, ${p.cantidad - 1})">-</button>
        <span style="min-width:32px;display:inline-block;text-align:center;font-size:1.2em;">${p.cantidad}</span>
        <button style="font-size:1.3em;width:32px;height:32px;" onclick="actualizarCantidad(${p.id}, ${p.cantidad + 1})">+</button>
      </div>
    `;
    grid.appendChild(card);
  });
  // Centrar los cuadros y limitar a 6 por fila
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
  grid.style.justifyItems = 'center';
  grid.style.gap = '32px';
}

async function agregarProducto() {
  const nombre = document.getElementById('nuevoNombre').value;
  const precio = document.getElementById('nuevoPrecio').value;
  const icono = document.getElementById('nuevoIcono').value;
  const form = new FormData();
  form.append('producto_nombre', nombre);
  form.append('producto_precio', precio);
  form.append('producto_icono', icono);
  form.append('producto_cantidad', 0);
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  alert(await res.text());
  cargarProductos();
}

async function eliminarProducto(id) {
  const form = new FormData();
  form.append('eliminar_producto', id);
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  alert(await res.text());
  cargarProductos();
}

async function actualizarCantidad(id, nuevaCantidad) {
  if (nuevaCantidad < 0) return;
  const form = new FormData();
  form.append('actualizar_cantidad_id', id);
  form.append('nueva_cantidad', nuevaCantidad);
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  // Opcional: alert(await res.text());
  cargarProductos();
}

// --- Usuarios ---
async function cargarUsuarios() {
  const res = await fetch('../backend/guardar.php?usuarios=1');
  const usuarios = await res.json();
  const usuariosTable = document.getElementById('usuariosTable');
  let html = `<table><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Eliminar</th></tr></thead><tbody>`;
  usuarios.forEach(u => {
    html += `<tr><td>${u.nombre}</td><td>${u.correo}</td><td>${u.rol === 'admin' ? 'Empleado' : 'Cliente'}</td><td>`;
    if (u.rol !== 'admin') {
      html += `<button onclick="eliminarUsuario(${u.id})">Eliminar</button>`;
    } else {
      html += `<span style='color:#aaa'>No permitido</span>`;
    }
    html += `</td></tr>`;
  });
  html += `</tbody></table>`;
  usuariosTable.innerHTML = html;
}

async function agregarUsuario() {
  const nombre = document.getElementById('nuevoUNombre').value;
  const correo = document.getElementById('nuevoUCorreo').value;
  const password = document.getElementById('nuevoUPass').value;
  const form = new FormData();
  form.append('nombre', nombre);
  form.append('correo', correo);
  form.append('password', password);
  // No se envía rol, siempre será usuario
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  alert(await res.text());
  cargarUsuarios();
}

async function eliminarUsuario(id) {
  const form = new FormData();
  form.append('eliminar_usuario', id);
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  alert(await res.text());
  cargarUsuarios();
}


// --- Notificaciones visuales (toast) ---
function showToast(msg, color = '#b80000') {
  let toast = document.getElementById('toastMsg');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastMsg';
    toast.style.position = 'fixed';
    toast.style.bottom = '32px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.background = color;
    toast.style.color = '#fff';
    toast.style.padding = '14px 32px';
    toast.style.borderRadius = '8px';
    toast.style.fontSize = '1.1em';
    toast.style.zIndex = 9999;
    toast.style.boxShadow = '0 2px 12px rgba(184,0,0,0.12)';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.display = 'block';
  setTimeout(() => { toast.style.display = 'none'; }, 2000);
}

// --- Reemplazar alertas por showToast ---
// ...existing code...

// --- Productos ---
// ...existing code...
async function agregarProducto() {
  const nombre = document.getElementById('nuevoNombre').value;
  const precio = document.getElementById('nuevoPrecio').value;
  const icono = document.getElementById('nuevoIcono').value;
  const form = new FormData();
  form.append('producto_nombre', nombre);
  form.append('producto_precio', precio);
  form.append('producto_icono', icono);
  form.append('producto_cantidad', 0);
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  showToast(await res.text());
  cargarProductos();
}

async function eliminarProducto(id) {
  const form = new FormData();
  form.append('eliminar_producto', id);
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  showToast(await res.text());
  cargarProductos();
}

// --- Usuarios ---
async function agregarUsuario() {
  const nombre = document.getElementById('nuevoUNombre').value;
  const correo = document.getElementById('nuevoUCorreo').value;
  const password = document.getElementById('nuevoUPass').value;
  const form = new FormData();
  form.append('nombre', nombre);
  form.append('correo', correo);
  form.append('password', password);
  // No se envía rol, siempre será usuario
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  showToast(await res.text());
  cargarUsuarios();
}

async function eliminarUsuario(id) {
  const form = new FormData();
  form.append('eliminar_usuario', id);
  const res = await fetch('../backend/guardar.php', { method: 'POST', body: form });
  showToast(await res.text());
  cargarUsuarios();
}

document.addEventListener('DOMContentLoaded', () => {
  cargarProductos();
  cargarUsuarios();
});

// --- Recomendaciones de seguridad y buenas prácticas ---
// 1. Usar contraseñas hasheadas en el backend (bcrypt o password_hash en PHP).
// 2. Validar y sanitizar todos los datos recibidos en el backend.
// 3. Usar sesiones o JWT para proteger rutas y evitar acceso no autorizado.
// 4. Usar consultas preparadas (prepared statements) en PHP para evitar SQL Injection.
// 5. Validar formularios en frontend antes de enviar datos.
// 6. Separar la lógica JS en módulos para mejor mantenimiento.
