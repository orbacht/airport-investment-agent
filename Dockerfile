FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json tsconfig.base.json ./
COPY packages/data/package.json packages/data/
COPY packages/scoring/package.json packages/scoring/
COPY packages/server/package.json packages/server/
COPY packages/web/package.json packages/web/
RUN npm ci
COPY packages/scoring/src packages/scoring/src
COPY packages/web packages/web
RUN npm run build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY package.json package-lock.json ./
COPY packages/data/package.json packages/data/
COPY packages/scoring/package.json packages/scoring/
COPY packages/server/package.json packages/server/
COPY packages/web/package.json packages/web/
RUN npm ci --omit=dev --workspace @airport-agent/server && npm cache clean --force
COPY packages/scoring/src packages/scoring/src
COPY packages/server/src packages/server/src
COPY --from=build /app/packages/web/dist packages/web/dist
COPY data/snapshot.duckdb data/snapshot.duckdb
USER node
EXPOSE 8080
CMD ["node", "packages/server/src/main.ts"]
