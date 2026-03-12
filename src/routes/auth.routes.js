const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth.middleware');

// POST /api/auth/login - Login de administrador
router.post('/login', authController.login);

// GET /api/auth/me - Obtener información del usuario actual (protegido)
router.get('/me', authenticate, authController.me);

// POST /api/auth/change-password - Cambiar contraseña (protegido)
router.post('/change-password', authenticate, authController.changePassword);

module.exports = router;
