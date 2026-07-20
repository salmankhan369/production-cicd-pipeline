# Stage 1: Build & Dependencies
FROM node:20-alpine AS builder
WORKDIR /usr/src/app

# Package files ko copy karein
COPY package.json ./

# Production dependencies install (without lockfile ke error-free installation)
RUN npm install --only=production

# Application ka source code copy.
COPY server.js ./

# Stage 2: Final Light-weight Distroless Production Image
FROM gcr.io/distroless/nodejs20-debian12:latest
WORKDIR /usr/src/app

# Builder stage
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package.json ./package.json
COPY --from=builder /usr/src/app/server.js ./server.js

# Production port expose karein
EXPOSE 3000

# Application start karein
CMD ["server.js"]