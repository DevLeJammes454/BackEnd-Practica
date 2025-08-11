const express = require('express');
const fs = require('fs').promises; // Usamos la versión de promesas de fs
const path = require('path');

const app = express();
const port = 3002;
const usersFilePath = path.join(__dirname, 'users.json');

// Middleware para parsear el body de las solicitudes como JSON
app.use(express.json());

// --- Rutas para /users ---

// Ruta GET para /users
app.get('/users', async (req, res) => {
  try {
    const data = await fs.readFile(usersFilePath, 'utf8');
    const users = JSON.parse(data);
    res.json(users);
  } catch (error) {
    res.status(500).send('Error al leer el archivo de usuarios');
  }
});

// Ruta GET para /users/:id
app.get('/users/:id', async (req, res) => {
  try {
    const data = await fs.readFile(usersFilePath, 'utf8');
    const users = JSON.parse(data);
    const userId = parseInt(req.params.id, 10);
    const user = users.find(u => u.id === userId);

    if (user) {
      res.json(user);
    } else {
      res.status(404).send('Usuario no encontrado');
    }
  } catch (error) {
    res.status(500).send('Error al leer el archivo de usuarios');
  }
});

// Ruta POST para /users
app.post('/users', async (req, res) => {
  try {
    const data = await fs.readFile(usersFilePath, 'utf8');
    const users = JSON.parse(data);
    const newUser = req.body;

    // Asignamos un nuevo ID autoincremental
    const maxId = users.reduce((max, user) => (user.id > max ? user.id : max), 0);
    newUser.id = maxId + 1;

    users.push(newUser);

    await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2));

    res.status(201).json(newUser);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al guardar el usuario');
  }
});

// Ruta PUT para /users/:id
app.put('/users/:id', async (req, res) => {
  try {
    const data = await fs.readFile(usersFilePath, 'utf8');
    let users = JSON.parse(data);
    const userId = parseInt(req.params.id, 10);
    const updatedData = req.body;

    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      return res.status(404).send('Usuario no encontrado para actualizar');
    }

    // Actualiza el usuario, asegurando que el ID no cambie
    const updatedUser = { ...users[userIndex], ...updatedData, id: userId };
    users[userIndex] = updatedUser;

    await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2));
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).send('Error al actualizar el usuario');
  }
});

// Ruta DELETE para /users/:id
app.delete('/users/:id', async (req, res) => {
  try {
    const data = await fs.readFile(usersFilePath, 'utf8');
    let users = JSON.parse(data);
    const userId = parseInt(req.params.id, 10);

    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      return res.status(404).send('Usuario no encontrado');
    }

    users.splice(userIndex, 1); // Elimina el usuario del array

    await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2));

    res.status(200).send(`Usuario con id ${userId} ha sido eliminado.`);
  } catch (error) {
    res.status(500).send('Error al eliminar el usuario');
  }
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