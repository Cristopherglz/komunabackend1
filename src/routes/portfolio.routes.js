const express = require('express');
const router = express.Router();
const portfolioController = require('../controllers/portfolio.controller');
const { authenticate } = require('../middleware/auth.middleware');

// GET /api/portfolio - Obtener todos los proyectos (público)
router.get('/', portfolioController.getAll);

// GET /api/portfolio/category/:category - Obtener proyectos por categoría (público)
router.get('/category/:category', portfolioController.getByCategory);

// GET /api/portfolio/:id - Obtener un proyecto por ID (público)
router.get('/:id', portfolioController.getById);

// POST /api/portfolio - Crear un proyecto (protegido)
router.post('/', authenticate, portfolioController.create);

// PUT /api/portfolio/:id - Actualizar un proyecto (protegido)
router.put('/:id', authenticate, portfolioController.update);

// DELETE /api/portfolio/:id - Eliminar un proyecto (protegido)
router.delete('/:id', authenticate, portfolioController.remove);

module.exports = router;
