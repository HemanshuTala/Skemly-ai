# Monorepo-root Backend Production Dockerfile (for Root Directory = . deploys)
FROM node:20-slim

WORKDIR /usr/src/app

RUN apt-get update && apt-get install -y \
  python3 \
  make \
  g++ \
  libnss3 \
  libnspr4 \
  libatk1.0-0 \
  libatk-bridge2.0-0 \
  libcups2 \
  libdrm2 \
  libxkbcommon0 \
  libxcomposite1 \
  libxdamage1 \
  libxext6 \
  libxfixes3 \
  libxrandr2 \
  libgbm1 \
  libasound2 \
  libpangocairo-1.0-0 \
  libgtk-3-0 \
  && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
COPY apps/backend/package*.json ./apps/backend/

RUN npm install --workspace=@skemly/backend --include-workspace-root

COPY apps/backend ./apps/backend

RUN npm run build --workspace=@skemly/backend

WORKDIR /usr/src/app/apps/backend

ENV NODE_ENV=production
EXPOSE 5000

CMD ["npm", "run", "start"]
