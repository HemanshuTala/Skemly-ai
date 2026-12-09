# Production Backend Dockerfile (build context: apps/backend or Render Root Directory: apps/backend)
FROM node:20-slim

WORKDIR /usr/src/app

# System libraries required by Chromium / Puppeteer export renderer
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

# Install backend dependencies (skip workspace package-lock mismatch if absent)
COPY package*.json ./
RUN npm install

# Copy backend source & build TypeScript output
COPY . .
RUN npm run build

ENV NODE_ENV=production
EXPOSE 5000

CMD ["npm", "run", "start"]
