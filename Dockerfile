FROM node:22-slim
WORKDIR /app
COPY package.json server.mjs prices.json ./
COPY public ./public
ENV NODE_ENV=production DB_PATH=/data/signups.db
VOLUME /data
EXPOSE 3000
CMD ["node","server.mjs"]
