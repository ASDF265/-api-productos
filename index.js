// Importar Express
const express = require('express');

// Crear la aplicación
const app = express();

// Definir el puerto del servidor
const PORT = 3000;

// Middleware para procesar datos JSON
app.use(express.json());
// Importar las rutas de productos
const rutasProductos = require('./routes');

// Configurar la ruta principal de productos
app.use('/productos', rutasProductos);
// Iniciar el servidor

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});