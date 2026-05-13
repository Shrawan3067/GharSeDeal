# Multi-stage build for production-grade deployment
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies with production optimizations
RUN npm ci --only=production && npm cache clean --force

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -u 1001 -G nodejs -s /bin/sh

# Copy application code
COPY --chown=1001:nodejs . .

# Build the application
RUN npm run build

# Production stage
FROM node:18-alpine AS production

# Install dumb-init for signal handling
RUN apk add --no-cache dumb-init

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -u 1001 -G nodejs -s /bin/sh

# Set working directory
WORKDIR /app

# Copy built application from builder stage
COPY --from=builder --chown=1001:nodejs /app/node_modules /app/node_modules
COPY --from=builder --chown=1001:nodejs /app/package*.json ./
COPY --from=builder --chown=1001:nodejs /app/src ./src
COPY --from=builder --chown=1001:nodejs /app/scripts ./scripts

# Create logs directory
RUN mkdir -p /app/logs && chown -R 1001:nodejs /app/logs

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000
ENV PM2_HOME=/app

# Health check for load balancers
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node healthcheck.js

# Expose port
EXPOSE 3000

# Switch to non-root user for security
USER 1001:nodejs

# Start the application with PM2 for process management
CMD ["dumb-init", "node", "ecosystem.config.js"]
