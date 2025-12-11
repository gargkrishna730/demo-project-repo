# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the React application with optional BASE_PATH
ARG BASE_PATH=/
ENV BASE_PATH=${BASE_PATH}
RUN BASE_PATH=${BASE_PATH} npm run build

# Runtime stage
FROM node:20-alpine

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

WORKDIR /app

# Install serve to run the production build
RUN npm install -g serve

# Copy built assets from builder with proper permissions
COPY --from=builder /app/dist ./dist
RUN chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 5000

ENV PORT=5000

CMD ["serve", "-s", "dist", "-l", "5000"]

