# Build stage
FROM node:26-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:1.30-alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY _docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

