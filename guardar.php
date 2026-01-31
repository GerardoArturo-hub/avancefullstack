<?php
$conn = new mysqli("localhost", "root", "", "empresa");

if ($conn->connect_error) {
  die("Error conexión");
}


// --- LOGIN SOLO ADMIN ---
if (isset($_POST['login_correo']) && isset($_POST['login_password'])) {
  $correo = $_POST['login_correo'];
  $password = $_POST['login_password'];
  $sql = "SELECT * FROM usuarios WHERE correo='$correo' AND password='$password' AND rol='admin'";
  $result = $conn->query($sql);
  if ($result && $result->num_rows > 0) {
    echo "OK";
  } else {
    echo "Login incorrecto";
  }
  $conn->close();
  exit;
}

// --- LISTAR PRODUCTOS ---
if (isset($_GET['productos'])) {
  $sql = "SELECT * FROM productos";
  $result = $conn->query($sql);
  $productos = array();
  while ($row = $result->fetch_assoc()) {
    $productos[] = $row;
  }
  echo json_encode($productos);
  $conn->close();
  exit;
}

// --- AGREGAR PRODUCTO ---
if (isset($_POST['producto_nombre']) && isset($_POST['producto_precio']) && isset($_POST['producto_icono'])) {
  $nombre = $_POST['producto_nombre'];
  $precio = $_POST['producto_precio'];
  $icono = $_POST['producto_icono'];
  $cantidad = isset($_POST['producto_cantidad']) ? intval($_POST['producto_cantidad']) : 0;
  $sql = "INSERT INTO productos (nombre, precio, icono, cantidad) VALUES ('$nombre', '$precio', '$icono', $cantidad)";
  if ($conn->query($sql) === TRUE) {
    echo "Producto agregado";
  } else {
    echo "Error al agregar producto: " . $conn->error;
  }
  $conn->close();
  exit;
}

// --- ELIMINAR PRODUCTO ---
if (isset($_POST['eliminar_producto'])) {
  $id = intval($_POST['eliminar_producto']);
  $sql = "DELETE FROM productos WHERE id=$id";
  if ($conn->query($sql) === TRUE) {
    echo "Producto eliminado";
  } else {
    echo "Error al eliminar producto: " . $conn->error;
  }
  $conn->close();
  exit;
}

// --- ACTUALIZAR CANTIDAD DE PRODUCTO ---
if (isset($_POST['actualizar_cantidad_id']) && isset($_POST['nueva_cantidad'])) {
  $id = intval($_POST['actualizar_cantidad_id']);
  $cantidad = intval($_POST['nueva_cantidad']);
  $sql = "UPDATE productos SET cantidad=$cantidad WHERE id=$id";
  if ($conn->query($sql) === TRUE) {
    echo "Cantidad actualizada";
  } else {
    echo "Error al actualizar cantidad: " . $conn->error;
  }
  $conn->close();
  exit;
}

// --- AGREGAR PRODUCTO ---
if (isset($_POST['producto_nombre']) && isset($_POST['producto_precio'])) {
  $nombre = $_POST['producto_nombre'];
  $precio = $_POST['producto_precio'];
  $sql = "INSERT INTO productos (nombre, precio) VALUES ('$nombre', '$precio')";
  if ($conn->query($sql) === TRUE) {
    echo "Producto agregado";
  } else {
    echo "Error al agregar producto";
  }
  $conn->close();
  exit;
}

// --- ELIMINAR PRODUCTO ---
if (isset($_POST['eliminar_producto'])) {
  $id = intval($_POST['eliminar_producto']);
  $sql = "DELETE FROM productos WHERE id=$id";
  if ($conn->query($sql) === TRUE) {
    echo "Producto eliminado";
  } else {
    echo "Error al eliminar producto";
  }
  $conn->close();
  exit;
}

// --- LISTAR USUARIOS ---
if (isset($_GET['usuarios'])) {
  $sql = "SELECT id, nombre, correo FROM usuarios";
  $result = $conn->query($sql);
  $usuarios = array();
  while ($row = $result->fetch_assoc()) {
    $usuarios[] = $row;
  }
  echo json_encode($usuarios);
  $conn->close();
  exit;
}

// --- AGREGAR USUARIO ---
if (isset($_POST['nombre']) && isset($_POST['correo']) && isset($_POST['password'])) {
  $nombre = $_POST['nombre'];
  $correo = $_POST['correo'];
  $password = $_POST['password'];
  // Si el registro viene de la gestión, siempre será usuario
  $rol = (isset($_POST['rol']) && $_POST['rol'] === 'admin') ? 'admin' : 'usuario';
  if ($nombre == '' || $correo == '' || $password == '') {
    echo "Faltan datos";
    $conn->close();
    exit;
  }
  $sql = "INSERT INTO usuarios (nombre, correo, password, rol) VALUES ('$nombre', '$correo', '$password', '$rol')";
  if ($conn->query($sql) === TRUE) {
    echo "Usuario guardado correctamente";
  } else {
    echo "Error SQL: " . $conn->error;
  }
  $conn->close();
  exit;
}

// --- ELIMINAR USUARIO (NO ADMINS) ---
if (isset($_POST['eliminar_usuario'])) {
  $id = intval($_POST['eliminar_usuario']);
  // Verifica que no sea admin
  $sql = "SELECT rol FROM usuarios WHERE id=$id";
  $result = $conn->query($sql);
  if ($result && $row = $result->fetch_assoc()) {
    if ($row['rol'] === 'admin') {
      echo "No se puede eliminar un admin";
      $conn->close();
      exit;
    }
  }
  $sql = "DELETE FROM usuarios WHERE id=$id";
  if ($conn->query($sql) === TRUE) {
    echo "Usuario eliminado";
  } else {
    echo "Error al eliminar usuario: " . $conn->error;
  }
  $conn->close();
  exit;
}

$conn->close();
?>
