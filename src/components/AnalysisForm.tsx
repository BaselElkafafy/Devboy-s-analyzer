import { useState } from 'react';
import { Search, Plus, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { config } from '../config';

interface AnalysisFormProps {
  onAnalyze: (result: any) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (val: boolean) => void;
}

export default function AnalysisForm({ onAnalyze, isAnalyzing, setIsAnalyzing }: AnalysisFormProps) {
  const [url, setUrl] = useState('');
  const [language, setLanguage] = useState<'EN' | 'AR'>('EN');
  const [keywords, setKeywords] = useState<string[]>([]);
  const [keywordInput, setKeywordInput] = useState('');
  const [error, setError] = useState('');

  const handleAddKeyword = () => {
    if (keywordInput.trim() && !keywords.includes(keywordInput.trim())) {
      setKeywords([...keywords, keywordInput.trim()]);
      setKeywordInput('');
    }
  };

  const handleRemoveKeyword = (kw: string) => {
    setKeywords(keywords.filter(k => k !== kw));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setError('');

    try {
      console.log('Config check:', {
        hasSupabaseUrl: !!config.supabaseUrl,
        hasAnonKey: !!config.supabaseAnonKey,
        hasPsiKey: !!config.psiApiKey,
        supabaseUrl: config.supabaseUrl,
      });

      if (!config.supabaseUrl || !config.supabaseAnonKey) {
        throw new Error('Supabase configuration is missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment variables.');
      }

      if (!config.psiApiKey) {
        throw new Error('PageSpeed Insights API key is missing. Please set VITE_PSI_API_KEY in your environment variables.');
      }

      const apiUrl = `${config.supabaseUrl}/functions/v1/analyze-page`;
      console.log('Calling API:', apiUrl);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${config.supabaseAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url,
          language,
          target_keywords: keywords.length > 0 ? keywords : undefined,
          psi_api_key: config.psiApiKey,
        }),
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch {
          errorData = { error: errorText || `Server error: ${response.status}` };
        }
        throw new Error(errorData.error || `Failed with status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Analysis successful');
      onAnalyze(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze the URL. Please check the URL and try again.';
      setError(errorMessage);
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8" style={{ borderColor: '#73480C20', borderWidth: '1px' }}>
      <div className="space-y-6">
        {error && (
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#fee2e2', color: '#991b1b' }}>
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>
            Page URL *
          </label>
          <input
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/product-page"
            className="w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 transition"
            style={{ borderColor: '#73480C30', color: '#2B1C06' }}
            onFocus={(e) => e.target.style.borderColor = '#73480C'}
            onBlur={(e) => e.target.style.borderColor = '#73480C30'}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'EN' | 'AR')}
              className="w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 transition"
              style={{ borderColor: '#73480C30', color: '#2B1C06' }}
              onFocus={(e) => e.target.style.borderColor = '#73480C'}
              onBlur={(e) => e.target.style.borderColor = '#73480C30'}
            >
              <option value="EN">English</option>
              <option value="AR">Arabic</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>
              Target Keywords (optional)
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddKeyword())}
                placeholder="e.g., organic soap"
                className="flex-1 px-4 py-3 rounded-lg border outline-none focus:ring-2 transition"
                style={{ borderColor: '#73480C30', color: '#2B1C06' }}
                onFocus={(e) => e.target.style.borderColor = '#73480C'}
                onBlur={(e) => e.target.style.borderColor = '#73480C30'}
              />
              <button
                type="button"
                onClick={handleAddKeyword}
                className="px-4 py-3 rounded-lg font-medium transition hover:opacity-90"
                style={{ backgroundColor: '#73480C', color: 'white' }}
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            {keywords.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {keywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm"
                    style={{ backgroundColor: '#73480C15', color: '#73480C' }}
                  >
                    {kw}
                    <button
                      type="button"
                      onClick={() => handleRemoveKeyword(kw)}
                      className="hover:opacity-70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isAnalyzing}
          className="w-full py-4 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
          style={{ backgroundColor: '#73480C' }}
        >
          {isAnalyzing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Analyze SEO
            </>
          )}
        </button>
      </div>
    </form>
  );
}
