require('dotenv').config();

const express = require('express');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// CONEXIÓN MYSQL
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error('Error MySQL:', err);
    return;
  }
  console.log('MySQL conectado');
});

// LOGIN
app.post('/login', (req, res) => {
  const { correo, password } = req.body;

  db.query(
    "SELECT * FROM usuarios WHERE correo=? AND password=?",
    [correo, password],
    (err, result) => {
      if (err) return res.status(500).send('Error BD');

      if (result.length > 0) {
        const token = jwt.sign(
          { id: result[0].id },
          process.env.JWT_SECRET,
          { expiresIn: '1h' }
        );
        res.json({ token });
      } else {
        res.status(401).send('Credenciales incorrectas');
      }
    }
  );
});

// MIDDLEWARE JWT
function verificarToken(req, res, next) {
  const header = req.headers['authorization'];
  if (!header) return res.status(401).send('Acceso denegado');

  const token = header.split(' ')[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).send('Token inválido');
    req.usuario = decoded;
    next();
  });
}

// PRODUCTOS
app.get('/productos', verificarToken, (req, res) => {
  db.query("SELECT * FROM productos", (err, result) => {
    if (err) return res.status(500).send('Error BD');
    res.json(result);
  });
});

app.post('/productos', verificarToken, (req, res) => {
  const { nombre, precio } = req.body;

  db.query(
    "INSERT INTO productos (nombre, precio) VALUES (?,?)",
    [nombre, precio],
    (err) => {
      if (err) return res.status(500).send('Error BD');
      res.send('Producto agregado');
    }
  );
});

app.delete('/productos/:id', verificarToken, (req, res) => {
  db.query(
    "DELETE FROM productos WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send('Error BD');
      res.send('Producto eliminado');
    }
  );
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});
