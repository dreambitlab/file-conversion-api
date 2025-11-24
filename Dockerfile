FROM node:18-bullseye

# Install system dependencies (including curl for health checks)
RUN apt-get update && apt-get install -y \
    ffmpeg \
    imagemagick \
    libreoffice \
    inkscape \
    potrace \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Create app directory
WORKDIR /usr/src/app

# Create non-root user for security
RUN groupadd -r appuser && useradd -r -g appuser appuser

# Copy package files (better layer caching)
COPY package*.json ./

# Install Node.js dependencies
RUN npm ci --only=production

# Copy application files
COPY . .

# Create uploads directory with proper permissions
RUN mkdir -p uploads && chown -R appuser:appuser /usr/src/app

# Switch to non-root user
USER appuser

# Expose port
EXPOSE 3000

# Set environment to production
ENV NODE_ENV=production

# Health check (Coolify compatible)
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

# Start the server
CMD ["node", "src/server.js"]

