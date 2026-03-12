const { z } = require('zod');
const prisma = require('../config/database');

// Validación de item de portfolio
const portfolioItemSchema = z.object({
  title: z.string().min(1, 'El título es requerido'),
  category: z.string().min(1, 'La categoría es requerida'),
  description: z.string().min(1, 'La descripción es requerida'),
  image: z.string().min(1, 'La imagen es requerida'),
  gallery: z.array(z.string()).optional(),
  client: z.string().optional(),
  year: z.string().optional(),
  link: z.string().optional(),
  isActive: z.boolean().optional()
});

/**
 * Obtener todos los items del portfolio
 */
const getAll = async (req, res) => {
  try {
    const items = await prisma.portfolioItem.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: items
    });
  } catch (error) {
    console.error('Error al obtener portfolio:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener items por categoría
 */
const getByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const items = await prisma.portfolioItem.findMany({
      where: { category },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: items
    });
  } catch (error) {
    console.error('Error al obtener portfolio por categoría:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener un item por ID
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await prisma.portfolioItem.findUnique({
      where: { id }
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Proyecto no encontrado'
      });
    }

    return res.json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error al obtener proyecto:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Crear un nuevo item
 */
const create = async (req, res) => {
  try {
    const data = portfolioItemSchema.parse(req.body);

    const item = await prisma.portfolioItem.create({
      data
    });

    return res.status(201).json({
      success: true,
      message: 'Proyecto creado correctamente',
      data: item
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Datos inválidos',
        errors: error.errors
      });
    }

    console.error('Error al crear proyecto:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Actualizar un item
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = portfolioItemSchema.partial().parse(req.body);

    const item = await prisma.portfolioItem.update({
      where: { id },
      data
    });

    return res.json({
      success: true,
      message: 'Proyecto actualizado correctamente',
      data: item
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
        message: 'Proyecto no encontrado'
      });
    }

    console.error('Error al actualizar proyecto:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Eliminar un item
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.portfolioItem.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Proyecto eliminado correctamente'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Proyecto no encontrado'
      });
    }

    console.error('Error al eliminar proyecto:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

module.exports = {
  getAll,
  getByCategory,
  getById,
  create,
  update,
  remove
};
