# Production Deployment Guide - Deepali Furniture Mall

## 📋 Quick Start for Production

### Environment Variables (.env.production)
```
VITE_API_URL=https://deepalifrnitures.com
NODE_ENV=production
```

### Domain Setup
Before deploying, update these files with your actual domain:

**1. Update index.html**
```html
<!-- Line 14: Update canonical -->
<link rel="canonical" href="https://your-domain.com" />

<!-- Lines 33-37: Update Open Graph -->
<meta property="og:url" content="https://your-domain.com" />
<meta property="og:image" content="https://your-domain.com/favicon.png" />

<!-- Lines 40-45: Update Twitter -->
<meta name="twitter:url" content="https://your-domain.com" />
<meta name="twitter:image" content="https://your-domain.com/favicon.png" />

<!-- Line 56: Update site URL -->
"url": "https://your-domain.com",
```

**2. Update public/robots.txt**
```
Line 29: Sitemap: https://your-domain.com/sitemap.xml
```

**3. Update public/sitemap.xml**
```xml
Replace all instances of: https://deepalifrnitures.com
With: https://your-domain.com
```

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended for React)
1. Push code to GitHub/GitLab
2. Connect to Vercel dashboard
3. Deploy with one click
4. Auto-generates SSL certificate

```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
1. Connect repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy

### Option 3: Traditional Hosting (cPanel/Linux)
1. Build locally: `npm run build`
2. Upload `dist/` folder to public_html
3. Configure .htaccess for SPA routing:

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

---

## ✅ Pre-Deployment Checklist

### Code Quality
- [x] No console.log statements in production
- [x] All dependencies updated
- [x] No unused imports
- [x] ESLint passing

### SEO & Meta
- [x] Sitemap.xml created
- [x] Robots.txt optimized
- [x] Meta tags added
- [x] Schema.org structured data
- [x] Open Graph tags
- [x] Twitter Card tags

### Performance
- [x] CSS minified
- [x] JS minified
- [x] Images optimized
- [x] Build size under 400kB

### Security
- [x] .env file in .gitignore
- [x] API endpoints secured
- [x] HTTPS enabled
- [x] CSP headers configured

### Testing
- [ ] Test on Chrome
- [ ] Test on Firefox
- [ ] Test on Safari
- [ ] Test on mobile
- [ ] Test contact form
- [ ] Test navigation

---

## 📡 Post-Deployment Tasks

### 1. Google Search Console
```
1. Go to: https://search.google.com/search-console
2. Add property: https://your-domain.com
3. Verify ownership (choose one):
   - HTML file method
   - DNS TXT record
   - Google Analytics
4. Submit sitemap: https://your-domain.com/sitemap.xml
5. Request indexing for homepage
```

### 2. Bing Webmaster Tools
```
1. Go to: https://www.bing.com/webmasters
2. Add your site
3. Verify ownership
4. Submit sitemap
```

### 3. Google Analytics Setup
```html
<!-- Add to index.html before closing </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 4. Monitor Rankings
- Track keyword positions daily for 30 days
- Monitor organic traffic
- Check for crawl errors
- Monitor Core Web Vitals

---

## 🔧 Post-Deployment Optimization

### Performance Monitoring
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
- Lighthouse (Chrome DevTools)

### SEO Monitoring
- Google Search Console
- Bing Webmaster Tools
- Ahrefs
- SEMrush

### Tools Setup
```
- Google Analytics: Track user behavior
- Google Tag Manager: Manage tracking
- Hotjar: User heatmaps
- Mailchimp: Email marketing
```

---

## 📊 Expected Performance Metrics

### Page Load Times (Target)
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1

### SEO Metrics
- Mobile-friendly: Yes ✓
- SSL/HTTPS: Yes ✓
- XML Sitemap: Yes ✓
- Robots.txt: Yes ✓

---

## 🔒 Security Checklist

### HTTPS
- [x] Enable SSL/TLS certificate
- [x] Force HTTPS redirect
- [x] HSTS header configured

### Headers
```
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Content-Security-Policy: default-src 'self'
```

### Environment
- [x] API keys in environment variables
- [x] No sensitive data in code
- [x] Error pages don't leak information

---

## 📈 Growth Strategy

### Phase 1: Launch (Week 1)
- Deploy to production
- Submit to search engines
- Set up analytics
- Monitor crawl status

### Phase 2: Optimization (Week 2-4)
- Monitor indexing progress
- Fix any crawl errors
- Optimize for target keywords
- Monitor rankings

### Phase 3: Growth (Month 2+)
- Continue content optimization
- Build backlinks
- Monitor user behavior
- Iterate based on analytics

---

## 📞 Support Resources

### Official Documentation
- Vite: https://vitejs.dev
- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Shadcn/ui: https://ui.shadcn.com

### SEO Resources
- Google Search Central: https://developers.google.com/search
- Bing Webmaster Guidelines: https://www.bing.com/webmasters/help
- Schema.org: https://schema.org

---

**Last Updated**: April 24, 2026
**Status**: ✅ Ready for Production Deployment
