# ---- Etapa 1: Build ----
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar dependencias primero (cache de capas)
COPY package*.json ./

# Usar npm install en vez de npm ci para evitar conflictos de lockfile
RUN npm install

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

# Copiar script de entrada que inyecta $PORT dinámicamente
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

EXPOSE 8080

CMD ["/docker-entrypoint.sh"]
