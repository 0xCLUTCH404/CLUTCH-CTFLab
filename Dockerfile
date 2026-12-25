FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
COPY app.js session.js questions.js style.css /usr/share/nginx/html/
