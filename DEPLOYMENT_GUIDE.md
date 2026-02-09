# Deployment Guide

## 🚀 Pre-Deployment Checklist

Before deploying, ensure:
- [ ] `npm run build` completes without errors
- [ ] All personal information is updated
- [ ] Images are optimized
- [ ] `npm run preview` works locally
- [ ] Mobile responsive design tested
- [ ] All links are functional
- [ ] Dark mode works correctly

## 📦 Create Production Build

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

### Verify Build
```bash
npm run preview
```

Test the production build locally at the preview URL.

---

## 🌐 Deployment Options

### ⭐ Option 1: Vercel (Recommended - Easiest)

Vercel is the optimal choice for Vite/React apps.

#### Prerequisites
- GitHub account
- Free Vercel account

#### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/Portfolio.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Done!**
   - Vercel auto-detects Vite
   - Automatic deployments on git push
   - Your site is live!

#### Auto-Deployment
Every time you push to main:
```bash
git add .
git commit -m "Update portfolio"
git push
```
Vercel automatically rebuilds and deploys!

#### Custom Domain
1. Go to project settings
2. Domains section
3. Add your custom domain
4. Follow DNS instructions

---

### Option 2: Netlify

Netlify is user-friendly with great build features.

#### Steps

1. **Push to GitHub** (same as Vercel step 1)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select "GitHub"
   - Authorize and select your repository

3. **Configure Build**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

4. **Done!**
   - Your site is live
   - Auto-deploys on git push

#### Environment Variables
1. Go to Site settings
2. Build & deploy → Environment
3. Add any environment variables needed

---

### Option 3: GitHub Pages

Deploy directly from GitHub for free.

#### Steps

1. **Update vite.config.js**
   ```js
   export default defineConfig({
     base: '/Portfolio/', // Replace with your repo name
     // ... rest of config
   })
   ```

2. **Add Deploy Script**
   Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && git add dist && git commit -m 'Deploy' && git push"
   }
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages"
   - Source: Deploy from branch
   - Branch: main, folder: /root (or build script)

4. **Deploy**
   ```bash
   npm run build
   git add dist
   git commit -m "Deploy to GitHub Pages"
   git push
   ```

5. **Visit**
   - Your site: `https://username.github.io/Portfolio`

---

### Option 4: Traditional Hosting (Hostinger, GoDaddy, etc.)

For shared hosting or dedicated servers.

#### Steps

1. **Build locally**
   ```bash
   npm run build
   ```

2. **Upload `dist/` folder**
   - Use FTP, File Manager, or Git
   - Upload contents of `dist/` to `public_html/` or root

3. **Configure 404 handling** (for SPA)
   - Create `.htaccess` in root:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

4. **Done!**
   - Visit your domain
   - Your portfolio is live

---

## 📝 Environment Variables Setup

### Create `.env.local`
```bash
cp .env.example .env.local
```

### Edit `.env.local`
```env
VITE_NAME=Your Name
VITE_EMAIL=your.email@example.com
VITE_GITHUB_USERNAME=your_username
# ... other variables
```

### Using Variables
```jsx
const name = import.meta.env.VITE_NAME;
```

---

## 🔐 Security Checklist

- [ ] No API keys in code
- [ ] Use environment variables for sensitive data
- [ ] HTTPS enabled (all modern hosts provide this)
- [ ] Content Security Policy set
- [ ] No stored passwords or tokens

---

## 🚀 Post-Deployment

### Verify Everything
1. Test all links work
2. Check images load
3. Test dark mode
4. Test mobile view
5. Check animations perform well
6. Verify form submissions (if any)

### Monitor Performance
Use:
- [Google PageSpeed Insights](https://pagespeed.web.dev)
- [WebPageTest](https://www.webpagetest.org)
- [GTmetrix](https://gtmetrix.com)

### Set Up Analytics (Optional)
```bash
npm install react-ga4
```

Add to `main.jsx`:
```jsx
import ReactGA from 'react-ga4';
ReactGA.initialize('G-XXXXXXXXXX');
```

---

## 🔄 Updating After Deployment

### Make Changes
```bash
# Edit files locally
# Test with npm run dev
# Build
npm run build
# Commit and push
git add .
git commit -m "Update portfolio"
git push
```

### Auto-Deploy
Vercel/Netlify automatically redeploy on git push!

---

## 🆘 Common Deployment Issues

### Issue: Build Fails
**Solution:**
```bash
npm run build  # Check error messages
npm install    # Reinstall dependencies
```

### Issue: Images Don't Load
**Solution:**
- Check image paths are relative: `./image.jpg` not `/Portfolio/image.jpg`
- Verify images exist in public or inline

### Issue: 404 on page refresh
**Solution:**
- Configure server to serve index.html for all routes
- .htaccess for Apache (already provided above)

### Issue: Styles missing
**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Check `dist/` assets folder exists
- Verify build completed successfully

---

## 📊 Performance Optimization

### Before Deployment

1. **Optimize Images**
   ```bash
   # Use online tools like TinyPNG or ImageOptim
   ```

2. **Check Bundle Size**
   ```bash
   npm run build
   # Check dist/ folder size
   ```

3. **Test Performance**
   - Use Lighthouse in DevTools
   - Target scores: 90+

### Monitor After Deployment

Use [Vercel Analytics](https://vercel.com/analytics) or Google Analytics to track:
- Page load times
- User engagement
- Device usage
- Geographic distribution

---

## 🎯 Domain Setup

### Custom Domain Options

1. **Buy Domain**
   - Namecheap, GoDaddy, Google Domains, etc.

2. **Point to Hosting**
   - For Vercel/Netlify: Follow their DNS setup
   - For shared hosting: Update A records

3. **Enable HTTPS**
   - Most hosts auto-enable
   - Vercel/Netlify provide free SSL

### Example DNS Setup (Vercel)
```
Type: A
Name: @
Value: 76.76.19.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

## 📈 SEO After Deployment

### Essential Meta Tags
Updated in `index.html`:
```html
<meta name="description" content="Your description">
<meta name="keywords" content="React, Developer, Portfolio">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:image" content="preview-image.jpg">
```

### Submit to Search Engines
1. [Google Search Console](https://search.google.com/search-console)
2. [Bing Webmaster Tools](https://www.bing.com/webmasters)
3. Submit sitemap and URL

### Monitor Rankings
- Use Google Search Console
- Track keyword rankings
- Monitor traffic

---

## 💰 Cost Breakdown

| Service | Cost | Notes |
|---------|------|-------|
| Vercel | Free | $20/mo for Pro |
| Netlify | Free | $19/mo for Pro |
| GitHub Pages | Free | Limited features |
| Custom Domain | $10-15/yr | From domain registrar |
| Premium Hosting | $5-50/mo | Depends on provider |

---

## 🎓 Deployment Best Practices

1. ✅ Keep main branch deployment-ready
2. ✅ Test locally before pushing
3. ✅ Use meaningful commit messages
4. ✅ Monitor after deployment
5. ✅ Get feedback from users
6. ✅ Update portfolio regularly
7. ✅ Keep dependencies updated
8. ✅ Backup important files

---

## 📞 Deployment Support

### Having Issues?

1. **Check Hosting Docs**
   - Each platform has comprehensive guides

2. **Community Help**
   - Stack Overflow
   - GitHub Discussions
   - Reddit r/webdev

3. **Official Documentation**
   - [Vercel Docs](https://vercel.com/docs)
   - [Netlify Docs](https://docs.netlify.com)
   - [Vite Docs](https://vitejs.dev)

---

## 🎉 Success Tips

1. **Go live early** - You can always update
2. **Share your portfolio** - LinkedIn, Twitter, etc.
3. **Get feedback** - Iterate and improve
4. **Keep updating** - Add new projects regularly
5. **Monitor analytics** - See what resonates

---

**Congratulations on deploying your portfolio! 🎉**

*Next step: Share it with the world!*
