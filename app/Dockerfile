# Stage 1: Build & Dependencies
FROM node:20-alpine AS builder
WORKDIR /usr/src/app

# Package files ko copy karein
COPY package.json ./

# Production dependencies install karein (Lockfile se independent installation)
RUN npm install --only=production

# Application ka source code copy karein
COPY server.js ./

# Stage 2: Final Light-weight Distroless Production Image
# Super-Linter validation ke liye stable aur secure tag use kiya hai
FROM gcr.io/distroless/nodejs20-debian12:nonroot
WORKDIR /usr/src/app

# Builder stage 
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package.json ./package.json
COPY --from=builder /usr/src/app/server.js ./server.js

# Production port expose 
EXPOSE 3000

# Application start karein
CMD ["server.js"]