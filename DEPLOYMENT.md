# Deployment Guide

Complete guide to deploy DevBoy SEO Analyzer to production.

## Prerequisites

Before deployment, ensure you have:

- [x] Supabase project created
- [x] Edge function deployed to Supabase
- [x] Environment variables ready
- [x] GitHub repository created
- [x] Vercel account

## Step-by-Step Deployment

### 1. Prepare Your Repository

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: DevBoy SEO Analyzer"
   ```

2. **Create GitHub Repository**:
   - Go to [GitHub](https://github.com/new)
   - Create a new repository (e.g., `devboy-seo-analyzer`)
   - Don't initialize with README (we already have one)

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/devboy-seo-analyzer.git
   git branch -M main
   git push -u origin main
   ```

### 2. Deploy to Vercel

#### Option A: Via Vercel Dashboard (Recommended)

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Click "Add New Project"

2. **Import Repository**:
   - Select "Import Git Repository"
   - Choose your GitHub repository
   - Click "Import"

3. **Configure Project**:
   - **Framework Preset**: Vite (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Add Environment Variables**:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

   Get these from: Supabase Dashboard → Settings → API

5. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes for build to complete
   - Your site will be live at: `https://your-project.vercel.app`

#### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Add environment variables
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY

# Deploy to production
vercel --prod
```

### 3. Verify Deployment

1. **Visit your site**: `https://your-project.vercel.app`
2. **Test the analyzer**:
   - Enter a URL (e.g., `https://amazon.com`)
   - Click "Analyze SEO"
   - Verify results load correctly

3. **Check for errors**:
   - Open browser DevTools → Console
   - Ensure no errors appear
   - Verify Buy Me a Coffee widget loads

### 4. Custom Domain (Optional)

1. **Add Domain in Vercel**:
   - Go to your project settings
   - Click "Domains"
   - Add your custom domain (e.g., `seo.devboy.com`)

2. **Configure DNS**:
   - Add CNAME record pointing to `cname.vercel-dns.com`
   - Or add A record pointing to Vercel's IP

3. **Wait for DNS propagation** (can take 1-48 hours)

### 5. Post-Deployment Setup

#### Update CORS (if needed)

If you get CORS errors, update your Supabase edge function:

```typescript
const corsHeaders = {
  "Access-Control-Allow-Origin": "https://your-domain.vercel.app",
  // ... rest of headers
};
```

#### Enable Analytics

1. **Vercel Analytics** (Recommended):
   - Go to project settings
   - Enable "Analytics"
   - Free for hobbyists

2. **Google Analytics** (Optional):
   - Add GA4 script to `index.html`

#### Configure Redirects

Already configured in `vercel.json` for SPA routing.

## Environment Variables Checklist

| Variable | Required | Where to Get |
|----------|----------|--------------|
| `VITE_SUPABASE_URL` | ✅ Yes | Supabase → Settings → API → Project URL |
| `VITE_SUPABASE_ANON_KEY` | ✅ Yes | Supabase → Settings → API → Project API keys → anon public |

## Troubleshooting

### Build Fails

**Error**: `Module not found` or TypeScript errors

**Solution**:
```bash
# Locally verify build works
npm install
npm run build

# Check for TypeScript errors
npm run typecheck
```

### Edge Function Not Working

**Error**: `Failed to analyze page`

**Solution**:
1. Verify edge function is deployed:
   ```bash
   supabase functions list
   ```

2. Check edge function logs:
   ```bash
   supabase functions logs analyze-page
   ```

3. Redeploy if needed:
   ```bash
   supabase functions deploy analyze-page
   ```

### Environment Variables Not Loading

**Error**: `Missing Supabase environment variables`

**Solution**:
1. Verify variables are set in Vercel
2. Redeploy the project (Vercel → Deployments → Click "..." → Redeploy)
3. Ensure variable names start with `VITE_`

### PageSpeed API Rate Limit

**Error**: `Rate limit exceeded`

**Solution**:
- Free tier: 25,000 queries/day
- Add caching in edge function
- Consider upgrading API quota

## Maintenance

### Update Dependencies

```bash
# Check for updates
npm outdated

# Update all dependencies
npm update

# Update specific package
npm install package-name@latest
```

### Monitor Usage

1. **Vercel Bandwidth**: Dashboard → Usage
2. **Supabase Edge Functions**: Dashboard → Edge Functions → Metrics
3. **PageSpeed API**: [Google Cloud Console](https://console.cloud.google.com)

### Rollback Deployment

```bash
# Via Vercel dashboard
# Deployments → Select previous deployment → Click "Promote to Production"

# Or via CLI
vercel rollback
```

## Security Best Practices

- ✅ Never commit `.env` file
- ✅ Use environment variables for all secrets
- ✅ Keep dependencies updated
- ✅ Enable Vercel's security headers
- ✅ Monitor for security vulnerabilities

## Support

If you encounter issues:

1. Check [Vercel Documentation](https://vercel.com/docs)
2. Check [Supabase Documentation](https://supabase.com/docs)
3. Review GitHub Issues
4. Contact support

## Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch → Automatic deployment
- Pull requests → Preview deployments
- Tags → Production releases

---

**Deployment Complete! 🎉**

Your DevBoy SEO Analyzer is now live and ready to analyze ecommerce pages!
