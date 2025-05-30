FROM node:18-bullseye


WORKDIR /app

COPY package*.json ./
RUN npm install \
    && npm install --save-dev nodemon jest\
    && npm install mongoose \
    && npm install uuid \
    && npm install --save-dev mongodb-memory-server



COPY . .

CMD ["npx", "nodemon", "src/server.js"]