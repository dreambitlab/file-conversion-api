# Quick Docker Commands
# File Converter Backend - Docker Build & Run Script

Write-Host "`n=== File Converter Docker Setup ===`n" -ForegroundColor Cyan

# Check if Docker is running
Write-Host "Checking Docker status..." -ForegroundColor Yellow
try {
    $dockerVersion = docker --version
    Write-Host "✓ Docker installed: $dockerVersion" -ForegroundColor Green
    
    docker ps | Out-Null
    Write-Host "✓ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "✗ Docker is not running!" -ForegroundColor Red
    Write-Host "  Please start Docker Desktop and try again." -ForegroundColor Yellow
    exit 1
}

# Menu
Write-Host "`nWhat would you like to do?" -ForegroundColor Cyan
Write-Host "1. Build and run with Docker Compose (Recommended)"
Write-Host "2. Build image only"
Write-Host "3. Run existing image"
Write-Host "4. Stop and remove container"
Write-Host "5. View logs"
Write-Host "6. Clean everything (remove all)"
Write-Host "Q. Quit"

$choice = Read-Host "`nEnter your choice"

switch ($choice) {
    "1" {
        Write-Host "`nBuilding and starting with Docker Compose..." -ForegroundColor Yellow
        docker-compose up --build
    }
    "2" {
        Write-Host "`nBuilding Docker image..." -ForegroundColor Yellow
        docker build -t file-converter-backend:latest .
        if ($LASTEXITCODE -eq 0) {
            Write-Host "`n✓ Image built successfully!" -ForegroundColor Green
            Write-Host "  Run with: docker run -d -p 3000:3000 file-converter-backend:latest" -ForegroundColor Cyan
        }
    }
    "3" {
        Write-Host "`nStarting container..." -ForegroundColor Yellow
        docker run -d `
            --name file-converter `
            -p 3000:3000 `
            -e NODE_ENV=production `
            -v ${PWD}/uploads:/usr/src/app/uploads `
            --restart unless-stopped `
            file-converter-backend:latest
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "`n✓ Container started!" -ForegroundColor Green
            Write-Host "  Access at: http://localhost:3000/" -ForegroundColor Cyan
            Write-Host "  View logs: docker logs -f file-converter" -ForegroundColor Cyan
        }
    }
    "4" {
        Write-Host "`nStopping and removing container..." -ForegroundColor Yellow
        docker stop file-converter
        docker rm file-converter
        Write-Host "✓ Container removed" -ForegroundColor Green
    }
    "5" {
        Write-Host "`nShowing logs (Ctrl+C to exit)..." -ForegroundColor Yellow
        docker logs -f file-converter
    }
    "6" {
        Write-Host "`nWARNING: This will remove everything!" -ForegroundColor Red
        $confirm = Read-Host "Are you sure? (yes/no)"
        if ($confirm -eq "yes") {
            Write-Host "Cleaning up..." -ForegroundColor Yellow
            docker-compose down -v
            docker system prune -a -f
            Write-Host "✓ Everything cleaned" -ForegroundColor Green
        }
    }
    "Q" {
        Write-Host "Goodbye!" -ForegroundColor Cyan
        exit 0
    }
    default {
        Write-Host "Invalid choice!" -ForegroundColor Red
    }
}

Write-Host ""
