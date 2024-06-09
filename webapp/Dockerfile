FROM node:22-alpine
WORKDIR /opt/app
COPY package*.json ./
RUN npm install --production
COPY . .
RUN npm run build
EXPOSE 3000
