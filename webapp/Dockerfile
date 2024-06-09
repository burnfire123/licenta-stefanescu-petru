# Use an official Node.js image as a base
FROM node:22-alpine

# Set the working directory
WORKDIR /opt/app

# Install dependencies
COPY package*.json ./
RUN npm install --production

# Copy the rest of the application code
COPY . .

# Build the Next.js application
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000
