FROM denoland/deno:latest as base

WORKDIR /opt/app

COPY . .

RUN apt update

# FROM base as test
# RUN npm test

FROM base as prod
CMD [ "run", "-A", "./index.ts" ]