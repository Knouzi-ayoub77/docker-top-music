FROM node:20-alpine
WORKDIR /app
COPY package.json ./
RUN npm install
COPY server.js ./
COPY providers ./providers
COPY public ./public
EXPOSE 3000
CMD ["npm", "start"]