const { z } = require('zod');
const prisma = require('../config/database');

// Validación de miembro del equipo
const teamMemberSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  role: z.string().min(1, 'El rol es requerido'),
  specialty: z.string().min(1, 'La especialidad es requerida'),
  description: z.string().min(1, 'La descripción es requerida'),
  image: z.string().optional(),
  order: z.number().optional(),
  isActive: z.boolean().optional()
});

/**
 * Obtener todos los miembros del equipo
 */
const getAll = async (req, res) => {
  try {
    const members = await prisma.teamMember.findMany({
      orderBy: { order: 'asc' }
    });

    return res.json({
      success: true,
      data: members
    });
  } catch (error) {
    console.error('Error al obtener miembros del equipo:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener un miembro por ID
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;

    const member = await prisma.teamMember.findUnique({
      where: { id }
    });

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Miembro no encontrado'
      });
    }

    return res.json({
      success: true,
      data: member
    });
  } catch (error) {
    console.error('Error al obtener miembro:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Crear un nuevo miembro
 */
const create = async (req, res) => {
  try {
    const data = teamMemberSchema.parse(req.body);

    const member = await prisma.teamMember.create({
      data
    });

    return res.status(201).json({
      success: true,
      message: 'Miembro creado correctamente',
      data: member
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Datos inválidos',
        errors: error.errors
      });
    }

    console.error('Error al crear miembro:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Actualizar un miembro
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = teamMemberSchema.partial().parse(req.body);

    const member = await prisma.teamMember.update({
      where: { id },
      data
    });

    return res.json({
      success: true,
      message: 'Miembro actualizado correctamente',
      data: member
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
        message: 'Miembro no encontrado'
      });
    }

    console.error('Error al actualizar miembro:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Eliminar un miembro
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.teamMember.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Miembro eliminado correctamente'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Miembro no encontrado'
      });
    }

    console.error('Error al eliminar miembro:', error);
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
