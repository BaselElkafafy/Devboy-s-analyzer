import { CheckCircle2, AlertCircle, ArrowLeft, Copy, Check } from 'lucide-react';
import { SEOAnalysisResult } from '../types/seo';
import { useState } from 'react';
import { generateHumanSummary } from '../utils/summaryGenerator';
import ScoreGauge from './ScoreGauge';
import PerformanceSection from './PerformanceSection';
import SEODetailsSection from './SEODetailsSection';

interface ResultsDisplayProps {
  result: SEOAnalysisResult;
  onNewAnalysis: () => void;
}

export default function ResultsDisplay({ result, onNewAnalysis }: ResultsDisplayProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'performance' | 'seo-details' | 'json'>('overview');
  const [copied, setCopied] = useState(false);

  const humanSummary = generateHumanSummary(result);

  const handleCopyJSON = () => {
    const jsonOutput = JSON.stringify(result, null, 2);
    navigator.clipboard.writeText(jsonOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <button
        onClick={onNewAnalysis}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:opacity-80"
        style={{ backgroundColor: '#73480C', color: 'white' }}
      >
        <ArrowLeft className="w-4 h-4" />
        New Analysis
      </button>

      <div className="bg-white rounded-2xl shadow-sm p-8" style={{ borderColor: '#73480C20', borderWidth: '1px' }}>
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-1" style={{ color: '#2B1C06' }}>
            SEO Performance Report
          </h2>
          <p className="text-sm opacity-70" style={{ color: '#2B1C06' }}>
            {result.url}
          </p>
        </div>

        <div className="flex flex-col items-center mb-8">
          <ScoreGauge score={result.seo_score} size={180} />
          <div className="mt-4 text-center">
            <div className="text-sm font-medium" style={{ color: '#2B1C06', opacity: 0.7 }}>
              Overall SEO Score
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className="px-4 py-2 rounded-lg font-medium transition"
            style={{
              backgroundColor: activeTab === 'overview' ? '#73480C' : 'transparent',
              color: activeTab === 'overview' ? 'white' : '#73480C',
            }}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('performance')}
            className="px-4 py-2 rounded-lg font-medium transition"
            style={{
              backgroundColor: activeTab === 'performance' ? '#73480C' : 'transparent',
              color: activeTab === 'performance' ? 'white' : '#73480C',
            }}
          >
            Performance
          </button>
          <button
            onClick={() => setActiveTab('seo-details')}
            className="px-4 py-2 rounded-lg font-medium transition"
            style={{
              backgroundColor: activeTab === 'seo-details' ? '#73480C' : 'transparent',
              color: activeTab === 'seo-details' ? 'white' : '#73480C',
            }}
          >
            SEO Details
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className="px-4 py-2 rounded-lg font-medium transition"
            style={{
              backgroundColor: activeTab === 'json' ? '#73480C' : 'transparent',
              color: activeTab === 'json' ? 'white' : '#73480C',
            }}
          >
            JSON Data
          </button>
        </div>

        {activeTab === 'overview' ? (
          <div className="space-y-6" style={{ color: '#2B1C06' }}>
            <div
              className="prose max-w-none"
              style={{ color: '#2B1C06' }}
              dangerouslySetInnerHTML={{ __html: humanSummary }}
            />

            <div className="pt-6 border-t" style={{ borderColor: '#73480C20' }}>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#2B1C06' }}>
                Top Actions
              </h3>
              <div className="space-y-4">
                {result.actions.slice(0, 5).map((action, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg"
                    style={{
                      backgroundColor: action.priority === 1 ? '#fef3c7' : action.priority === 2 ? '#dbeafe' : '#f3f4f6',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                        style={{
                          backgroundColor: action.priority === 1 ? '#f59e0b' : action.priority === 2 ? '#3b82f6' : '#6b7280',
                          color: 'white',
                        }}
                      >
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold mb-1" style={{ color: '#2B1C06' }}>
                          {action.item}
                        </div>
                        <div className="text-sm mb-2 opacity-80" style={{ color: '#2B1C06' }}>
                          {action.why}
                        </div>
                        <div
                          className="text-sm px-3 py-2 rounded"
                          style={{ backgroundColor: 'rgba(255,255,255,0.6)', color: '#2B1C06' }}
                        >
                          <strong>How:</strong> {action.how}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 pt-6 border-t" style={{ borderColor: '#73480C20' }}>
              <ScoreCard title="Meta Tags" score={calculateMetaScore(result)} issues={result.meta.title.issues.concat(result.meta.description.issues)} />
              <ScoreCard title="Headings" score={calculateHeadingsScore(result)} issues={result.headings.h1.issues} />
              <ScoreCard title="Images" score={calculateImagesScore(result)} issues={result.images.missing_alt > 0 ? [`${result.images.missing_alt} images missing ALT text`] : []} />
              <ScoreCard title="Technical" score={calculateTechnicalScore(result)} issues={result.technical.issues} />
            </div>
          </div>
        ) : activeTab === 'performance' ? (
          <PerformanceSection mobile={result.performance.mobile} desktop={result.performance.desktop} />
        ) : activeTab === 'seo-details' ? (
          <SEODetailsSection result={result} />
        ) : (
          <div>
            <div className="flex justify-end mb-3">
              <button
                onClick={handleCopyJSON}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition hover:opacity-80"
                style={{ backgroundColor: '#73480C', color: 'white' }}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy JSON
                  </>
                )}
              </button>
            </div>
            <pre
              className="p-6 rounded-lg overflow-auto text-sm"
              style={{ backgroundColor: '#f8f9fa', color: '#2B1C06', maxHeight: '600px' }}
            >
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

function ScoreCard({ title, score, issues }: { title: string; score: number; issues: string[] }) {
  return (
    <div className="p-4 rounded-lg" style={{ backgroundColor: '#73480C08' }}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold" style={{ color: '#2B1C06' }}>{title}</h4>
        <span className="text-lg font-bold" style={{ color: score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444' }}>
          {Math.round(score)}%
        </span>
      </div>
      {issues.length > 0 ? (
        <div className="space-y-1">
          {issues.slice(0, 3).map((issue, idx) => (
            <div key={idx} className="flex items-start gap-2 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#ef4444' }} />
              <span style={{ color: '#2B1C06', opacity: 0.8 }}>{issue}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-4 h-4" style={{ color: '#10b981' }} />
          <span style={{ color: '#2B1C06', opacity: 0.8 }}>Looking good</span>
        </div>
      )}
    </div>
  );
}

function calculateMetaScore(result: SEOAnalysisResult): number {
  let score = 0;
  if (result.meta.title.found && result.meta.title.issues.length === 0) score += 50;
  else if (result.meta.title.found) score += 25;
  if (result.meta.description.found && result.meta.description.issues.length === 0) score += 50;
  else if (result.meta.description.found) score += 25;
  return score;
}

function calculateHeadingsScore(result: SEOAnalysisResult): number {
  let score = 0;
  if (result.headings.h1.count === 1) score += 60;
  else if (result.headings.h1.count > 0) score += 30;
  if (result.headings.h2_sample.length > 0) score += 40;
  return score;
}

function calculateImagesScore(result: SEOAnalysisResult): number {
  if (result.images.total === 0) return 100;
  const altRate = (result.images.total - result.images.missing_alt) / result.images.total;
  return Math.round(altRate * 100);
}

function calculateTechnicalScore(result: SEOAnalysisResult): number {
  let score = 50;
  if (result.technical.mobile_performance) {
    score = result.technical.mobile_performance;
  }
  if (result.technical.issues.length === 0) score = Math.max(score, 85);
  return score;
}
