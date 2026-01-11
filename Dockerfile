# Etapa 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar el resto del código
COPY . .

# Build de la aplicación
RUN npm run build

# Etapa 2: Production
FROM node:20-alpine AS runner

WORKDIR /app

# Copiar solo lo necesario desde builder
COPY --from=builder /app/.output /app/.output
COPY --from=builder /app/package*.json ./

# Variables de entorno (se pueden sobrescribir al ejecutar)
ENV NUXT_HOST=0.0.0.0
ENV NUXT_PORT=3000

# Exponer puerto
EXPOSE 3000

# Comando para ejecutar
CMD ["node", ".output/server/index.mjs"]