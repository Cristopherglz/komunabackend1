const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed...');

  // Crear admin por defecto
  const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'komuna2024', 10);
  
  await prisma.admin.upsert({
    where: { username: process.env.ADMIN_USERNAME || 'admin' },
    update: {},
    create: {
      username: process.env.ADMIN_USERNAME || 'admin',
      password: adminPassword
    }
  });
  console.log('✅ Admin creado');

  // Crear servicios por defecto
  const defaultServices = [
    {
      title: 'Diseño Gráfico',
      description: 'Creamos identidades visuales únicas que comunican la esencia de tu marca.',
      icon: 'Palette',
      features: ['Branding', 'Identidad Visual', 'Diseño Editorial', 'Packaging'],
      order: 1
    },
    {
      title: 'Ilustración',
      description: 'Arte digital y tradicional para dar vida a tus proyectos.',
      icon: 'Brush',
      features: ['Ilustración Digital', 'Vectorial', 'Concept Art', 'Murales'],
      order: 2
    },
    {
      title: 'Desarrollo Web',
      description: 'Sitios web modernos, responsivos y optimizados.',
      icon: 'Code2',
      features: ['Landing Pages', 'E-commerce', 'Web Apps', 'SEO'],
      order: 3
    },
    {
      title: 'Redes Sociales',
      description: 'Gestión profesional de tus redes sociales.',
      icon: 'Share2',
      features: ['Community Manager', 'Contenido', 'Analytics', 'Ads'],
      order: 4
    },
    {
      title: 'Marketing Digital',
      description: 'Estrategias efectivas para hacer crecer tu negocio.',
      icon: 'TrendingUp',
      features: ['SEO/SEM', 'Email Marketing', 'Estrategia', 'Analytics'],
      order: 5
    },
    {
      title: 'Producción Audiovisual',
      description: 'Videos profesionales para tu marca.',
      icon: 'Video',
      features: ['Videos Corporativos', 'Motion Graphics', 'Edición', 'Animación'],
      order: 6
    },
    {
      title: 'Producción Musical',
      description: 'Música original para tus proyectos.',
      icon: 'Music',
      features: ['Jingles', 'Sound Design', 'Postproducción', 'Voice Over'],
      order: 7
    },
    {
      title: 'Registro de Marcas',
      description: 'Protección legal para tu marca.',
      icon: 'BadgeCheck',
      features: ['Registro INPI', 'Asesoría Legal', 'Trámites', 'Consultoría'],
      order: 8
    }
  ];

  for (const service of defaultServices) {
    await prisma.service.upsert({
      where: { id: undefined },
      update: {},
      create: service
    });
  }
  console.log('✅ Servicios creados');

  // Crear enlaces sociales por defecto
  const defaultSocialLinks = [
    { platform: 'instagram', url: 'https://instagram.com/komuna', order: 1 },
    { platform: 'facebook', url: 'https://facebook.com/komuna', order: 2 },
    { platform: 'tiktok', url: 'https://tiktok.com/@komuna', order: 3 },
    { platform: 'behance', url: 'https://behance.net/komuna', order: 4 },
    { platform: 'linkedin', url: 'https://linkedin.com/company/komuna', order: 5 }
  ];

  for (const link of defaultSocialLinks) {
    await prisma.socialLink.upsert({
      where: { platform: link.platform },
      update: {},
      create: link
    });
  }
  console.log('✅ Redes sociales creadas');

  // Crear contenido del sitio por defecto
  const defaultContents = [
    {
      section: 'hero',
      content: JSON.stringify({
        title: 'Transformamos ideas en experiencias digitales',
        subtitle: 'Diseño, tecnología y creatividad al servicio de tu marca',
        ctaText: 'Conocé nuestros servicios',
        ctaLink: '#servicios'
      })
    },
    {
      section: 'about',
      content: JSON.stringify({
        title: 'Sobre KOMUNA Creativa',
        description: 'Somos un laboratorio creativo donde convergen el diseño, el arte, la tecnología y la comunicación. Nuestro equipo multidisciplinario trabaja en sinergia para ofrecer soluciones integrales.',
        areas: ['Diseño', 'Arte', 'Tecnología', 'Comunicación']
      })
    },
    {
      section: 'contact',
      content: JSON.stringify({
        address: 'Posadas, Misiones, Argentina',
        email: 'hola@komuna.ar',
        phone: '+54 376 123 4567',
        hours: 'Lunes a Viernes: 9:00 - 18:00'
      })
    }
  ];

  for (const content of defaultContents) {
    await prisma.siteContent.upsert({
      where: { section: content.section },
      update: {},
      create: content
    });
  }
  console.log('✅ Contenido del sitio creado');

  console.log('✨ Seed completado!');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
