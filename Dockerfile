# syntax=docker/dockerfile:1
# Remix v2 served by remix-serve (the built-in Express-based server).

# ---- dependencies (including dev, needed to build) ----
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# ---- build ----
FROM node:24-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN yarn build

# ---- production dependencies only ----
FROM node:24-alpine AS prod-deps
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production && yarn cache clean

# ---- runtime ----
FROM node:24-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

RUN addgroup -g 1001 -S nodejs && adduser -S remix -u 1001

COPY --from=prod-deps --chown=remix:nodejs /app/node_modules ./node_modules
COPY --from=build --chown=remix:nodejs /app/build ./build
COPY --from=build --chown=remix:nodejs /app/public ./public
COPY --chown=remix:nodejs package.json ./

USER remix
EXPOSE 3000

# remix-serve binds 0.0.0.0 and reads $PORT.
CMD ["yarn", "start"]
