# Vercel Deployment Guide

This guide will help you deploy the SEO Analyzer to Vercel and configure it properly.

## Step 1: Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the Vite framework

## Step 2: Configure Environment Variables

**CRITICAL**: You must add these environment variables in Vercel:

1. Go to your project settings in Vercel
2. Navigate to "Settings" → "Environment Variables"
3. Add the following variables:

### Required Environment Variables:

```
VITE_SUPABASE_URL=https://gfsidbfpkzpfuedoeqjh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdmc2lkYmZwa3pwZnVlZG9lcWpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1NDYwMjksImV4cCI6MjA3ODEyMjAyOX0.cWBMf3nMD3Hs7WpNllZHmrSEGaHeROmfpvAVUoaGAoI
VITE_PSI_API_KEY=AIzaSyDmJ7Z9Jrmjc8EtcQBKTIt9l6BBhXPgcE8
```

**Important Notes:**
- Add these to **all environments** (Production, Preview, Development)
- Make sure there are no extra spaces before or after the values
- Variable names must match exactly (case-sensitive)

## Step 3: Redeploy

After adding environment variables:

1. Go to "Deployments" tab
2. Click the three dots on the latest deployment
3. Select "Redeploy"
4. Check "Use existing Build Cache" is **unchecked**
5. Click "Redeploy"

## Step 4: Test the Deployment

1. Open your Vercel deployment URL
2. Open browser console (F12)
3. Try to analyze a website (e.g., https://example.com)
4. Check the console logs for:
   - "Config check" - should show all values are present
   - "Calling API" - should show the Supabase URL
   - "Response status" - should show 200 if successful

## Troubleshooting

### Error: "Supabase configuration is missing"
- **Cause**: Environment variables not set in Vercel
- **Solution**: Add all three environment variables and redeploy

### Error: "Failed to analyze page"
- **Cause**: Edge function not deployed or not accessible
- **Solution**: Make sure the Supabase edge function is deployed (already done)

### Error: "PageSpeed Insights API key is missing"
- **Cause**: VITE_PSI_API_KEY not set in Vercel
- **Solution**: Add VITE_PSI_API_KEY to Vercel environment variables

### Still not working?
1. Check browser console for detailed error messages
2. Verify all environment variables are set correctly in Vercel
3. Make sure you redeployed after adding environment variables
4. Try clearing Vercel build cache and redeploying

## Verification Checklist

- [ ] All 3 environment variables added to Vercel
- [ ] Variables added to all environments (Production, Preview, Development)
- [ ] Redeployed after adding variables
- [ ] Cleared build cache during redeploy
- [ ] Checked browser console for errors
- [ ] Verified Supabase edge function is deployed

## Additional Information

- The app uses Supabase Edge Functions for backend processing
- Google PageSpeed Insights API is called from the edge function
- All environment variables must be prefixed with `VITE_` for Vite to expose them to the frontend
- The edge function is already deployed and accessible at: `https://gfsidbfpkzpfuedoeqjh.supabase.co/functions/v1/analyze-page`
