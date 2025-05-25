FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install \
    && npm install --save-dev nodemon jest\
    && npm install mongoose \
    && npm install uuid 


COPY . .

CMD ["npx", "nodemon", "src/server.js"]