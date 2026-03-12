const express = require('express');
const router = express.Router();
const configController = require('../controllers/config.controller');
const { authenticate } = require('../middleware/auth.middleware');

// GET /api/config/social - Obtener redes sociales (público)
router.get('/social', configController.getSocialLinks);

// PUT /api/config/social - Actualizar redes sociales (protegido)
router.put('/social', authenticate, configController.updateSocialLinks);

// GET /api/config/content - Obtener todo el contenido del sitio (público)
router.get('/content', configController.getAllSiteContent);

// GET /api/config/content/:section - Obtener contenido de una sección (público)
router.get('/content/:section', configController.getSiteContent);

// PUT /api/config/content/:section - Actualizar contenido de una sección (protegido)
router.put('/content/:section', authenticate, configController.updateSiteContent);

// GET /api/config/settings - Obtener configuración general (público)
router.get('/settings', configController.getConfig);

// PUT /api/config/settings - Actualizar configuración (protegido)
router.put('/settings', authenticate, configController.updateConfig);

module.exports = router;
