FROM node:22
WORKDIR /opt/app
COPY package*.json ./
RUN npm install -g @nestjs/cli
RUN npm install --production
COPY . .
RUN nest build
EXPOSE 3000
EXPOSE 8080