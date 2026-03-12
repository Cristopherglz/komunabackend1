const express = require('express');
const router = express.Router();
const servicesController = require('../controllers/services.controller');
const { authenticate } = require('../middleware/auth.middleware');

// GET /api/services - Obtener todos los servicios (público)
router.get('/', servicesController.getAll);

// GET /api/services/:id - Obtener un servicio por ID (público)
router.get('/:id', servicesController.getById);

// POST /api/services - Crear un servicio (protegido)
router.post('/', authenticate, servicesController.create);

// PUT /api/services/:id - Actualizar un servicio (protegido)
router.put('/:id', authenticate, servicesController.update);

// DELETE /api/services/:id - Eliminar un servicio (protegido)
router.delete('/:id', authenticate, servicesController.remove);

module.exports = router;
