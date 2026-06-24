#!/bin/sh
# Reemplaza PORT_PLACEHOLDER con el puerto real asignado por Railway
PORT=${PORT:-8080}
sed -i "s/PORT_PLACEHOLDER/$PORT/g" /etc/nginx/conf.d/default.conf
echo "Nginx configurado en puerto $PORT"
nginx -g "daemon off;"
