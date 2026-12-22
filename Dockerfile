FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn/ .yarn/
RUN node .yarn/releases/yarn-4.19.0.cjs install --immutable
COPY . .
ARG VITE_APP_URL=https://app.confluxia.io
ENV VITE_APP_URL=$VITE_APP_URL
RUN node .yarn/releases/yarn-4.19.0.cjs build

FROM nginx:stable-alpine
COPY --from=build /app/dist/ /usr/share/nginx/html/
