FROM node:22-slim
WORKDIR /app
COPY package.json server.mjs prices.json ./
COPY public ./public
# Replace public/qris.png with your own QRIS before building for production
ENV NODE_ENV=production DB_PATH=/data/signups.db
VOLUME /data
EXPOSE 3000
CMD ["node","server.mjs"]
