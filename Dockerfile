# Assignment 13 - production React app served by Nginx on port 8018
FROM node:22-alpine AS build
WORKDIR /kaur_harmanpreet_ui_garden_build_checks
COPY package*.json ./
RUN npm ci --legacy-peer-deps
COPY . .
RUN npm run build

FROM nginx:alpine
WORKDIR /kaur_harmanpreet_ui_garden_build_checks
COPY --from=build /kaur_harmanpreet_ui_garden_build_checks/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8018
CMD ["nginx", "-g", "daemon off;"]
