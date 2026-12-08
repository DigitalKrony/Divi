FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/configs/nginx.tls.conf
COPY nginx-http.conf /etc/nginx/configs/nginx.http.conf
COPY nginx-http.conf /etc/nginx/conf.d/default.conf
COPY select-config.sh /docker-entrypoint.d/40-select-nginx-config.sh
RUN chmod +x /docker-entrypoint.d/40-select-nginx-config.sh

EXPOSE 80 443