# Base image
FROM node:24.2.0-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy dependency files first
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy source code
COPY . .

# Build the app (for NestJS)
RUN npm run build

# Expose port
EXPOSE 8080

# Start the app
CMD ["npm", "run", "start:prod"]
