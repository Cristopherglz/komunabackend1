const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de seguridad
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // límite de 100 requests por IP
  message: {
    success: false,
    message: 'Demasiadas solicitudes, por favor intenta más tarde'
  }
});
app.use(limiter);

// Logging
app.use(morgan('dev'));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rutas
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/services', require('./src/routes/services.routes'));
app.use('/api/team', require('./src/routes/team.routes'));
app.use('/api/portfolio', require('./src/routes/portfolio.routes'));
app.use('/api/products', require('./src/routes/products.routes'));
app.use('/api/config', require('./src/routes/config.routes'));
app.use('/api/contact', require('./src/routes/contact.routes'));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Komuna Backend API'
  });
});

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    message: 'Komuna Backend API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      services: '/api/services',
      team: '/api/team',
      portfolio: '/api/portfolio',
      products: '/api/products',
      config: '/api/config',
      contact: '/api/contact'
    }
  });
});

// Error 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' 
      ? 'Error interno del servidor' 
      : err.message
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});
