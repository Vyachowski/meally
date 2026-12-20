FROM node:26-slim

WORKDIR /app

COPY package.json package-lock.json ./
COPY packages/contracts/package.json packages/contracts/
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/

RUN npm ci --omit=dev --ignore-scripts --workspace=@meally/api --workspace=@meally/contracts

COPY packages/contracts/src packages/contracts/src
COPY apps/api/src apps/api/src

ENV NODE_ENV=production
WORKDIR /app/apps/api
USER node

EXPOSE 3001

CMD ["node", "src/server.ts"]
