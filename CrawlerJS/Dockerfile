FROM node:22
WORKDIR /opt/app
COPY package*.json ./
RUN npm install --production
RUN apt-get update && apt-get install -y \
	ca-certificates \
	fonts-liberation \
	libappindicator3-1 \
	libasound2 \
	libatk-bridge2.0-0 \
	libatk1.0-0 \
	libcups2 \
	libdbus-1-3 \
	libgbm1 \
	libgtk-3-0 \
	libnspr4 \
	libnss3 \
	libxcomposite1 \
	libxdamage1 \
	libxrandr2 \
	xdg-utils \
	libu2f-udev \
	wget \
	--no-install-recommends && \
	rm -rf /var/lib/apt/lists/*

RUN npm install puppeteer
COPY . .