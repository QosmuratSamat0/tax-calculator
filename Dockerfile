# Stage 1: Build & Test Stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package descriptors
COPY package*.json ./

# Install all dependencies (including devDependencies for testing)
RUN npm ci

# Copy application source code and tests
COPY . .

# Run Jasmine unit tests during container build
RUN npm test

# Stage 2: Production Runtime Stage
FROM node:20-alpine AS runner

WORKDIR /app

# Set production environment
ENV NODE_ENV=production
ENV PORT=8080

# Copy package descriptors and install production dependencies only
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy application source code from builder
COPY --from=builder /app/src ./src
COPY --from=builder /app/public ./public

# Expose port 8080 (IBM Cloud Code Engine default & standard container port)
EXPOSE 8080

# Configure health check for container orchestration
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:8080/health || exit 1

# Define application entrypoint
CMD ["node", "src/server.js"]
