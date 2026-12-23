FROM node:26-slim AS builder

WORKDIR /app

COPY package.json package-lock.json tsconfig.base.json ./
COPY packages/contracts/package.json packages/contracts/
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/

RUN npm ci --ignore-scripts --workspace=@meally/web --workspace=@meally/contracts

COPY packages/contracts packages/contracts
COPY apps/web apps/web

ARG VITE_API_URL=https://api.meally.top
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build -w @meally/web && ! grep -rq DEV_UI_MARKER apps/web/dist

FROM caddy:2-alpine

COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=builder /app/apps/web/dist /srv
