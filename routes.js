// Importar Express
const express = require('express');

// Crear el enrutador
const router = express.Router();

// Importar el array de productos
const productos = require('./data');

// GET: Listar todos los productos
router.get('/', (req, res) => {
    res.status(200).json(productos);
});
// POST: Crear un nuevo producto
router.post('/', (req, res) => {

 const { nombre, precio, categoria } = req.body || {};

if (
    typeof nombre !== 'string' ||
    nombre.trim() === '' ||
    typeof precio !== 'number' ||
    !Number.isFinite(precio) ||
    precio <= 0 ||
    typeof categoria !== 'string' ||
    categoria.trim() === ''
) 
{
    return res.status(400).json({
        mensaje: "Datos del producto inválidos"
    });
}   
    const nuevoProducto = {
        id: Math.max(0, ...productos.map(p => p.id)) + 1,
        nombre,
        precio,
        categoria
    };

    productos.push(nuevoProducto);

    res.status(201).json(nuevoProducto);
});
// PUT: Actualizar un producto existente
router.put('/:id', (req, res) => {

    const id = Number(req.params.id);

    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    const { nombre, precio, categoria } = req.body || {};

    if (
        typeof nombre !== 'string' ||
        nombre.trim() === '' ||
        typeof precio !== 'number' ||
        !Number.isFinite(precio) ||
        precio <= 0 ||
        typeof categoria !== 'string' ||
        categoria.trim() === ''
    ) {
        return res.status(400).json({
            mensaje: "Datos del producto inválidos"
        });
    }

    producto.nombre = nombre;
    producto.precio = precio;
    producto.categoria = categoria;

    res.status(200).json(producto);
});

// DELETE: Eliminar un producto existente
router.delete('/:id', (req, res) => {

    const id = Number(req.params.id);

    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    productos.splice(indice, 1);

    res.status(200).json({
        mensaje: "Producto eliminado correctamente"
    });
});

// Exportar las rutas
module.exports = router;