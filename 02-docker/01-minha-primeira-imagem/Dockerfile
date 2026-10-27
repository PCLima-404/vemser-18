FROM nginx:alpine

WORKDIR /usr/share/nginx/html

RUN rm -f index.html

COPY index.html .


EXPOSE 80

#parte do desafio
CMD ["nginx", "-g", "daemon off;"] 