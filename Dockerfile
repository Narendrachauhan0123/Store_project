FROM node:20-alpine as base

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn --immutable

COPY . .

RUN yarn build

CMD ["yarn", "start"]
