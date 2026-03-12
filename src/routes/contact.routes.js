const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contact.controller');
const { authenticate } = require('../middleware/auth.middleware');

// POST /api/contact - Enviar mensaje de contacto (público)
router.post('/', contactController.sendMessage);

// GET /api/contact/messages - Obtener todos los mensajes (protegido)
router.get('/messages', authenticate, contactController.getAllMessages);

// GET /api/contact/messages/unread - Obtener mensajes no leídos (protegido)
router.get('/messages/unread', authenticate, contactController.getUnreadMessages);

// PUT /api/contact/messages/:id/read - Marcar mensaje como leído (protegido)
router.put('/messages/:id/read', authenticate, contactController.markAsRead);

// DELETE /api/contact/messages/:id - Eliminar mensaje (protegido)
router.delete('/messages/:id', authenticate, contactController.remove);

module.exports = router;
