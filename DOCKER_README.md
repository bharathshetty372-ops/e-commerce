# Docker Setup for GenzStyle Hub

This guide explains how to run the GenzStyle Hub application using Docker.

## Prerequisites

- Docker installed on your system
- Docker Compose (optional, for easier management)

## Quick Start

### Option 1: Using Docker Compose (Recommended)

**Production Mode:**
```bash
# Build and run the production container
docker-compose up -d

# Access the app at http://localhost:3000
```

**Development Mode:**
```bash
# Run in development mode with hot-reload
docker-compose --profile dev up genzstyle-hub-dev

# Access the app at http://localhost:8080
```

### Option 2: Using Docker CLI

**Build the image:**
```bash
docker build -t genzstyle-hub .
```

**Run the container:**
```bash
docker run -d -p 3000:80 --name genzstyle-hub genzstyle-hub
```

**Access the application:**
Open your browser and navigate to `http://localhost:3000`

## Docker Commands

### Production

```bash
# Build the image
docker build -t genzstyle-hub .

# Run the container
docker run -d -p 3000:80 --name genzstyle-hub genzstyle-hub

# Stop the container
docker stop genzstyle-hub

# Remove the container
docker rm genzstyle-hub

# View logs
docker logs genzstyle-hub

# View logs in real-time
docker logs -f genzstyle-hub
```

### Development

```bash
# Run development container with volume mounting
docker run -it --rm \
  -v $(pwd):/app \
  -v /app/node_modules \
  -p 8080:8080 \
  -w /app \
  node:18-alpine \
  sh -c "npm install && npm run dev"
```

### Docker Compose

```bash
# Start services (production)
docker-compose up -d

# Start services (development)
docker-compose --profile dev up

# Stop services
docker-compose down

# Rebuild and restart
docker-compose up -d --build

# View logs
docker-compose logs -f

# Remove everything (containers, networks, volumes)
docker-compose down -v
```

## What's Included

- **Dockerfile**: Multi-stage build configuration
  - Stage 1: Builds the React application
  - Stage 2: Serves the built files using Nginx

- **nginx.conf**: Nginx configuration with:
  - SPA routing support
  - Gzip compression
  - Static asset caching
  - Security headers

- **.dockerignore**: Excludes unnecessary files from Docker build

- **docker-compose.yml**: 
  - Production service on port 3000
  - Development service on port 8080 (with hot-reload)

## Customization

### Change Port

Edit `docker-compose.yml` to change the port mapping:
```yaml
ports:
  - "YOUR_PORT:80"  # Change YOUR_PORT to desired port
```

### Environment Variables

Add environment variables in `docker-compose.yml`:
```yaml
environment:
  - API_URL=https://your-api.com
  - NODE_ENV=production
```

## Troubleshooting

**Container won't start:**
```bash
# Check container logs
docker logs genzstyle-hub

# Check if port is already in use
lsof -i :3000
```

**Changes not reflecting:**
```bash
# Rebuild without cache
docker-compose up -d --build --force-recreate
```

**Permission issues:**
```bash
# Fix ownership (on Linux/Mac)
sudo chown -R $USER:$USER .
```

## Production Deployment

For production deployment:

1. Build the image:
   ```bash
   docker build -t your-registry/genzstyle-hub:latest .
   ```

2. Push to registry:
   ```bash
   docker push your-registry/genzstyle-hub:latest
   ```

3. Deploy to your server and run:
   ```bash
   docker pull your-registry/genzstyle-hub:latest
   docker run -d -p 80:80 --name genzstyle-hub your-registry/genzstyle-hub:latest
   ```

## Performance Tips

- The production build is optimized and served by Nginx
- Static assets are cached for 1 year
- Gzip compression is enabled
- Multi-stage build keeps the final image small (~25MB)
