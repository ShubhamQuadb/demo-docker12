FROM node:20

WORKDIR /app

# copy package.json and package-lock.json
COPY package*.json ./
# install dependencies
RUN npm install

COPY . .
EXPOSE 3000
CMD  ["node", "index.js"]
