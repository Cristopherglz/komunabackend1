const { z } = require('zod');
const prisma = require('../config/database');

// Validación de redes sociales
const socialLinkSchema = z.object({
  platform: z.string().min(1, 'La plataforma es requerida'),
  url: z.string().url('URL inválida'),
  order: z.number().optional()
});

/**
 * Obtener todas las redes sociales
 */
const getSocialLinks = async (req, res) => {
  try {
    const links = await prisma.socialLink.findMany({
      orderBy: { order: 'asc' }
    });

    return res.json({
      success: true,
      data: links
    });
  } catch (error) {
    console.error('Error al obtener redes sociales:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Actualizar redes sociales
 */
const updateSocialLinks = async (req, res) => {
  try {
    const { links } = req.body;

    if (!Array.isArray(links)) {
      return res.status(400).json({
        success: false,
        message: 'Se esperaba un array de enlaces'
      });
    }

    // Validar cada enlace
    for (const link of links) {
      socialLinkSchema.parse(link);
    }

    // Actualizar o crear cada enlace
    const results = await Promise.all(
      links.map(async (link) => {
        return prisma.socialLink.upsert({
          where: { platform: link.platform },
          update: { url: link.url, order: link.order },
          create: link
        });
      })
    );

    return res.json({
      success: true,
      message: 'Redes sociales actualizadas',
      data: results
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Datos inválidos',
        errors: error.errors
      });
    }

    console.error('Error al actualizar redes sociales:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener contenido del sitio
 */
const getSiteContent = async (req, res) => {
  try {
    const { section } = req.params;

    const content = await prisma.siteContent.findUnique({
      where: { section }
    });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    return res.json({
      success: true,
      data: {
        section: content.section,
        content: JSON.parse(content.content),
        updatedAt: content.updatedAt
      }
    });
  } catch (error) {
    console.error('Error al obtener contenido:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener todo el contenido del sitio
 */
const getAllSiteContent = async (req, res) => {
  try {
    const contents = await prisma.siteContent.findMany();

    const formatted = contents.map(item => ({
      section: item.section,
      content: JSON.parse(item.content),
      updatedAt: item.updatedAt
    }));

    return res.json({
      success: true,
      data: formatted
    });
  } catch (error) {
    console.error('Error al obtener contenido:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Actualizar contenido del sitio
 */
const updateSiteContent = async (req, res) => {
  try {
    const { section } = req.params;
    const { content } = req.body;

    if (!content || typeof content !== 'object') {
      return res.status(400).json({
        success: false,
        message: 'El contenido debe ser un objeto válido'
      });
    }

    const updated = await prisma.siteContent.upsert({
      where: { section },
      update: { content: JSON.stringify(content) },
      create: {
        section,
        content: JSON.stringify(content)
      }
    });

    return res.json({
      success: true,
      message: 'Contenido actualizado correctamente',
      data: {
        section: updated.section,
        content: JSON.parse(updated.content),
        updatedAt: updated.updatedAt
      }
    });
  } catch (error) {
    console.error('Error al actualizar contenido:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Obtener configuración general
 */
const getConfig = async (req, res) => {
  try {
    const configs = await prisma.siteConfig.findMany();
    
    const result = {};
    configs.forEach(config => {
      try {
        result[config.key] = JSON.parse(config.value);
      } catch {
        result[config.key] = config.value;
      }
    });

    return res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error al obtener configuración:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

/**
 * Actualizar configuración
 */
const updateConfig = async (req, res) => {
  try {
    const { key, value } = req.body;

    if (!key) {
      return res.status(400).json({
        success: false,
        message: 'La clave es requerida'
      });
    }

    const updated = await prisma.siteConfig.upsert({
      where: { key },
      update: { value: JSON.stringify(value) },
      create: {
        key,
        value: JSON.stringify(value)
      }
    });

    return res.json({
      success: true,
      message: 'Configuración actualizada',
      data: {
        key: updated.key,
        value: JSON.parse(updated.value)
      }
    });
  } catch (error) {
    console.error('Error al actualizar configuración:', error);
    return res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

module.exports = {
  getSocialLinks,
  updateSocialLinks,
  getSiteContent,
  getAllSiteContent,
  updateSiteContent,
  getConfig,
  updateConfig
};
