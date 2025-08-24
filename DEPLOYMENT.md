# Deployment Guide

This guide provides step-by-step instructions for deploying your portfolio website to various hosting platforms.

## 🚀 Deployment Options

### 1. GitHub Pages (Free)

**Perfect for:** Static portfolio websites, no backend needed

**Steps:**

1. **Create GitHub repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Create GitHub Action workflow:**
   Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages
   
   on:
     push:
       branches: [ main ]
   
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: 18
             cache: 'npm'
         - run: npm install
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. **Enable GitHub Pages:**
   - Go to repository Settings > Pages
   - Select "GitHub Actions" as source
   - Your site will be available at `https://YOUR_USERNAME.github.io/YOUR_REPO`

### 2. Netlify (Free Tier Available)

**Perfect for:** Static sites with easy deployment and custom domains

**Steps:**

1. **Build your site:**
   ```bash
   npm run build
   ```

2. **Deploy options:**
   
   **Option A: Drag & Drop**
   - Go to [netlify.com](https://netlify.com)
   - Drag the `dist/` folder to the deploy area
   
   **Option B: Git Integration**
   - Connect your GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

3. **Custom domain (optional):**
   - Add your domain in Netlify dashboard
   - Update DNS settings as instructed

### 3. Vercel (Free Tier Available)

**Perfect for:** React applications with automatic deployments

**Steps:**

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Or use Git integration:**
   - Import project from GitHub at [vercel.com](https://vercel.com)
   - Build settings:
     - Framework: Vite
     - Build command: `npm run build`
     - Output directory: `dist`

### 4. Cloudflare Pages (Free)

**Perfect for:** Fast global CDN with great performance

**Steps:**

1. **Connect repository:**
   - Go to [pages.cloudflare.com](https://pages.cloudflare.com)
   - Connect your GitHub account
   - Select your repository

2. **Build settings:**
   - Framework: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`

3. **Deploy:**
   - Cloudflare will automatically build and deploy
   - Custom domain available in dashboard

### 5. Replit Deployments

**Perfect for:** Quick deployment with full-stack support

**Steps:**

1. **Static Deployment (Recommended for portfolio):**
   - Click "Deploy" button in Replit
   - Choose "Static Deployment"
   - Replit automatically builds and hosts your site
   - Get a `.replit.app` domain

2. **Autoscale Deployment (If you need backend):**
   - Click "Deploy" → "Autoscale Deployment"
   - Supports both frontend and backend
   - Scales automatically based on traffic

## 🔧 Build Configuration

### For GitHub Pages with custom domain:

Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/your-repo-name/', // Only if using GitHub Pages without custom domain
  // ... rest of config
})
```

### For custom domain deployments:

Keep `vite.config.ts` as is (base: '/').

## 📝 Environment Variables

For platforms that support environment variables:

```bash
# Optional: Contact form integration
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# Optional: Analytics
VITE_GA_TRACKING_ID=your_google_analytics_id
```

## 🌐 Custom Domain Setup

### For any platform:

1. **Purchase a domain** (Namecheap, GoDaddy, etc.)

2. **Update DNS records:**
   ```
   Type: CNAME
   Name: www
   Value: your-platform-url.com
   
   Type: A
   Name: @
   Value: [Platform's IP addresses]
   ```

3. **Configure in platform dashboard:**
   - Add custom domain in hosting platform
   - Enable HTTPS (usually automatic)

## 🔒 Security Headers

Add to `public/_headers` (Netlify) or configure in platform:
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
```

## 📊 Performance Optimization

### Pre-deployment checklist:

- [ ] Optimize images (use WebP format)
- [ ] Minify CSS and JavaScript (automatic with build)
- [ ] Enable gzip compression
- [ ] Set up CDN (most platforms include this)
- [ ] Test on mobile devices
- [ ] Check loading speed with Lighthouse

## 🚨 Troubleshooting

### Common issues:

1. **Build fails:**
   - Check Node.js version (18+ required)
   - Clear cache: `rm -rf node_modules package-lock.json && npm install`

2. **Routing issues:**
   - Add `_redirects` file for SPA routing:
     ```
     /*    /index.html   200
     ```

3. **Assets not loading:**
   - Check base URL configuration
   - Verify build output directory

4. **Environment variables not working:**
   - Ensure variables start with `VITE_`
   - Check platform-specific configuration

## 📈 Monitoring

### Set up monitoring:

1. **Google Analytics:**
   - Add tracking ID to environment variables
   - Include analytics script in HTML

2. **Performance monitoring:**
   - Use platform-specific analytics
   - Monitor Core Web Vitals

3. **Uptime monitoring:**
   - Use services like UptimeRobot
   - Set up alerts for downtime

---

Choose the deployment option that best fits your needs and budget. All options provide excellent performance for a portfolio website.