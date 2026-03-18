# Use official Bun base image
FROM oven/bun:1 AS backend

# Set working directory
WORKDIR /app

# Copy package files first for caching
COPY AmarDokan_backend/package.json AmarDokan_backend/bun.lockb* ./

# Install dependencies with Bun
RUN bun install --frozen-lockfile

# Copy backend source code
COPY AmarDokan_backend/ .

# Expose backend port (adjust if not 3000)
EXPOSE 3000

# Run your backend entry file with Bun
CMD ["bun", "run", "./api/index.js"]

