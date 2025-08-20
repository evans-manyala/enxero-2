#!/bin/bash

# EC2 Initial Setup Script for Enxero Platform Frontend
# Run this script as root on your Ubuntu EC2 instance

set -e

echo "🚀 Starting Enxero Platform Frontend Server Setup..."

# Update system packages
echo "📦 Updating system packages..."
apt update && apt upgrade -y

# Install required packages
echo "🔧 Installing required packages..."
apt install -y \
    curl \
    wget \
    git \
    unzip \
    software-properties-common \
    apt-transport-https \
    ca-certificates \
    gnupg \
    lsb-release \
    nginx \
    ufw \
    fail2ban

# Install Docker
echo "🐳 Installing Docker..."
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Install Docker Compose
echo "📝 Installing Docker Compose..."
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Add user to docker group
usermod -aG docker ubuntu

# Create application directory
echo "📁 Creating application directories..."
mkdir -p /opt/enxero-platform-frontend
mkdir -p /var/log/enxero
chown -R ubuntu:ubuntu /opt/enxero-platform-frontend
chown -R ubuntu:ubuntu /var/log/enxero

# Configure Nginx
echo "🌐 Configuring Nginx..."
cat > /etc/nginx/sites-available/enxero-frontend << 'EOF'
# Staging Environment
server {
    listen 80;
    server_name staging.enxero.com;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private must-revalidate;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static file caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Health check endpoint
    location /health {
        access_log off;
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
    }
}

# Production Environment
server {
    listen 80;
    server_name app.enxero.com;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private must-revalidate;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static file caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Health check endpoint
    location /health {
        access_log off;
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
    }
}
EOF

# Enable the site
ln -sf /etc/nginx/sites-available/enxero-frontend /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Test nginx configuration
nginx -t

# Configure UFW firewall
echo "🔒 Configuring firewall..."
ufw --force enable
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 'Nginx Full'
ufw allow 80
ufw allow 443

# Configure fail2ban
echo "🛡️ Configuring fail2ban..."
cat > /etc/fail2ban/jail.local << 'EOF'
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 5

[sshd]
enabled = true
port = ssh
logpath = /var/log/auth.log
maxretry = 3

[nginx-http-auth]
enabled = true
port = http,https
logpath = /var/log/nginx/error.log

[nginx-limit-req]
enabled = true
port = http,https
logpath = /var/log/nginx/error.log
maxretry = 10
EOF

# Create application user and setup directories
echo "👤 Setting up application user..."
if ! id -u "enxero" > /dev/null 2>&1; then
    useradd -r -s /bin/false enxero
fi

# Setup Docker networks
echo "🌐 Setting up Docker networks..."
su - ubuntu -c "docker network create enxero-network || true"

# Setup log rotation
echo "📜 Setting up log rotation..."
cat > /etc/logrotate.d/enxero << 'EOF'
/var/log/enxero/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 0644 ubuntu ubuntu
    postrotate
        docker kill -s USR1 enxero-frontend-staging enxero-frontend-prod 2>/dev/null || true
    endscript
}
EOF

# Install Certbot for SSL
echo "🔐 Installing Certbot for SSL..."
snap install core; snap refresh core
snap install --classic certbot
ln -sf /snap/bin/certbot /usr/bin/certbot

# Setup monitoring script
echo "📊 Setting up monitoring..."
cat > /opt/enxero-platform-frontend/health-check.sh << 'EOF'
#!/bin/bash

# Health check script
check_service() {
    local service_name=$1
    local url=$2
    
    if curl -sf "$url" > /dev/null 2>&1; then
        echo "✅ $service_name is healthy"
    else
        echo "❌ $service_name is unhealthy"
        # Send alert or restart service
        docker restart "$service_name" || true
    fi
}

# Check services
check_service "enxero-frontend-staging" "http://localhost:3000"
check_service "nginx" "http://localhost:80"

# Check disk space
disk_usage=$(df / | awk 'NR==2{printf "%.0f", $5}')
if [ "$disk_usage" -gt 80 ]; then
    echo "⚠️ Disk usage is at ${disk_usage}%"
fi

# Check memory usage
memory_usage=$(free | grep Mem | awk '{printf "%.0f", $3/$2 * 100.0}')
if [ "$memory_usage" -gt 80 ]; then
    echo "⚠️ Memory usage is at ${memory_usage}%"
fi
EOF

chmod +x /opt/enxero-platform-frontend/health-check.sh

# Setup cron job for health checks
echo "⏰ Setting up health check cron job..."
(crontab -l 2>/dev/null; echo "*/5 * * * * /opt/enxero-platform-frontend/health-check.sh >> /var/log/enxero/health-check.log 2>&1") | crontab -

# Start services
echo "🔄 Starting services..."
systemctl enable docker
systemctl start docker
systemctl enable nginx
systemctl start nginx
systemctl enable fail2ban
systemctl start fail2ban

# Create initial environment files
echo "📝 Creating environment files..."
cat > /opt/enxero-platform-frontend/.env.staging << 'EOF'
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://staging-api.enxero.com/api/v1
NEXT_PUBLIC_APP_URL=https://staging.enxero.com
EOF

cat > /opt/enxero-platform-frontend/.env.production << 'EOF'
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://api.enxero.com/api/v1
NEXT_PUBLIC_APP_URL=https://app.enxero.com
EOF

chown -R ubuntu:ubuntu /opt/enxero-platform-frontend

echo "✅ Server setup completed!"
echo ""
echo "Next steps:"
echo "1. Configure your domain DNS to point to this server"
echo "2. Run: sudo certbot --nginx -d staging.enxero.com -d app.enxero.com"
echo "3. Set up GitHub secrets for CI/CD deployment"
echo "4. Deploy your application using GitHub Actions"
echo ""
echo "Useful commands:"
echo "- Check logs: docker logs enxero-frontend-staging"
echo "- View health: /opt/enxero-platform-frontend/health-check.sh"
echo "- Nginx status: systemctl status nginx"
echo "- Docker status: docker ps"
