const express = require('express');
const app = express();
const path = require('path');

const destinos = require('./data/destinos.json');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.get('/', (req, res) => {
  res.render('inicio');
});

app.get('/destinos', (req, res) => {
  res.render('destinos', { destinos });
});

app.get('/contacto', (req, res) => {
  res.render('contacto', { destinos });
});

app.post('/reservar', (req, res) => {
  const { nombre } = req.body;
  res.render('gracias', { nombre });
});

app.listen(3001, () => {
  console.log("🔥 http://localhost:3001");
});