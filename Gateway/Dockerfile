FROM node:latest as base

WORKDIR /opt/app

COPY . .

RUN apt update

RUN npm ci

FROM base as test
RUN npm test

FROM base as prod
CMD [ "npx" "ts-node" "./index.ts" ]