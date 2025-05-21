FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install
RUN npm install --save-dev nodemon
RUN npm install mongoose

COPY . .

CMD ["npx", "nodemon", "src/server.js"]