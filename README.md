# 🎨 Komuna Backend API

Backend completo para **Komuna Estudio de Diseño** - API RESTful construida con Node.js, Express y Prisma para PostgreSQL.

## 🚀 Características

- ✅ **Autenticación JWT** segura
- ✅ **CRUD completo** para servicios, equipo, portfolio y productos
- ✅ **Gestión de contenido** del sitio
- ✅ **Formulario de contacto** con almacenamiento
- ✅ **Rate limiting** y seguridad con Helmet
- ✅ **Validación** de datos con Zod
- ✅ **Listo para Railway** y despliegue en la nube

## 📁 Estructura del Proyecto

```
komuna-backend/
├── prisma/
│   ├── schema.prisma      # Esquema de la base de datos
│   └── seed.js            # Datos iniciales
├── src/
│   ├── config/
│   │   └── database.js    # Configuración de Prisma
│   ├── controllers/       # Lógica de negocio
│   ├── middleware/        # Middlewares (auth, etc.)
│   ├── routes/            # Definición de rutas
│   └── utils/             # Utilidades (JWT)
├── server.js              # Punto de entrada
├── package.json
└── .env.example           # Variables de entorno
```

## 🛠️ Instalación Local

### 1. Clonar y entrar al directorio

```bash
cd komuna-backend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env
# Editar .env con tus credenciales
```

### 4. Configurar base de datos

```bash
# Generar cliente Prisma
npm run db:generate

# Crear migraciones
npm run db:migrate

# (Opcional) Cargar datos iniciales
npm run db:seed
```

### 5. Iniciar servidor

```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 🚂 Despliegue en Railway

### 1. Crear proyecto en Railway

1. Ve a [Railway](https://railway.app) y crea un nuevo proyecto
2. Selecciona "Deploy from GitHub repo"
3. Conecta tu repositorio

### 2. Agregar PostgreSQL

1. En tu proyecto de Railway, haz clic en "New"
2. Selecciona "Database" → "Add PostgreSQL"
3. Railway generará automáticamente `DATABASE_URL`

### 3. Configurar variables de entorno

En Railway → Variables, agrega:

```
JWT_SECRET=tu_jwt_secret_seguro_aqui
ADMIN_USERNAME=admin
ADMIN_PASSWORD=komuna2024
FRONTEND_URL=https://tu-frontend.vercel.app
NODE_ENV=production
```

### 4. Configurar comando de inicio

En Railway → Settings → Start Command:

```bash
npm start
```

### 5. Deploy

Railway desplegará automáticamente tu backend.

## 📚 Endpoints de la API

### 🔐 Autenticación

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/login` | Login de admin | ❌ |
| GET | `/api/auth/me` | Info del usuario | ✅ |
| POST | `/api/auth/change-password` | Cambiar contraseña | ✅ |

### 🛠️ Servicios

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/services` | Listar servicios | ❌ |
| GET | `/api/services/:id` | Obtener servicio | ❌ |
| POST | `/api/services` | Crear servicio | ✅ |
| PUT | `/api/services/:id` | Actualizar servicio | ✅ |
| DELETE | `/api/services/:id` | Eliminar servicio | ✅ |

### 👥 Equipo

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/team` | Listar miembros | ❌ |
| GET | `/api/team/:id` | Obtener miembro | ❌ |
| POST | `/api/team` | Crear miembro | ✅ |
| PUT | `/api/team/:id` | Actualizar miembro | ✅ |
| DELETE | `/api/team/:id` | Eliminar miembro | ✅ |

### 🎨 Portfolio

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/portfolio` | Listar proyectos | ❌ |
| GET | `/api/portfolio/category/:category` | Filtrar por categoría | ❌ |
| GET | `/api/portfolio/:id` | Obtener proyecto | ❌ |
| POST | `/api/portfolio` | Crear proyecto | ✅ |
| PUT | `/api/portfolio/:id` | Actualizar proyecto | ✅ |
| DELETE | `/api/portfolio/:id` | Eliminar proyecto | ✅ |

### 🛍️ Productos (Kioskito)

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | Listar productos | ❌ |
| GET | `/api/products/category/:category` | Filtrar por categoría | ❌ |
| GET | `/api/products/:id` | Obtener producto | ❌ |
| POST | `/api/products` | Crear producto | ✅ |
| PUT | `/api/products/:id` | Actualizar producto | ✅ |
| DELETE | `/api/products/:id` | Eliminar producto | ✅ |

### ⚙️ Configuración

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/config/social` | Redes sociales | ❌ |
| PUT | `/api/config/social` | Actualizar redes | ✅ |
| GET | `/api/config/content` | Todo el contenido | ❌ |
| GET | `/api/config/content/:section` | Contenido de sección | ❌ |
| PUT | `/api/config/content/:section` | Actualizar contenido | ✅ |
| GET | `/api/config/settings` | Configuración general | ❌ |
| PUT | `/api/config/settings` | Actualizar settings | ✅ |

### 📧 Contacto

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/api/contact` | Enviar mensaje | ❌ |
| GET | `/api/contact/messages` | Ver mensajes | ✅ |
| GET | `/api/contact/messages/unread` | Mensajes no leídos | ✅ |
| PUT | `/api/contact/messages/:id/read` | Marcar como leído | ✅ |
| DELETE | `/api/contact/messages/:id` | Eliminar mensaje | ✅ |

## 🔑 Credenciales por Defecto

```
Usuario: admin
Contraseña: komuna2024
```

## 📝 Variables de Entorno

| Variable | Descripción | Requerido |
|----------|-------------|-----------|
| `PORT` | Puerto del servidor | No (default: 3000) |
| `DATABASE_URL` | URL de PostgreSQL | ✅ Sí |
| `JWT_SECRET` | Secret para JWT | ✅ Sí |
| `FRONTEND_URL` | URL del frontend (CORS) | No |
| `NODE_ENV` | Entorno (development/production) | No |
| `ADMIN_USERNAME` | Usuario admin por defecto | No |
| `ADMIN_PASSWORD` | Contraseña admin por defecto | No |

## 🧪 Scripts Disponibles

```bash
npm start          # Iniciar servidor
npm run dev        # Iniciar con nodemon (desarrollo)
npm run db:generate    # Generar cliente Prisma
npm run db:migrate     # Crear/actualizar migraciones
npm run db:deploy      # Deploy migraciones (producción)
npm run db:studio      # Abrir Prisma Studio
npm run db:seed        # Cargar datos iniciales
```

## 📄 Licencia

MIT - Komuna Creativa
