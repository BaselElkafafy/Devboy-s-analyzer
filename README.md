# DevBoy SEO Analyzer

A comprehensive, production-ready SEO analysis tool for ecommerce pages with real-time PageSpeed Insights integration.

![DevBoy SEO Analyzer](524481307_18390049540191075_6186243356363864115_n (1) copy.jpg)

## Features

- **Real-time PageSpeed Analysis**: Powered by Google PageSpeed Insights API
- **Comprehensive SEO Audits**: Meta tags, headings, content, images, and technical SEO
- **Mobile & Desktop Performance**: Separate scoring with Core Web Vitals (FCP, LCP, TBT, CLS)
- **Ecommerce-Focused**: Price detection, trust signals, product schema validation
- **Actionable Recommendations**: Priority-based action items with implementation guidance
- **Bilingual Support**: English and Arabic output
- **Beautiful UI**: PageSpeed Insights-style interface with brand colors

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase Edge Functions
- **API**: Google PageSpeed Insights API
- **Icons**: Lucide React
- **Deployment**: Vercel (Frontend) + Supabase (Backend)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Google PageSpeed Insights API key (already integrated)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd devboy-seo-analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

### Supabase Setup

The project uses Supabase Edge Functions for backend processing:

1. **Edge Function**: `analyze-page`
   - Scrapes webpage content
   - Calls PageSpeed Insights API
   - Performs SEO analysis
   - Returns comprehensive results

The Edge Function is already deployed and configured with the PageSpeed API key.

## Deployment

### Deploy to Vercel

1. **Connect your GitHub repository to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure environment variables**

   Add these variables in Vercel project settings:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Deploy**

   Vercel will automatically build and deploy your project. Every push to the main branch will trigger a new deployment.

### Deploy Edge Functions

Edge functions are already deployed to Supabase. If you need to redeploy:

```bash
supabase functions deploy analyze-page
```

## Project Structure

```
devboy-seo-analyzer/
├── public/
│   └── logo.jpg              # DevBoy logo
├── src/
│   ├── components/
│   │   ├── AnalysisForm.tsx        # URL input form
│   │   ├── ResultsDisplay.tsx      # Main results container
│   │   ├── ScoreGauge.tsx          # Circular score gauge
│   │   ├── PerformanceSection.tsx  # Performance metrics
│   │   └── SEODetailsSection.tsx   # Detailed SEO analysis
│   ├── types/
│   │   └── seo.ts            # TypeScript interfaces
│   ├── utils/
│   │   ├── seoAnalyzer.ts    # SEO scoring logic (deprecated)
│   │   └── summaryGenerator.ts # Human-readable summaries
│   ├── lib/
│   │   └── supabase.ts       # Supabase client
│   ├── App.tsx               # Main application
│   ├── main.tsx              # App entry point
│   └── index.css             # Global styles
├── supabase/
│   └── functions/
│       └── analyze-page/
│           └── index.ts      # Edge function with PageSpeed API
├── .env                      # Environment variables (local)
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
└── README.md               # This file
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | `https://xxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key | `eyJhbG...` |

## Usage

1. **Enter a URL**: Paste any ecommerce page URL
2. **Select Language**: Choose English or Arabic for the output
3. **Add Keywords** (Optional): Specify target keywords to check
4. **Analyze**: Click the button and wait for results

The analysis includes:
- Overall SEO score (0-100)
- Performance metrics (mobile & desktop)
- Detailed SEO checklist
- Prioritized action items
- Full JSON export

## API Limits

The Google PageSpeed Insights API has usage limits:
- **25,000 queries per day** (free tier)
- **1 query per second**

For higher volumes, consider implementing caching or rate limiting.

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Support

Support this project by [buying me a coffee](https://buymeacoffee.com/DevBoy)!

## Author

**DevBoy**
- Website: [Your Website]
- GitHub: [@DevBoy](https://github.com/DevBoy)

---

Built with ❤️ for ecommerce SEO optimization
