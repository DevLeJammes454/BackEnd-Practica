const express = require('express');
const app = express();
const port = 3002;

// Define una ruta GET para la raíz ('/')
app.get('/', (req, res) => {
  const { name, lastName } = req.query;
  res.send(`Hola ${name} ${lastName}`);
});

// Inicia el servidor y lo pone a escuchar en el puerto especificado
app.listen(port, () => {
  console.log(`Servidor de Express escuchando en http://localhost:${port}`);
});

// ir a la siguiente url http://localhost:3002/?name=Jaime&lastName=leon