FROM node:20-alpine
WORKDIR /opt/app
COPY package.json .
RUN npm install --quiet
COPY . .