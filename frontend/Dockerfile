# ---- Etapa 1: Build ----
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar dependencias primero (cache de capas)
COPY package*.json ./
RUN npm ci

# Copiar el código fuente
COPY . .

# Variables de entorno para build
ARG VITE_GEOSERVER_URL=http://localhost:8080
ARG VITE_GEONETWORK_URL=http://localhost:8081

ENV VITE_GEOSERVER_URL=$VITE_GEOSERVER_URL
ENV VITE_GEONETWORK_URL=$VITE_GEONETWORK_URL

# Compilar la app
RUN npm run build

# ---- Etapa 2: Servidor de producción ----
FROM nginx:alpine

# Copiar el build al servidor Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
