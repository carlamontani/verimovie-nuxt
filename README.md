# 🎬 VeriFlix - Movie Management Application

WebApp para gestión de películas construida con Vue.js/Nuxt 3, que consume la API de OMDb y permite a los usuarios administrar sus películas favoritas.

[Nuxt]
[TypeScript]
[MongoDB]
[TailwindCSS]

Deploy [@web](https://verimovie-nuxt.vercel.app/)
- **Username:** `user1234`
- **Password:** `1234`
---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#️-tecnologías)
- [Prerequisitos](#-prerequisitos)
- [Instalación](#-instalación)
- [Configuración](#️-configuración)
- [Uso](#-uso)
- [Testing](#-testing)
- [Docker](#-docker)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Scripts Disponibles](#-scripts-disponibles)

---

## ✨ Características

### Funcionalidades Implementadas

- ✅ **Autenticación de usuarios** (registro y login con validaciones)
- ✅ **Listado de películas** con diseño tipo Netflix/streaming
- ✅ **Búsqueda de películas** en tiempo real
- ✅ **Detalle completo** de cada película
- ✅ **Sistema de favoritos** persistente en MongoDB
- ✅ **Diseño responsive** mobile, tablet, desktop
- ✅ **Tests unitarios y E2E**
- ✅ **Linter configurado** ESLint
- ✅ **Dockerizado** para deployment

### Características Técnicas

- Componentes reutilizables y modulares
- TypeScript para type-safety
- Arquitectura escalable con servicios
- Gestión de estado con composables
- API REST con Nuxt Server Routes
- Base de datos MongoDB Atlas
- Integración con OMDb API

---

## 🛠️ Tecnologías

### Frontend
- **Nuxt 3** - Framework Vue.js full-stack
- **Vue 3** - Framework JavaScript progresivo
- **TypeScript** - Superset tipado de JavaScript
- **Tailwind CSS** - Framework de estilos utility-first

### Backend
- **Nuxt Server Routes** - API endpoints
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB

### Testing
- **Vitest** - Framework de testing unitario
- **Playwright** - Testing E2E

### Herramientas
- **ESLint** - Linter de código
- **Docker** - Containerización
- **OMDb API** - API externa de películas

---

## 📦 Prerequisitos

- **Node.js** >= 20.x
- **npm** >= 10.x
- **MongoDB Atlas**
- **OMDb API Key**

---

## 🚀 Instalación

1. **Clonar el repositorio**
```bash
git clone <tu-repositorio>
cd movie-challenge
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear archivo `.env` en la raíz del proyecto:
```bash
cp .env.example .env
```

Editar `.env` con tus credenciales

### Obtener API Keys

**OMDb API Key:**
https://www.omdbapi.com/apikey.aspx

**MongoDB Atlas:**
1. Crear cuenta en: https://www.mongodb.com/cloud/atlas/register
2. Crear cluster gratuito (M0)
3. Configurar usuario y obtener connection string

---

## ⚙️ Configuración

### Usuario de Prueba

La aplicación incluye un usuario de prueba para desarrollo:

- **Username:** `user1234`
- **Password:** `1234`

> ⚠️ Este usuario usa localStorage y no persiste en la base de datos.

### Crear Usuario Real

Los usuarios reales deben cumplir:
- Username: 5-20 caracteres alfanuméricos
- Password: mínimo 6 caracteres con letras y números
- Los datos persisten en MongoDB

---

## 💻 Uso

### Desarrollo
```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### Producción
```bash
# Build
npm run build

# Preview
npm run preview
```

---

## 🧪 Testing

### Tests Unitarios
```bash
# Ejecutar tests
npm run test:unit

# Modo watch
npm run test
```

### Tests E2E (Playwright)
```bash
# Ejecutar tests E2E
npm run test:e2e

### Linter
```bash
# Verificar código
npm run lint

# Arreglar automáticamente
npm run lint:fix
```

---

## 🐳 Docker

La aplicación está dockerizada para facilitar el deployment.

### Archivos incluidos:
- `Dockerfile`
- `docker-compose.yml`
- `.dockerignore`

### Ejecutar con Docker Compose
```bash
# Construir y ejecutar
docker compose up --build

# En segundo plano
docker compose up -d --build

# Ver logs
docker compose logs -f

# Detener
docker compose down
```

### Ejecutar con Docker directamente
```bash
# Build
docker build -t movie-challenge .

# Run
docker run -p 3000:3000 --env-file .env movie-challenge
```

> **Nota:** Requiere Docker Desktop instalado.

---

## 📁 Estructura del Proyecto
```
movie-challenge/
├── components/           # Componentes Vue reutilizables
│   ├── LoginModal.vue
│   ├── MovieCard.vue
│   ├── Navbar.vue
│   └── SearchBar.vue
├── composables/          # Composables de Vue
│   └── useAuth.ts       # Lógica de autenticación
├── pages/               # Páginas de la aplicación
│   ├── index.vue        # Homepage con listado
│   ├── favorites/       # Página de favoritos
│   └── movie/[id].vue   # Detalle de película
├── server/              # Backend API
│   ├── api/
│   │   ├── auth/        # Endpoints de autenticación
│   │   └── favorites/   # Endpoints de favoritos
│   ├── models/          # Modelos de MongoDB
│   └── utils/           # Utilidades del servidor
├── services/            # Servicios externos
│   └── omdb.service.ts  # Integración OMDb API
├── tests/               # Tests
│   ├── e2e/            # Tests end-to-end
│   └── unit/           # Tests unitarios
├── docker-compose.yml   # Configuración Docker
├── Dockerfile          # Imagen Docker
├── eslint.config.mjs   # Configuración ESLint
├── nuxt.config.ts      # Configuración Nuxt
├── package.json        # Dependencias
├── playwright.config.ts # Configuración Playwright
├── tailwind.config.ts  # Configuración Tailwind
└── vitest.config.ts    # Configuración Vitest
```

---

## 📜 Scripts Disponibles
```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo

# Build
npm run build           # Compilar para producción
npm run generate        # Generar sitio estático
npm run preview         # Preview de producción

# Testing
npm run test           # Tests unitarios (watch mode)
npm run test:unit      # Tests unitarios (run once)
npm run test:e2e       # Tests E2E con Playwright

# Linting
npm run lint           # Verificar código
npm run lint:fix       # Arreglar problemas automáticamente
```

---

## 🎯 Decisiones Técnicas

### Arquitectura

- **Composables** para lógica reutilizable
- **Services** para integraciones externas
- **Server Routes** para API backend en lugar de Express separado
- **MongoDB Atlas** 

### Validaciones

- **Frontend:** Validación inmediata con regex
- **Backend:** Validación duplicada para seguridad
- **Restricciones:**
  - Username: 5-20 caracteres alfanuméricos
  - Password: 6+ caracteres con letras y números

### Autenticación

- Sistema simplificado con localStorage
- Usuario de prueba para desarrollo rápido
- Usuarios reales persisten en MongoDB

### Styling

- **Tailwind CSS**
- Detalles de animación

---

## 🚧 Mejoras Futuras

- [ ] Paginación en listado de películas
- [ ] Filtros avanzados (género, año, rating)
- [ ] Hashing
- [ ] PWA support
- [ ] Dark/Light mode toggle
- [ ] Infinite scroll

---

## 👤 Autor

**Tu Nombre**
- GitHub: [@carlamontani](https://github.com/carlamontani)
# verimovie-nuxt
