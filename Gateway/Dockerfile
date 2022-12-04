FROM denoland/deno:latest as base

WORKDIR /opt/app

COPY . .

RUN apt update
RUN deno install -qAf --unstable https://deno.land/x/denon/denon.ts
# FROM base as test
# RUN npm test

# FROM base as dev
# ENTRYPOINT [ "/usr/local/bin/denon" ]
# CMD [ "run", "-A", "./index.ts" ]