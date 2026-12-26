# Multi-stage production Dockerfile for Emperor Smart Solutions Backend

# Stage 1: Build & Dependencies
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Install build prerequisites for native modules if needed
RUN apk add --no-cache python3 make g++

COPY package*.json ./
COPY prisma ./prisma/

# Install all dependencies including devDependencies for build
RUN npm install

# Copy full application source code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build TypeScript to production bundle (dist/)
RUN npm run build

# Prune non-production dependencies to keep runtime image small
RUN npm prune --production

# Stage 2: Production Runtime
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

# Set production environment
ENV NODE_ENV=production
ENV PORT=4000

# Install runtime dependencies for health checks & Prisma engines
RUN apk add --no-cache curl ca-certificates

# Create non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Create storage directories with permissions
RUN mkdir -p /usr/src/app/uploads /usr/src/app/private_uploads/resumes \
    && chown -R appuser:appgroup /usr/src/app

# Copy production artifacts and dependencies
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/prisma ./prisma
COPY --from=builder /usr/src/app/package.json ./package.json

USER appuser

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:4000/api/docs || exit 1

CMD ["node", "dist/main"]
