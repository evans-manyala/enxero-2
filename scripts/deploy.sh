#!/bin/bash

# Deployment script for Enxero Platform Frontend
# Usage: ./deploy.sh [staging|production]

set -e

ENVIRONMENT=${1:-staging}
APP_DIR="/opt/enxero-platform-frontend"
LOG_FILE="/var/log/enxero/deploy-$(date +%Y%m%d-%H%M%S).log"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR:${NC} $1" | tee -a "$LOG_FILE"
}

warn() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING:${NC} $1" | tee -a "$LOG_FILE"
}

# Validate environment
if [[ "$ENVIRONMENT" != "staging" && "$ENVIRONMENT" != "production" ]]; then
    error "Invalid environment. Use 'staging' or 'production'"
    exit 1
fi

log "🚀 Starting deployment to $ENVIRONMENT environment"

# Create log directory if it doesn't exist
mkdir -p /var/log/enxero

# Change to application directory
cd "$APP_DIR"

# Pre-deployment checks
log "🔍 Running pre-deployment checks..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    error "Docker is not running"
    exit 1
fi

# Check if compose file exists
if [[ ! -f "docker-compose.$ENVIRONMENT.yml" ]]; then
    error "Docker compose file for $ENVIRONMENT not found"
    exit 1
fi

# Check disk space (ensure at least 2GB free)
available_space=$(df /opt | tail -1 | awk '{print $4}')
if [[ $available_space -lt 2097152 ]]; then
    warn "Low disk space: $(($available_space / 1024))MB available"
fi

# Backup current state
log "💾 Creating backup..."
if docker ps | grep -q "enxero-frontend-$ENVIRONMENT"; then
    docker commit "enxero-frontend-$ENVIRONMENT" "enxero-frontend-$ENVIRONMENT:backup-$(date +%Y%m%d-%H%M%S)" || warn "Failed to create backup"
fi

# Pull latest image
log "📥 Pulling latest Docker image..."
if ! docker compose -f "docker-compose.$ENVIRONMENT.yml" pull frontend; then
    error "Failed to pull Docker image"
    exit 1
fi

# Health check function
health_check() {
    local max_attempts=30
    local attempt=1
    local url="http://localhost:3000"
    
    log "🏥 Running health check..."
    
    while [[ $attempt -le $max_attempts ]]; do
        if curl -sf "$url" > /dev/null 2>&1; then
            log "✅ Health check passed (attempt $attempt)"
            return 0
        fi
        
        log "⏳ Health check attempt $attempt/$max_attempts failed, waiting..."
        sleep 10
        ((attempt++))
    done
    
    error "❌ Health check failed after $max_attempts attempts"
    return 1
}

# Rolling deployment function
rolling_deployment() {
    log "🔄 Starting rolling deployment..."
    
    # Start new container
    docker compose -f "docker-compose.$ENVIRONMENT.yml" up -d frontend
    
    # Wait for container to be ready
    sleep 15
    
    # Run health check
    if health_check; then
        log "✅ New container is healthy"
        
        # Clean up old containers and images
        log "🧹 Cleaning up old resources..."
        docker container prune -f
        docker image prune -f
        
        return 0
    else
        error "❌ New container failed health check"
        return 1
    fi
}

# Rollback function
rollback() {
    error "🔄 Starting rollback procedure..."
    
    # Find the latest backup
    backup_image=$(docker images | grep "enxero-frontend-$ENVIRONMENT" | grep backup | head -1 | awk '{print $1":"$2}')
    
    if [[ -n "$backup_image" ]]; then
        log "📦 Rolling back to: $backup_image"
        
        # Stop current container
        docker compose -f "docker-compose.$ENVIRONMENT.yml" down frontend || true
        
        # Tag backup as current
        docker tag "$backup_image" "ghcr.io/enxero/enxero-platform-frontend:$ENVIRONMENT"
        
        # Start with backup image
        docker compose -f "docker-compose.$ENVIRONMENT.yml" up -d frontend
        
        # Health check after rollback
        if health_check; then
            warn "✅ Rollback successful"
        else
            error "❌ Rollback failed"
            exit 1
        fi
    else
        error "No backup image found for rollback"
        exit 1
    fi
}

# Main deployment logic
if rolling_deployment; then
    log "🎉 Deployment to $ENVIRONMENT completed successfully!"
    
    # Send success notification
    if [[ -n "${SLACK_WEBHOOK_URL:-}" ]]; then
        curl -X POST -H 'Content-type: application/json' \
            --data "{\"text\":\"✅ Frontend deployment to $ENVIRONMENT completed successfully!\"}" \
            "$SLACK_WEBHOOK_URL" || warn "Failed to send success notification"
    fi
else
    error "❌ Deployment failed, attempting rollback..."
    rollback
    
    # Send failure notification
    if [[ -n "${SLACK_WEBHOOK_URL:-}" ]]; then
        curl -X POST -H 'Content-type: application/json' \
            --data "{\"text\":\"❌ Frontend deployment to $ENVIRONMENT failed and rolled back\"}" \
            "$SLACK_WEBHOOK_URL" || warn "Failed to send failure notification"
    fi
    
    exit 1
fi

# Post-deployment tasks
log "📋 Running post-deployment tasks..."

# Update nginx configuration if needed
if ! nginx -t; then
    warn "Nginx configuration test failed"
else
    systemctl reload nginx
    log "✅ Nginx configuration reloaded"
fi

# Log container status
log "📊 Container status:"
docker ps | grep enxero-frontend || warn "No running containers found"

# Log resource usage
log "💽 Resource usage:"
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.MemPerc}}" | grep enxero-frontend || warn "No stats available"

log "🏁 Deployment process completed!"
log "📋 Logs saved to: $LOG_FILE"
