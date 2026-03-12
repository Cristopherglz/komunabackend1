const express = require('express');
const router = express.Router();
const productsController = require('../controllers/products.controller');
const { authenticate } = require('../middleware/auth.middleware');

// GET /api/products - Obtener todos los productos (público)
router.get('/', productsController.getAll);

// GET /api/products/category/:category - Obtener productos por categoría (público)
router.get('/category/:category', productsController.getByCategory);

// GET /api/products/:id - Obtener un producto por ID (público)
router.get('/:id', productsController.getById);

// POST /api/products - Crear un producto (protegido)
router.post('/', authenticate, productsController.create);

// PUT /api/products/:id - Actualizar un producto (protegido)
router.put('/:id', authenticate, productsController.update);

// DELETE /api/products/:id - Eliminar un producto (protegido)
router.delete('/:id', authenticate, productsController.remove);

module.exports = router;
