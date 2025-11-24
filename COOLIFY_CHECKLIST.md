# 🚀 Coolify Deployment Checklist

Use this checklist to ensure a smooth deployment to Coolify.

## Pre-Deployment Checklist

### 1. Git Repository Setup
- [ ] Code pushed to GitHub/GitLab/Bitbucket
- [ ] Repository is accessible (public or deploy key configured)
- [ ] All required files are committed:
  - [ ] `Dockerfile`
  - [ ] `nixpacks.toml`
  - [ ] `package.json`
  - [ ] `src/` directory
  - [ ] `.dockerignore`
  - [ ] `COOLIFY_DEPLOY.md`

### 2. Coolify Instance Ready
- [ ] Coolify instance is running and accessible
- [ ] You have admin access to Coolify dashboard
- [ ] Server has sufficient resources (2GB RAM minimum recommended)

### 3. Domain Configuration (Optional)
- [ ] Domain DNS configured (if using custom domain)
- [ ] A record points to Coolify server IP

---

## Deployment Checklist

### 4. Create Application in Coolify
- [ ] New Application created
- [ ] Git repository connected
- [ ] Build pack set to **Dockerfile**
- [ ] Port set to **3000**

### 5. Environment Variables Configured
Copy these to Coolify Environment Variables:

```bash
NODE_ENV=production
PORT=3000
MAX_FILE_SIZE=52428800
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=20
CORS_ORIGIN=*  # ⚠️ Change to your domain in production!
FILE_CLEANUP_INTERVAL_MS=3600000
FILE_MAX_AGE_MS=3600000
```

- [ ] All environment variables added
- [ ] `CORS_ORIGIN` updated to your domain (if applicable)
- [ ] Variables saved in Coolify

### 6. Persistent Storage Configured
**CRITICAL: Without this, uploads will be lost on redeployment!**

- [ ] Storage created in Coolify
- [ ] Source path: `/var/lib/coolify/volumes/file-conversion-uploads`
- [ ] Destination path: `/usr/src/app/uploads`
- [ ] Type: Volume
- [ ] Storage mounted to application

### 7. Health Check Configured (Recommended)
- [ ] Health check enabled
- [ ] Method: `GET`
- [ ] Endpoint: `/api/health`
- [ ] Interval: `30s`
- [ ] Timeout: `10s`
- [ ] Retries: `3`

### 8. Domain & SSL (Optional)
- [ ] Custom domain added
- [ ] SSL certificate generation enabled
- [ ] DNS configured and propagated

### 9. Initial Deployment
- [ ] Click **Deploy** button
- [ ] Monitor build logs for errors
- [ ] Wait for "Deployment successful" message

---

## Post-Deployment Verification

### 10. Health Check
Test the health endpoint:

```bash
curl https://your-coolify-domain.com/api/health
```

- [ ] Returns `{"status":"healthy"}`
- [ ] HTTP status code: 200

### 11. Dependencies Check
Verify all system dependencies are installed:

```bash
curl https://your-coolify-domain.com/api/health/dependencies
```

- [ ] FFmpeg: installed
- [ ] Sharp: installed
- [ ] LibreOffice: installed
- [ ] All dependencies show "installed"

### 12. Test File Conversion
Test at least 2 conversion endpoints:

**Test 1: PNG to WEBP**
```bash
curl -X POST \
  -F "file=@test-image.png" \
  https://your-domain.com/api/convert/png-to-webp \
  -o test-output.webp
```
- [ ] Conversion successful
- [ ] Output file created and valid

**Test 2: MP3 to OGG**
```bash
curl -X POST \
  -F "file=@test-audio.mp3" \
  https://your-domain.com/api/convert/mp3-to-ogg \
  -o test-output.ogg
```
- [ ] Conversion successful
- [ ] Output file created and valid

### 13. Monitor Application
- [ ] Check Coolify logs for errors
- [ ] Verify memory usage is reasonable
- [ ] Check CPU usage
- [ ] Monitor health check status (should be green)

### 14. Auto-Deploy Setup (Optional)
- [ ] Auto-deploy enabled in Coolify
- [ ] Deploy on push configured
- [ ] Test: Make a small change and push to Git
- [ ] Verify automatic deployment works

---

## Production Hardening Checklist

### Security
- [ ] `CORS_ORIGIN` restricted to your frontend domain
- [ ] SSL/HTTPS enabled
- [ ] Rate limiting configured appropriately
- [ ] File size limits set (`MAX_FILE_SIZE`)

### Performance
- [ ] Resource limits set in Coolify (if needed)
- [ ] File cleanup interval appropriate (`FILE_CLEANUP_INTERVAL_MS`)
- [ ] Consider scaling (multiple replicas) for high traffic

### Monitoring
- [ ] Application logs monitored regularly
- [ ] Coolify alerts configured (optional)
- [ ] Health check dashboard reviewed

### Backup
- [ ] Environment variables exported/documented
- [ ] Git repository backed up
- [ ] Coolify configuration documented

---

## Troubleshooting

If something goes wrong, check:

1. **Build fails**: Review build logs in Coolify
2. **Container crashes**: Check application logs
3. **Health check fails**: Test `/api/health` endpoint manually
4. **Conversion fails**: Verify `/api/health/dependencies`
5. **CORS errors**: Update `CORS_ORIGIN` environment variable
6. **Files lost on redeploy**: Verify persistent storage is configured

See [COOLIFY_DEPLOY.md](COOLIFY_DEPLOY.md) for detailed troubleshooting guide.

---

## ✅ Deployment Complete!

Once all items are checked, your File Conversion API is live on Coolify! 🎉

**Next Steps:**
- Share the API URL with your frontend team
- Update frontend to use the new API endpoint
- Monitor performance and adjust resources as needed
- Set up regular backups and monitoring

**API URL:** `https://your-coolify-domain.com/api/convert/{conversion-type}`
