# Setup Instructions

Quick setup guide for DevBoy SEO Analyzer.

## 1. Upload Your Logo

The logo file is currently a placeholder. You need to upload your actual logo:

1. **Replace the logo file**:
   - Location: `public/logo.jpg`
   - Replace with your DevBoy logo image
   - Recommended size: 200x200px or larger (square aspect ratio works best)
   - Format: JPG, PNG, or WebP

2. **Alternatively**, if your logo has a different filename:
   - Add your logo to `public/` folder
   - Update `index.html` line 5 to point to your logo file
   - Update `src/App.tsx` line 57 to point to your logo file

## 2. Environment Setup

1. **Copy the environment template**:
   ```bash
   cp .env.example .env
   ```

2. **Fill in your Supabase credentials**:
   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

   Get these from:
   - Go to [Supabase Dashboard](https://app.supabase.com)
   - Select your project
   - Go to Settings → API
   - Copy "Project URL" and "anon public" key

## 3. Install Dependencies

```bash
npm install
```

## 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your app.

## 5. Test the Application

1. **Enter a test URL**:
   - Try: `https://amazon.com`
   - Or any ecommerce product page

2. **Add optional keywords**:
   - Example: "laptop", "gaming", "deals"

3. **Select language**: English or Arabic

4. **Click "Analyze SEO"**

5. **Wait 10-30 seconds** for PageSpeed API to complete

6. **Review results**:
   - Overall score
   - Performance metrics
   - SEO details
   - Action items

## 6. Verify Buy Me a Coffee Widget

The Buy Me a Coffee widget should appear in the bottom-right corner:
- **Position**: Bottom right
- **Color**: Yellow (#ffdd03)
- **Username**: DevBoy

If you want to change the username:
- Update `data-id="DevBoy"` in `index.html` to your Buy Me a Coffee username

## 7. Build for Production

```bash
npm run build
```

This creates optimized files in the `dist/` folder.

## Common Issues

### Logo Not Showing

**Problem**: Logo appears broken or doesn't load

**Solutions**:
1. Verify logo file exists in `public/logo.jpg`
2. Check file is valid image format (JPG/PNG)
3. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
4. Check browser console for errors

### Environment Variables Not Loading

**Problem**: `Missing Supabase environment variables` error

**Solutions**:
1. Verify `.env` file exists in root directory
2. Ensure variables start with `VITE_` prefix
3. Restart development server after changing `.env`
4. Check for typos in variable names

### PageSpeed API Fails

**Problem**: "Failed to analyze page" error

**Solutions**:
1. Verify internet connection
2. Check if target URL is publicly accessible
3. Wait a minute and try again (API rate limiting)
4. Check Supabase edge function logs:
   ```bash
   supabase functions logs analyze-page
   ```

### Build Fails

**Problem**: TypeScript or build errors

**Solutions**:
1. Delete `node_modules` and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   ```

3. Run type checking:
   ```bash
   npm run typecheck
   ```

## Next Steps

Once everything is working locally:

1. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Setup complete with logo and configuration"
   ```

2. **Push to GitHub**:
   ```bash
   git push origin main
   ```

3. **Deploy to Vercel**:
   - Follow instructions in `DEPLOYMENT.md`

## Support

- 📖 Read: `README.md` for feature overview
- 🚀 Read: `DEPLOYMENT.md` for deployment guide
- 🐛 Issues: [GitHub Issues](your-repo/issues)

---

**Ready to deploy!** Continue with `DEPLOYMENT.md` when ready to go live.
