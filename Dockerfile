FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_SITE_URL
ARG VITE_FORMSPREE_FORM_ID
ARG VITE_CONTACT_EMAIL
ARG VITE_PORTAL_URL
ARG VITE_PLAUSIBLE_DOMAIN
ARG VITE_GSC_VERIFICATION

RUN npm run build 

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
