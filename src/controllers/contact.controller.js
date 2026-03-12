const { z } = require('zod');
const prisma = require('../config/database');

// Validación de mensaje de contacto
const contactSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'El asunto es requerido'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres')
});

/**
 * Enviar mensaje de contacto
 */
const sendMessage = async (req, res) => {
  try {
    const data = contactSchema.parse(req.body);

    const message = await prisma.contactMessage.create({
      data
    });

    return res.status(201).json({
      success: true,
      message: 'Mensaje enviado correctamente',
      data: message
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Datos inválidos',
        errors: error.errors
      });
    }

    console.error('Error al enviar mensaje:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener todos los mensajes (admin)
 */
const getAllMessages = async (req, res) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: messages
    });
  } catch (error) {
    console.error('Error al obtener mensajes:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener mensajes no leídos (admin)
 */
const getUnreadMessages = async (req, res) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      where: { isRead: false },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: messages
    });
  } catch (error) {
    console.error('Error al obtener mensajes:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Marcar mensaje como leído (admin)
 */
const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { isRead: true }
    });

    return res.json({
      success: true,
      message: 'Mensaje marcado como leído',
      data: message
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Mensaje no encontrado'
      });
    }

    console.error('Error al marcar mensaje:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Eliminar mensaje (admin)
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.contactMessage.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Mensaje eliminado correctamente'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Mensaje no encontrado'
      });
    }

    console.error('Error al eliminar mensaje:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

module.exports = {
  sendMessage,
  getAllMessages,
  getUnreadMessages,
  markAsRead,
  remove
};
