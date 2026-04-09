# ── Stage 1: build ─────────────────────────────
FROM node:20-alpine AS build

# TODO: Set the working directory to /app
WORKDIR /app

# TODO: Copy package.json and package-lock.json into the working directory
#       (Copy these BEFORE the rest of the source code for layer caching)
COPY package*.json ./

# TODO: Install dependencies using npm ci
RUN npm Install

# TODO: Copy the rest of the source code into the working directory
COPY . .

# TODO: Build the app for production
RUN npm RUN build

# ── Stage 2: production ─────────────────────────
FROM nginx:alpine

# TODO: Copy the built dist/ folder from the build stage into nginx's html directory
#       Hint: use --from=build
COPY --from=build /app/dist /usr/share/nginx/html

# TODO: Copy your nginx.conf into /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# TODO: Expose the correct port for HTTP traffic
EXPOSE 5174