# Stage 1: Build static React + Vite website bundle
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

ARG VITE_SINGULARITY_URL=https://singularity.endpointpulse.net
ENV VITE_SINGULARITY_URL=$VITE_SINGULARITY_URL

COPY . .
RUN npm run build

# Stage 2: Lightweight Nginx static web server for Railway
FROM nginx:1.27-alpine AS runner

ENV PORT=8080
ENV NGINX_ENVSUBST_FILTER=^PORT$

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8080
