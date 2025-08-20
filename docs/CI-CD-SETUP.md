# Enxero Platform Frontend CI/CD Setup Guide

## 🚀 CI/CD Pipeline Overview

This setup provides a complete CI/CD pipeline for the Enxero Platform frontend with:

- **Automated testing** on every push to non-main branches
- **Docker containerization** for consistent deployments
- **Staging and production environments** with automatic deployment
- **Security scanning** and quality checks
- **Rolling deployments** with health checks and rollback capabilities

## 📋 Prerequisites

### 1. EC2 Instance Setup
- Ubuntu 20.04 LTS or later
- Minimum 2GB RAM, 2 vCPU
- At least 20GB storage
- Security groups allowing ports 22, 80, 443

### 2. Domain Configuration
- Point your domains to the EC2 instance:
  - `staging.enxero.com` → EC2 IP
  - `app.enxero.com` → EC2 IP

## 🛠️ Server Setup

### 1. Initial Server Configuration

SSH into your EC2 instance and run the setup script:

```bash
# Download and run the setup script
wget https://raw.githubusercontent.com/your-repo/enxero-platform/main/enxero-platform/scripts/setup-server.sh
chmod +x setup-server.sh
sudo ./setup-server.sh
```

### 2. SSL Certificate Setup

After DNS propagation, configure SSL certificates:

```bash
sudo certbot --nginx -d staging.enxero.com -d app.enxero.com
```

### 3. Docker Login

Configure Docker to pull from GitHub Container Registry:

```bash
echo $GITHUB_TOKEN | docker login ghcr.io -u $GITHUB_USERNAME --password-stdin
```

## 🔧 GitHub Setup

### 1. Repository Secrets

Add these secrets to your GitHub repository:

```bash
# Staging Environment
STAGING_HOST=your-staging-server-ip
STAGING_USERNAME=ubuntu
STAGING_SSH_KEY=your-private-ssh-key
STAGING_PORT=22

# Production Environment  
PRODUCTION_HOST=your-production-server-ip
PRODUCTION_USERNAME=ubuntu
PRODUCTION_SSH_KEY=your-private-ssh-key
PRODUCTION_PORT=22

# Notifications (optional)
SLACK_WEBHOOK_URL=your-slack-webhook-url
SNYK_TOKEN=your-snyk-token-for-security-scanning
```

### 2. Repository Variables

Add these variables to your GitHub repository:

```bash
# Environment URLs
NEXT_PUBLIC_API_URL=https://api.enxero.com/api/v1
NEXT_PUBLIC_APP_URL=https://app.enxero.com
```

### 3. Branch Protection Rules

Configure branch protection for `main` and `develop` branches:

- Require pull request reviews
- Require status checks to pass
- Require branches to be up to date
- Include administrators

## 🌊 Workflow Triggers

The CI/CD pipeline triggers on:

### Development Branches
```bash
# Any push to these branches triggers the full pipeline
- develop
- staging  
- feature/*
```

### Production
```bash
# Pushes to main trigger production deployment
- main
```

## 📊 Pipeline Stages

### 1. **Test & Build**
- Multi-node testing (Node 18.x, 20.x)
- ESLint code quality checks
- TypeScript type checking
- Production build verification
- Artifact upload

### 2. **Security Scan**
- npm audit for vulnerabilities
- Snyk security analysis
- Dependency vulnerability scanning

### 3. **Docker Build & Push**
- Multi-stage Docker build
- Image optimization
- Push to GitHub Container Registry
- Image caching for faster builds

### 4. **Deploy Staging**
- Automatic deployment on `develop`/`staging` branches
- Rolling deployment with health checks
- Smoke tests post-deployment

### 5. **Deploy Production**
- Manual approval required (GitHub Environment protection)
- Automatic deployment on `main` branch
- Rolling deployment with extended health checks
- Rollback capability

## 🏃‍♂️ Manual Deployment

For manual deployments, use the deployment script:

```bash
# Deploy to staging
sudo -u ubuntu /opt/enxero-platform-frontend/scripts/deploy.sh staging

# Deploy to production
sudo -u ubuntu /opt/enxero-platform-frontend/scripts/deploy.sh production
```

## 📈 Monitoring & Health Checks

### Automated Health Checks
- Runs every 5 minutes via cron
- Checks application and nginx status
- Monitors disk and memory usage
- Automatic restart on failure

### Manual Health Check
```bash
/opt/enxero-platform-frontend/health-check.sh
```

### View Logs
```bash
# Application logs
docker logs enxero-frontend-staging
docker logs enxero-frontend-prod

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# Deployment logs
tail -f /var/log/enxero/deploy-*.log

# Health check logs
tail -f /var/log/enxero/health-check.log
```

## 🔄 Common Operations

### Rollback Deployment
```bash
# Automatic rollback is built into the deployment script
# Manual rollback:
docker tag enxero-frontend-staging:backup-TIMESTAMP ghcr.io/enxero/enxero-platform-frontend:staging
docker compose -f docker-compose.staging.yml up -d frontend
```

### Scale Application
```bash
# Update docker-compose file with replicas
docker compose -f docker-compose.staging.yml up -d --scale frontend=3
```

### View Resource Usage
```bash
docker stats
htop
df -h
free -h
```

## 🚨 Troubleshooting

### Common Issues

1. **Deployment Fails**
   ```bash
   # Check Docker status
   docker ps
   docker logs enxero-frontend-staging
   
   # Check disk space
   df -h
   
   # Check memory
   free -h
   ```

2. **SSL Certificate Issues**
   ```bash
   # Renew certificates
   sudo certbot renew
   
   # Test nginx config
   sudo nginx -t
   sudo systemctl reload nginx
   ```

3. **Application Not Responding**
   ```bash
   # Restart application
   docker compose -f docker-compose.staging.yml restart frontend
   
   # Check nginx
   sudo systemctl status nginx
   sudo systemctl restart nginx
   ```

### Recovery Procedures

1. **Complete System Recovery**
   ```bash
   # Stop all containers
   docker compose -f docker-compose.staging.yml down
   docker compose -f docker-compose.prod.yml down
   
   # Start fresh
   docker system prune -a
   git pull origin main
   /opt/enxero-platform-frontend/scripts/deploy.sh staging
   ```

## 📞 Support

For issues with the CI/CD pipeline:

1. Check GitHub Actions logs
2. Review server logs
3. Verify DNS and SSL configuration
4. Check resource usage
5. Contact the development team

## 🔐 Security Best Practices

1. **Regular Updates**
   ```bash
   # Update system packages monthly
   sudo apt update && sudo apt upgrade
   
   # Update Docker images weekly
   docker compose pull
   ```

2. **Backup Strategy**
   - Automated container backups before deployment
   - Regular system snapshots
   - Configuration backups

3. **Monitoring**
   - Set up CloudWatch or similar monitoring
   - Configure alerts for high resource usage
   - Monitor SSL certificate expiration

## 📚 Additional Resources

- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Nginx Configuration Guide](https://nginx.org/en/docs/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
