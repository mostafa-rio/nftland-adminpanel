FROM  docker.arvancloud.ir/node:22-alpine
ENV NODE_ENV production
WORKDIR /app
COPY package.json .
RUN yarn 
COPY . .
RUN npm run build
EXPOSE 3000
ENTRYPOINT ["npm", "start"]
