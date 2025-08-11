const express = require('express');
const app = express();
const port = 3002;

// Define una ruta GET para la raíz ('/')
app.get('/', (req, res) => {
  res.send('Recibida una solicitud GET');
});

// Ruta POST
app.post('/', (req, res) => {
  res.send('Recibida una solicitud POST');
});

// Ruta PUT
app.put('/', (req, res) => {
  res.send('Recibida una solicitud PUT');
});

// Ruta DELETE
app.delete('/', (req, res) => {
  res.send('Recibida una solicitud DELETE');
});

// Ruta GET para /users
app.get('/users', (req, res) => {
  res.send('Recibida una solicitud GET en /users');
});

// Ruta POST para /users
app.post('/users', (req, res) => {
  res.send('Recibida una solicitud POST en /users');
});

// Ruta PUT para /users
app.put('/users', (req, res) => {
  res.send('Recibida una solicitud PUT en /users');
});

// Ruta DELETE para /users
app.delete('/users', (req, res) => {
  res.send('Recibida una solicitud DELETE en /users');
});

// Middleware para manejar errores 404
// Se ejecuta si ninguna de las rutas anteriores coincide.
app.use((req, res, next) => {
  res.status(404).send('Error 404: Endpoint no encontrado');
});

// Inicia el servidor y lo pone a escuchar en el puerto especificado
app.listen(port, () => {
  console.log(`Servidor de Express escuchando en http://localhost:${port}`);
});