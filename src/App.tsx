import { useState } from 'react';
import { FileSearch, Sparkles } from 'lucide-react';
import AnalysisForm from './components/AnalysisForm';
import ResultsDisplay from './components/ResultsDisplay';
import { SEOAnalysisResult } from './types/seo';

function App() {
  const [result, setResult] = useState<SEOAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FCFAE9' }}>
      {/* Header */}
      <header className="border-b" style={{ borderColor: '#73480C20' }}>
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="DevBoy Logo"
              className="w-12 h-12 rounded-full object-cover"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.className = 'w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-xl';
                fallback.style.backgroundColor = '#73480C';
                fallback.textContent = 'DB';
                target.parentNode?.insertBefore(fallback, target);
              }}
            />
            <div>
              <h1 className="text-2xl font-bold" style={{ color: '#2B1C06' }}>
                DevBoy SEO Analyzer
              </h1>
              <p className="text-sm opacity-70" style={{ color: '#2B1C06' }}>
                Premium ecommerce SEO auditing
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {!result ? (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ backgroundColor: '#73480C15' }}>
                <Sparkles className="w-4 h-4" style={{ color: '#73480C' }} />
                <span className="text-sm font-medium" style={{ color: '#73480C' }}>
                  Analyze any ecommerce page in seconds
                </span>
              </div>
              <p className="text-base" style={{ color: '#2B1C06', opacity: 0.8 }}>
                Get actionable insights to improve your rankings and conversions
              </p>
            </div>
            <AnalysisForm
              onAnalyze={setResult}
              isAnalyzing={isAnalyzing}
              setIsAnalyzing={setIsAnalyzing}
            />
          </div>
        ) : (
          <ResultsDisplay
            result={result}
            onNewAnalysis={() => setResult(null)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t" style={{ borderColor: '#73480C20' }}>
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <p className="text-sm" style={{ color: '#2B1C06', opacity: 0.6 }}>
            Built for Shopify merchants and ecommerce teams
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
