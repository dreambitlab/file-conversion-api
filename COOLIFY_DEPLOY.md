# Coolify Deployment Guide

Deploy your File Conversion API to Coolify with just a few clicks! This guide provides complete step-by-step instructions.

## 🎯 Quick Overview

Coolify will automatically:
- Build your Docker container
- Install all dependencies (FFmpeg, ImageMagick, LibreOffice, Inkscape)
- Set up persistent storage for uploads
- Configure health checks
- Enable auto-restarts
- Provide SSL certificates (if custom domain configured)

**Deployment Time:** ~5-10 minutes

---

## 📋 Prerequisites

### 1. Git Repository
Your code must be in a Git repository (GitHub, GitLab, or Bitbucket):

```powershell
# If not already done, initialize git and push to GitHub
git init
git add .
git commit -m "Initial commit - File Conversion API"
git remote add origin https://github.com/YOUR_USERNAME/file-conversion-backend.git
git push -u origin main
```

See [GITHUB_GUIDE.md](GITHUB_GUIDE.md) for detailed instructions.

### 2. Coolify Instance
- **Option A**: Use [Coolify Cloud](https://coolify.io) (managed service)
- **Option B**: Self-host Coolify on your VPS ([Setup Guide](https://coolify.io/docs/installation))

### 3. Access Rights
- Admin access to your Coolify instance
- GitHub repository access (public or with deploy token)

---

## 🚀 Deployment Steps

### Step 1: Create New Application in Coolify

1. **Log in** to your Coolify dashboard
2. Click **"+ New Resource"** → **"Application"**
3. Select your **server/destination**

### Step 2: Connect Git Repository

1. **Source Type**: Choose **Git Repository**
2. **Git Provider**: Select your provider (GitHub/GitLab/Bitbucket)
   - If not connected, click "Connect" and authorize Coolify
3. **Repository**: Select `file-conversion-backend` (or your repo name)
4. **Branch**: `main` (or your default branch)
5. **Build Pack**: Select **Dockerfile** (Coolify will auto-detect it)

### Step 3: Configure Application Settings

#### General Settings
- **Name**: `file-conversion-api` (or your preferred name)
- **Description**: `Production-ready file conversion API`
- **Port**: `3000` (exposed port from Dockerfile)

#### Build Settings
- **Dockerfile Location**: `./Dockerfile` (default)
- **Docker Build Context**: `./` (default)
- **Build Command**: Leave empty (uses Dockerfile CMD)

### Step 4: Set Environment Variables

Click **"Environment Variables"** and add the following:

| Variable Name | Value | Description |
|---------------|-------|-------------|
| `NODE_ENV` | `production` | **Required** - Production mode |
| `PORT` | `3000` | **Required** - Server port |
| `MAX_FILE_SIZE` | `52428800` | Max upload size (50MB) |
| `RATE_LIMIT_WINDOW_MS` | `900000` | Rate limit window (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | `20` | Max requests per window |
| `CORS_ORIGIN` | `*` | CORS origins (use your domain in production) |
| `FILE_CLEANUP_INTERVAL_MS` | `3600000` | Cleanup interval (1 hour) |
| `FILE_MAX_AGE_MS` | `3600000` | Max file age (1 hour) |

> [!TIP]
> **Production CORS**: Replace `CORS_ORIGIN=*` with your actual domain:
> - Single domain: `https://example.com`
> - Multiple domains: `https://example.com,https://www.example.com`

### Step 5: Configure Persistent Storage

This is **critical** for persistent file uploads across deployments!

1. Go to **"Storages"** tab
2. Click **"+ Add Storage"**
3. Configure:
   - **Name**: `file-uploads`
   - **Source Path** (on host): `/var/lib/coolify/volumes/file-conversion-uploads`
   - **Destination Path** (in container): `/usr/src/app/uploads`
   - **Type**: `Volume`
4. Click **"Save"**

> [!IMPORTANT]
> Without persistent storage, uploaded files will be lost on every deployment!

### Step 6: Configure Health Check (Optional but Recommended)

1. Go to **"Health Check"** tab
2. Enable health check
3. Configure:
   - **Method**: `GET`
   - **Endpoint**: `/api/health`
   - **Interval**: `30s`
   - **Timeout**: `10s`
   - **Retries**: `3`
   - **Start Period**: `40s`

### Step 7: Configure Domain (Optional)

1. Go to **"Domains"** tab
2. Click **"+ Add Domain"**
3. Enter your domain: `api.yourdomain.com`
4. Enable **"Generate SSL Certificate"** (automatic Let's Encrypt)
5. Point your domain's DNS to your Coolify server IP:
   ```
   A Record: api.yourdomain.com → YOUR_COOLIFY_SERVER_IP
   ```

> [!NOTE]
> If you don't have a custom domain, Coolify will provide a default URL like:
> `http://file-conversion-api.coolify.localhost:3000`

### Step 8: Deploy! 🚀

1. Click **"Deploy"** button (top right)
2. Watch the build logs in real-time
3. Wait for "Deployment successful" message (~5-10 minutes)

---

## ✅ Post-Deployment Verification

### 1. Check Health Endpoint

```bash
# Replace with your Coolify URL
curl https://api.yourdomain.com/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2025-11-24T...",
  "uptime": 123.45
}
```

### 2. Test File Conversion

Test with a PNG to WEBP conversion:

```bash
curl -X POST \
  -F "file=@test-image.png" \
  https://api.yourdomain.com/api/convert/png-to-webp \
  -o output.webp
```

### 3. Check Dependencies

```bash
curl https://api.yourdomain.com/api/health/dependencies
```

Expected response:
```json
{
  "status": "healthy",
  "dependencies": {
    "ffmpeg": "installed",
    "sharp": "installed",
    "libreoffice": "installed"
  }
}
```

### 4. Monitor Application

In Coolify dashboard:
- **Logs**: Real-time application logs
- **Metrics**: CPU, Memory, Network usage
- **Health**: Service health status

---

## 🔄 Auto-Deployment (CI/CD)

Enable automatic deployments when you push to GitHub:

1. Go to **"Source"** tab in Coolify
2. Enable **"Auto Deploy"**
3. Select **"Deploy on Push"**
4. Choose **branch**: `main`

Now every `git push` to main branch will automatically deploy! 🎉

---

## 🔧 Common Configuration Tasks

### Update Environment Variable

1. Go to **"Environment Variables"** in Coolify
2. Modify the variable
3. Click **"Restart"** (changes take effect immediately)

### Increase File Size Limit

Update `MAX_FILE_SIZE` environment variable:
- 100MB: `104857600`
- 200MB: `209715200`
- 500MB: `524288000`

### Configure Custom CORS

Update `CORS_ORIGIN` with your frontend domain:
```
CORS_ORIGIN=https://mysite.com,https://www.mysite.com
```

### View Application Logs

1. Go to **"Logs"** tab in Coolify
2. Filter by time range
3. Search for specific errors

### Scale Application

1. Go to **"Settings"** tab
2. Increase **"Replicas"** (for load balancing)
3. Configure **"Resource Limits"** (CPU/Memory)

---

## 🐛 Troubleshooting

### Build Fails - Dependencies Not Found

**Problem**: Missing system dependencies in Docker

**Solution**: Ensure Dockerfile includes all dependencies:
```dockerfile
RUN apt-get update && apt-get install -y \
    ffmpeg \
    imagemagick \
    libreoffice \
    inkscape \
    potrace
```

### Application Crashes - Port Error

**Problem**: `EADDRINUSE: address already in use`

**Solution**: Ensure `PORT` environment variable is set to `3000`

### File Upload Fails - Permission Denied

**Problem**: Cannot write to uploads directory

**Solution**: Check persistent storage is mounted correctly:
- Verify storage configuration in Coolify
- Check container logs: `docker exec -it <container> ls -la /usr/src/app/uploads`

### Conversion Fails - Command Not Found

**Problem**: FFmpeg or other tool not installed

**Solution**: 
1. Check build logs for installation errors
2. Verify dependencies endpoint: `/api/health/dependencies`
3. Rebuild application in Coolify

### High Memory Usage

**Problem**: Container using too much RAM

**Solution**:
1. Reduce file size limit (`MAX_FILE_SIZE`)
2. Decrease cleanup interval (`FILE_CLEANUP_INTERVAL_MS=1800000` for 30 min)
3. Set resource limits in Coolify

### CORS Errors in Browser

**Problem**: `Access-Control-Allow-Origin` error

**Solution**: Update `CORS_ORIGIN` to include your frontend domain:
```
CORS_ORIGIN=https://yourfrontend.com
```

---

## 📊 Performance Optimization

### 1. Enable Rate Limiting
Already configured! Adjust if needed:
```
RATE_LIMIT_MAX_REQUESTS=50     # Allow more requests
RATE_LIMIT_WINDOW_MS=900000    # 15-minute window
```

### 2. Optimize File Cleanup
Reduce cleanup interval for faster disk space recovery:
```
FILE_CLEANUP_INTERVAL_MS=1800000   # Every 30 minutes
FILE_MAX_AGE_MS=1800000            # Delete after 30 minutes
```

### 3. Resource Limits
Set in Coolify → Settings → Resource Limits:
- **Memory**: 1GB minimum, 2GB recommended
- **CPU**: 1 core minimum, 2 cores for heavy load

### 4. Multi-Instance Deployment
For high traffic:
1. Coolify → Settings → Replicas: `2` or `3`
2. Coolify handles load balancing automatically

---

## 🔐 Security Best Practices

### 1. Use Custom Domain with SSL
- Set up custom domain in Coolify
- Enable automatic SSL (Let's Encrypt)
- Force HTTPS redirects

### 2. Restrict CORS
Update `CORS_ORIGIN` to whitelist only trusted domains:
```
CORS_ORIGIN=https://trusteddomain.com
```

### 3. Set File Size Limits
Prevent abuse with reasonable limits:
```
MAX_FILE_SIZE=52428800  # 50MB default
```

### 4. Monitor Logs Regularly
Check Coolify logs for:
- Suspicious activity
- Failed conversions
- High error rates

### 5. Keep Dependencies Updated
Regularly rebuild in Coolify to get latest security patches:
1. Click **"Restart"** → **"Force Rebuild"**

---

## 📱 API Usage After Deployment

### From Frontend (JavaScript)

```javascript
const API_URL = 'https://api.yourdomain.com'; // Your Coolify URL

async function convertFile(file, conversionType) {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch(`${API_URL}/api/convert/${conversionType}`, {
    method: 'POST',
    body: formData
  });
  
  if (!response.ok) throw new Error('Conversion failed');
  
  return await response.blob();
}

// Usage
const convertedFile = await convertFile(myFile, 'png-to-webp');
```

### From cURL

```bash
# Replace YOUR_DOMAIN with your Coolify domain
API_URL="https://api.yourdomain.com"

# Convert image
curl -X POST \
  -F "file=@image.png" \
  $API_URL/api/convert/png-to-webp \
  -o converted.webp

# Convert audio
curl -X POST \
  -F "file=@audio.mp3" \
  $API_URL/api/convert/mp3-to-ogg \
  -o converted.ogg
```

---

## 🎓 Next Steps

1. ✅ **Monitor Performance**: Check Coolify metrics regularly
2. ✅ **Set Up Alerts**: Configure Coolify notifications for downtime
3. ✅ **Enable Auto-Deploy**: Push-to-deploy workflow
4. ✅ **Add Authentication**: Consider adding API key management
5. ✅ **Scale as Needed**: Increase replicas for high traffic
6. ✅ **Backup Configuration**: Export environment variables regularly

---

## 📞 Support Resources

- **Coolify Documentation**: [https://coolify.io/docs](https://coolify.io/docs)
- **Coolify Discord**: [https://coolify.io/discord](https://coolify.io/discord)
- **API Issues**: Check GitHub Issues or application logs

---

**Ready to deploy?** Follow steps 1-8 above and your API will be live in minutes! 🚀
