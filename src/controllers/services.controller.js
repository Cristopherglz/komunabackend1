const { z } = require('zod');
const prisma = require('../config/database');

// Validación de servicio
const serviceSchema = z.object({
  title: z.string().min(1, 'El título es requerido'),
  description: z.string().min(1, 'La descripción es requerida'),
  icon: z.string().min(1, 'El icono es requerido'),
  features: z.array(z.string()).optional(),
  order: z.number().optional(),
  isActive: z.boolean().optional()
});

/**
 * Obtener todos los servicios
 */
const getAll = async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      orderBy: { order: 'asc' }
    });

    return res.json({
      success: true,
      data: services
    });
  } catch (error) {
    console.error('Error al obtener servicios:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener un servicio por ID
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await prisma.service.findUnique({
      where: { id }
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Servicio no encontrado'
      });
    }

    return res.json({
      success: true,
      data: service
    });
  } catch (error) {
    console.error('Error al obtener servicio:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Crear un nuevo servicio
 */
const create = async (req, res) => {
  try {
    const data = serviceSchema.parse(req.body);

    const service = await prisma.service.create({
      data
    });

    return res.status(201).json({
      success: true,
      message: 'Servicio creado correctamente',
      data: service
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Datos inválidos',
        errors: error.errors
      });
    }

    console.error('Error al crear servicio:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Actualizar un servicio
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = serviceSchema.partial().parse(req.body);

    const service = await prisma.service.update({
      where: { id },
      data
    });

    return res.json({
      success: true,
      message: 'Servicio actualizado correctamente',
      data: service
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Datos inválidos',
        errors: error.errors
      });
    }

    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Servicio no encontrado'
      });
    }

    console.error('Error al actualizar servicio:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Eliminar un servicio
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.service.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Servicio eliminado correctamente'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Servicio no encontrado'
      });
    }

    console.error('Error al eliminar servicio:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
