const express = require('express');
const router = express.Router();
const teamController = require('../controllers/team.controller');
const { authenticate } = require('../middleware/auth.middleware');

// GET /api/team - Obtener todos los miembros del equipo (público)
router.get('/', teamController.getAll);

// GET /api/team/:id - Obtener un miembro por ID (público)
router.get('/:id', teamController.getById);

// POST /api/team - Crear un miembro (protegido)
router.post('/', authenticate, teamController.create);

// PUT /api/team/:id - Actualizar un miembro (protegido)
router.put('/:id', authenticate, teamController.update);

// DELETE /api/team/:id - Eliminar un miembro (protegido)
router.delete('/:id', authenticate, teamController.remove);

module.exports = router;
