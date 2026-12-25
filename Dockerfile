FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm test && npm run build && npm prune --omit=dev --no-audit --no-fund

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json /app/next.config.mjs ./
COPY --from=build /app/public ./public
COPY --from=build /app/scripts/setup.mjs ./scripts/setup.mjs
COPY --from=build /app/app/lib/password.mjs ./app/lib/password.mjs
COPY --from=build --chown=node:node /app/.next ./.next
USER node
EXPOSE 3000
CMD ["sh", "-c", "node scripts/setup.mjs && exec node node_modules/next/dist/bin/next start -H 0.0.0.0 -p 3000"]
