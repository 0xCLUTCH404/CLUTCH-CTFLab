FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
COPY bundle.js style.css /usr/share/nginx/html/
