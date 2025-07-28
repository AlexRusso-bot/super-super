FROM nginxinc/nginx-unprivileged:1.23-alpine
COPY host/dist/ /var/www/build/
EXPOSE 30000
CMD ["nginx", "-g", "daemon off;"]