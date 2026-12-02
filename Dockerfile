FROM node:20-alpine AS build

WORKDIR /kaur_harmanpreet_final_site

ENV HUSKY=0

COPY package*.json ./

RUN npm ci --legacy-peer-deps

COPY . .

RUN npm run build

FROM nginx:alpine

WORKDIR /kaur_harmanpreet_final_site

COPY --from=build /kaur_harmanpreet_final_site/build ./

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8083

CMD ["nginx", "-g", "daemon off;"]
