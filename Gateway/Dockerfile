FROM postgres:latest
FROM node:latest
COPY . .
WORKDIR /opt/gateway
RUN npm install
RUN npm run build