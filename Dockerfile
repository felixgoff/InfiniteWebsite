FROM oven/bun:alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN bun install

COPY . .
RUN bun run build
RUN rm -rf node_modules && bun install --production

FROM oven/bun:alpine

WORKDIR /app

COPY --from=builder /app/build build/
COPY --from=builder /app/node_modules node_modules/
COPY package.json .

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["bun", "run", "build/index.js"]
