# 🚀 Deploy Casa da Vó Lu Website to VPS

## Quick Deploy via Coolify

### Step 1: Push to GitHub

```bash
cd d:\code\agents\Wealth_2026_research\casa_da_vo_lu\website
git init
git add .
git commit -m "Casa da Vó Lu - Website + Agent Prompt"
git remote add origin https://github.com/YOUR_USERNAME/casa-da-vo-lu.git
git push -u origin main
```

### Step 2: Add to Coolify

1. Go to your Coolify dashboard: `http://72.60.142.28:8000` (or your Coolify URL)
2. Click "New Resource" → "Docker"
3. Select your GitHub repository
4. Set:
   - **Port**: 80
   - **Domain**: casadavolu.yourdomain.com (or use IP)
5. Click "Deploy"

### Step 3: Access

- **Main Website**: `https://casadavolu.yourdomain.com/`
- **Agent Prompt Page**: `https://casadavolu.yourdomain.com/agent.html`
- **JSON Data**: `https://casadavolu.yourdomain.com/agent-data.json`

---

## Alternative: Direct Deploy via SCP

### Step 1: Copy files to VPS

```bash
scp -r d:\code\agents\Wealth_2026_research\casa_da_vo_lu\website\* root@72.60.142.28:/var/www/casadavolu/
```

### Step 2: Configure Nginx on VPS

```bash
ssh root@72.60.142.28

# Create nginx config
cat > /etc/nginx/sites-available/casadavolu << 'EOF'
server {
    listen 80;
    server_name casadavolu.yourdomain.com;

    root /var/www/casadavolu;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # Enable CORS for agent data
    location /agent-data.json {
        add_header Access-Control-Allow-Origin *;
    }
}
EOF

# Enable site
ln -s /etc/nginx/sites-available/casadavolu /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

### Step 3: SSL (Optional but recommended)

```bash
certbot --nginx -d casadavolu.yourdomain.com
```

---

## Files Included

| File              | Purpose                              |
| ----------------- | ------------------------------------ |
| `index.html`      | Main property listing page           |
| `agent.html`      | **Master prompt page for AI agents** |
| `agent-data.json` | **Structured data for agents**       |
| `css/styles.css`  | Website styling                      |
| `js/main.js`      | Interactivity                        |
| `assets/`         | All enhanced photos                  |
| `Dockerfile`      | For container deployment             |

---

## For Your Computer-Use Agent

1. Deploy this website
2. Give your agent the URL: `https://YOUR_DOMAIN/agent.html`
3. The agent can:
   - Read the master prompt
   - Fetch `agent-data.json` for structured data
   - Download photos from `/assets/`
   - Follow instructions to post on all platforms

**Master Prompt Location**: `/agent.html` (copy button included)
**Data Endpoint**: `/agent-data.json`
