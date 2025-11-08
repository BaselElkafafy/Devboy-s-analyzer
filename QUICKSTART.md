# Quick Start Guide

Get DevBoy SEO Analyzer running in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- Supabase account (already configured)
- Your logo file ready

## Steps

### 1. Upload Your Logo (IMPORTANT!)

Replace the placeholder logo:
```bash
# Add your logo to public/logo.jpg
# Recommended: 200x200px, square, JPG/PNG format
```

### 2. Set Environment Variables

```bash
cp .env.example .env
# Edit .env with your Supabase credentials
```

### 3. Install & Run

```bash
npm install
npm run dev
```

Visit: `http://localhost:5173`

### 4. Test It

1. Enter URL: `https://amazon.com`
2. Click "Analyze SEO"
3. Wait 10-30 seconds
4. View results!

## Deploy to Vercel

### Quick Deploy

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_URL
git push -u origin main

# Deploy on Vercel
# 1. Go to vercel.com
# 2. Import your GitHub repo
# 3. Add environment variables (same as .env)
# 4. Deploy!
```

## What You Get

✅ **PageSpeed Insights Integration** - Real-time performance analysis
✅ **Comprehensive SEO Audit** - 50+ checks
✅ **Mobile & Desktop Scores** - Separate performance metrics
✅ **Core Web Vitals** - FCP, LCP, TBT, CLS
✅ **Actionable Recommendations** - Priority-based action items
✅ **Bilingual Output** - English and Arabic
✅ **Beautiful UI** - PageSpeed-style interface
✅ **Buy Me a Coffee Widget** - Support button (bottom-right)

## File Structure

```
📦 devboy-seo-analyzer
├── 📄 README.md              # Full documentation
├── 📄 SETUP.md                # Detailed setup guide
├── 📄 DEPLOYMENT.md           # Deployment instructions
├── 📄 QUICKSTART.md           # This file
├── 📂 public/
│   └── ��️ logo.jpg            # YOUR LOGO HERE
├── 📂 src/
│   ├── 📂 components/         # React components
│   ├── 📂 types/              # TypeScript types
│   ├── 📂 utils/              # Utilities
│   └── 📄 App.tsx             # Main app
└── 📂 supabase/
    └── 📂 functions/          # Edge function (backend)
```

## Need Help?

- 📖 **Detailed Setup**: Read `SETUP.md`
- 🚀 **Deployment**: Read `DEPLOYMENT.md`
- 📚 **Features**: Read `README.md`

## Common Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Lint code
npm run typecheck  # Check TypeScript
```

---

**That's it!** You're ready to analyze SEO like a pro. 🚀
