# Docker Deployment Guide

## Prerequisites

1. **Docker Desktop** must be installed and running
   - Download from: https://www.docker.com/products/docker-desktop
   - Ensure Docker Desktop is running before building

2. **Verify Docker Installation**:
   ```powershell
   docker --version
   docker-compose --version
   ```

## Quick Start

### Option 1: Using Docker Compose (Recommended)

**Build and run with one command:**
```powershell
docker-compose up --build
```

This will:
- ✅ Build the Docker image with all dependencies
- ✅ Start the container
- ✅ Expose on port 3000
- ✅ Set up health checks
- ✅ Auto-restart on failure

**Access the application:**
- Frontend: http://localhost:3000/
- API: http://localhost:3000/api/
- Health: http://localhost:3000/api/health

**Stop the container:**
```powershell
docker-compose down
```

### Option 2: Manual Docker Commands

**1. Build the image:**
```powershell
docker build -t file-converter-backend:latest .
```

**2. Run the container:**
```powershell
docker run -d `
  --name file-converter `
  -p 3000:3000 `
  -e NODE_ENV=production `
  -e MAX_FILE_SIZE=52428800 `
  -v ${PWD}/uploads:/usr/src/app/uploads `
  --restart unless-stopped `
  file-converter-backend:latest
```

**3. View logs:**
```powershell
docker logs -f file-converter
```

**4. Stop the container:**
```powershell
docker stop file-converter
docker rm file-converter
```

## Docker Configuration Files

### Dockerfile

The Dockerfile includes all necessary dependencies:
- **Node.js 18** (LTS)
- **FFmpeg** (audio/video conversion)
- **ImageMagick** (HEIC handling)
- **LibreOffice** (DOCX to PDF)
- **Inkscape** (SVG quality)
- **Potrace** (PNG to SVG)

### docker-compose.yml

Configured with:
- Port mapping: 3000:3000
- Environment variables
- Volume mounting for uploads
- Health checks
- Auto-restart policy

### .dockerignore

Optimized to exclude:
- node_modules (rebuilt in container)
- Development files
- Test files
- Logs and temp files

## Troubleshooting

### Docker Desktop Not Running

**Error**: `Error response from daemon: ...unable to start`

**Solution**: 
1. Open Docker Desktop application
2. Wait for it to fully start (whale icon in system tray)
3. Try the commands again

### Port Already in Use

**Error**: `Bind for 0.0.0.0:3000 failed: port is already allocated`

**Solution**:
```powershell
# Stop the Node.js server first
# Or change the port in docker-compose.yml
ports:
  - "3001:3000"  # External:Internal
```

### Build Fails

**Common issues:**

1. **Out of disk space**:
   ```powershell
   docker system prune -a
   ```

2. **Network issues**:
   - Check internet connection
   - Try building again

3. **Permission issues**:
   - Run PowerShell as Administrator

### Container Crashes Immediately

**Check logs:**
```powershell
docker logs file-converter
```

**Common causes:**
- Missing environment variables
- Port conflict
- Insufficient memory

## Production Deployment

### Environment Variables

Create a `.env` file (not committed to git):
```env
NODE_ENV=production
PORT=3000
MAX_FILE_SIZE=52428800
CORS_ORIGIN=https://yourdomain.com
RATE_LIMIT_MAX_REQUESTS=100
```

### Use Specific Version

Instead of `:latest`, use version tags:
```powershell
docker build -t file-converter-backend:1.0.0 .
```

### Resource Limits

Add to docker-compose.yml:
```yaml
deploy:
  resources:
    limits:
      cpus: '2'
      memory: 2G
    reservations:
      memory: 512M
```

### Reverse Proxy (Nginx)

Example Nginx configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        
        # Increase for large file uploads
        client_max_body_size 50M;
    }
}
```

## Useful Commands

### View Running Containers
```powershell
docker ps
```

### View All Containers (including stopped)
```powershell
docker ps -a
```

### View Images
```powershell
docker images
```

### Execute Commands in Container
```powershell
docker exec -it file-converter bash
```

### View Container Resource Usage
```powershell
docker stats file-converter
```

### Remove Everything (Clean Slate)
```powershell
docker-compose down -v
docker system prune -a
```

## Health Checks

The container includes built-in health checks:

**Check status:**
```powershell
docker inspect --format='{{.State.Health.Status}}' file-converter
```

**Endpoint**: GET `/api/health`

**Response** (healthy):
```json
{
  "status": "ok",
  "timestamp": "2025-11-24T01:00:00.000Z",
  "uptime": 3600
}
```

## Backup & Restore

### Backup Uploads
```powershell
docker cp file-converter:/usr/src/app/uploads ./backup-uploads
```

### Restore Uploads
```powershell
docker cp ./backup-uploads file-converter:/usr/src/app/uploads
```

## Scaling

### Multiple Instances (Load Balancing)

Modify docker-compose.yml:
```yaml
services:
  api:
    build: .
    deploy:
      replicas: 3
    ports:
      - "3000-3002:3000"
```

## Monitoring

### Set up logging:
```yaml
services:
  api:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
```

### View logs:
```powershell
# Live tail
docker-compose logs -f

# Last 100 lines
docker-compose logs --tail=100
```

## Security Best Practices

1. **Don't run as root** (already configured)
2. **Use specific image versions** (not `latest`)
3. **Scan for vulnerabilities**:
   ```powershell
   docker scan file-converter-backend:latest
   ```
4. **Update dependencies** regularly
5. **Use secrets** for sensitive data (not environment variables)

## Next Steps

1. ✅ Ensure Docker Desktop is running
2. ✅ Run `docker-compose up --build`
3. ✅ Access http://localhost:3000/
4. ✅ Test all conversion endpoints
5. ✅ Monitor logs: `docker-compose logs -f`

## Support

If you encounter issues:
1. Check Docker Desktop is running
2. View logs: `docker logs file-converter`
3. Check system resources (CPU, RAM, Disk)
4. Verify port 3000 is not in use
5. Try rebuilding: `docker-compose up --build --force-recreate`
