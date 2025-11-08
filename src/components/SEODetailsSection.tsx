import { SEOAnalysisResult } from '../types/seo';
import { CheckCircle2, XCircle, AlertTriangle, FileText, Image as ImageIcon, Link2, Shield } from 'lucide-react';

interface SEODetailsSectionProps {
  result: SEOAnalysisResult;
}

export default function SEODetailsSection({ result }: SEODetailsSectionProps) {
  const StatusBadge = ({ status }: { status: 'pass' | 'fail' | 'warning' }) => {
    const config = {
      pass: { icon: CheckCircle2, color: '#0cce6b', bg: '#0cce6b15' },
      fail: { icon: XCircle, color: '#ff4e42', bg: '#ff4e4215' },
      warning: { icon: AlertTriangle, color: '#ffa400', bg: '#ffa40015' },
    };
    const { icon: Icon, color, bg } = config[status];
    return (
      <div className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium" style={{ color, backgroundColor: bg }}>
        <Icon className="w-3 h-3" />
        {status === 'pass' ? 'Pass' : status === 'fail' ? 'Fail' : 'Warning'}
      </div>
    );
  };

  const DetailCard = ({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
    <div className="p-6 rounded-lg" style={{ backgroundColor: '#73480C08' }}>
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-5 h-5" style={{ color: '#73480C' }} />
        <h4 className="font-semibold" style={{ color: '#2B1C06' }}>{title}</h4>
      </div>
      {children}
    </div>
  );

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold" style={{ color: '#2B1C06' }}>SEO Analysis Details</h3>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Meta Tags */}
        <DetailCard title="Meta Tags" icon={FileText}>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: '#2B1C06' }}>Title Tag</span>
                <StatusBadge status={result.meta.title.issues.length === 0 ? 'pass' : 'warning'} />
              </div>
              {result.meta.title.found ? (
                <>
                  <div className="p-2 rounded text-sm mb-1" style={{ backgroundColor: '#f3f4f6', color: '#2B1C06' }}>
                    {result.meta.title.found}
                  </div>
                  <div className="text-xs" style={{ color: '#2B1C06', opacity: 0.6 }}>
                    {result.meta.title.length} characters
                  </div>
                  {result.meta.title.issues.map((issue, idx) => (
                    <div key={idx} className="text-xs mt-1" style={{ color: '#ffa400' }}>• {issue}</div>
                  ))}
                </>
              ) : (
                <div className="text-sm" style={{ color: '#ff4e42' }}>Meta title is missing</div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: '#2B1C06' }}>Meta Description</span>
                <StatusBadge status={result.meta.description.issues.length === 0 ? 'pass' : 'warning'} />
              </div>
              {result.meta.description.found ? (
                <>
                  <div className="p-2 rounded text-sm mb-1" style={{ backgroundColor: '#f3f4f6', color: '#2B1C06' }}>
                    {result.meta.description.found}
                  </div>
                  <div className="text-xs" style={{ color: '#2B1C06', opacity: 0.6 }}>
                    {result.meta.description.length} characters
                  </div>
                  {result.meta.description.issues.map((issue, idx) => (
                    <div key={idx} className="text-xs mt-1" style={{ color: '#ffa400' }}>• {issue}</div>
                  ))}
                </>
              ) : (
                <div className="text-sm" style={{ color: '#ff4e42' }}>Meta description is missing</div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: '#2B1C06' }}>Open Graph Tags</span>
                <StatusBadge status={result.meta.social.issues.length === 0 ? 'pass' : 'warning'} />
              </div>
              <div className="space-y-1 text-xs">
                <div style={{ color: '#2B1C06', opacity: 0.8 }}>
                  og:title: {result.meta.social.og_title ? '✓' : '✗'}
                </div>
                <div style={{ color: '#2B1C06', opacity: 0.8 }}>
                  og:description: {result.meta.social.og_description ? '✓' : '✗'}
                </div>
                <div style={{ color: '#2B1C06', opacity: 0.8 }}>
                  og:image: {result.meta.social.og_image ? '✓' : '✗'}
                </div>
              </div>
            </div>
          </div>
        </DetailCard>

        {/* Headings Structure */}
        <DetailCard title="Headings Structure" icon={FileText}>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: '#2B1C06' }}>H1 Tags ({result.headings.h1.count})</span>
                <StatusBadge status={result.headings.h1.count === 1 ? 'pass' : 'fail'} />
              </div>
              {result.headings.h1.values.length > 0 ? (
                <div className="space-y-1">
                  {result.headings.h1.values.map((h1, idx) => (
                    <div key={idx} className="p-2 rounded text-sm" style={{ backgroundColor: '#f3f4f6', color: '#2B1C06' }}>
                      {h1}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm" style={{ color: '#ff4e42' }}>No H1 tag found</div>
              )}
              {result.headings.h1.issues.map((issue, idx) => (
                <div key={idx} className="text-xs mt-1" style={{ color: '#ffa400' }}>• {issue}</div>
              ))}
            </div>

            <div>
              <div className="text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>
                H2 Tags ({result.headings.h2_sample.length})
              </div>
              {result.headings.h2_sample.length > 0 ? (
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {result.headings.h2_sample.map((h2, idx) => (
                    <div key={idx} className="p-2 rounded text-xs" style={{ backgroundColor: '#f3f4f6', color: '#2B1C06' }}>
                      {h2}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm" style={{ color: '#ffa400' }}>No H2 tags found</div>
              )}
            </div>
          </div>
        </DetailCard>

        {/* Content Analysis */}
        <DetailCard title="Content Analysis" icon={FileText}>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg text-center" style={{ backgroundColor: '#f3f4f6' }}>
                <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>Word Count</div>
                <div className="text-2xl font-bold" style={{ color: '#73480C' }}>{result.keywords.word_count}</div>
              </div>
              <div className="p-3 rounded-lg text-center" style={{ backgroundColor: '#f3f4f6' }}>
                <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>Links</div>
                <div className="text-2xl font-bold" style={{ color: '#73480C' }}>{result.keywords.links_count}</div>
              </div>
            </div>

            {result.keywords.target_match.hits.length > 0 && (
              <div>
                <div className="text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>Keywords Found</div>
                <div className="flex flex-wrap gap-2">
                  {result.keywords.target_match.hits.map((kw, idx) => (
                    <span key={idx} className="px-2 py-1 rounded text-xs" style={{ backgroundColor: '#0cce6b15', color: '#0cce6b' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.keywords.target_match.missing.length > 0 && (
              <div>
                <div className="text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>Keywords Missing</div>
                <div className="flex flex-wrap gap-2">
                  {result.keywords.target_match.missing.map((kw, idx) => (
                    <span key={idx} className="px-2 py-1 rounded text-xs" style={{ backgroundColor: '#ff4e4215', color: '#ff4e42' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.keywords.gaps.length > 0 && (
              <div>
                <div className="text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>Content Gaps</div>
                <div className="space-y-1">
                  {result.keywords.gaps.map((gap, idx) => (
                    <div key={idx} className="text-xs" style={{ color: '#ffa400' }}>• {gap}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DetailCard>

        {/* Images */}
        <DetailCard title="Images" icon={ImageIcon}>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg text-center" style={{ backgroundColor: '#f3f4f6' }}>
                <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>Total Images</div>
                <div className="text-2xl font-bold" style={{ color: '#73480C' }}>{result.images.total}</div>
              </div>
              <div className="p-3 rounded-lg text-center" style={{ backgroundColor: result.images.missing_alt > 0 ? '#ff4e4215' : '#0cce6b15' }}>
                <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>Missing ALT</div>
                <div className="text-2xl font-bold" style={{ color: result.images.missing_alt > 0 ? '#ff4e42' : '#0cce6b' }}>
                  {result.images.missing_alt}
                </div>
              </div>
            </div>

            {result.images.missing_dimensions && result.images.missing_dimensions > 0 && (
              <div className="text-xs" style={{ color: '#ffa400' }}>
                • {result.images.missing_dimensions} images missing width/height attributes
              </div>
            )}

            {result.images.missing_alt === 0 && result.images.total > 0 && (
              <div className="flex items-center gap-2 p-2 rounded" style={{ backgroundColor: '#0cce6b15' }}>
                <CheckCircle2 className="w-4 h-4" style={{ color: '#0cce6b' }} />
                <span className="text-sm" style={{ color: '#2B1C06' }}>All images have ALT text</span>
              </div>
            )}
          </div>
        </DetailCard>

        {/* Technical SEO */}
        <DetailCard title="Technical SEO" icon={Shield}>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm" style={{ color: '#2B1C06' }}>HTTPS</span>
                <StatusBadge status={result.technical.has_ssl ? 'pass' : 'fail'} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm" style={{ color: '#2B1C06' }}>Canonical URL</span>
                <StatusBadge status={result.technical.canonical ? 'pass' : 'warning'} />
              </div>
              {result.technical.canonical && (
                <div className="text-xs p-2 rounded" style={{ backgroundColor: '#f3f4f6', color: '#2B1C06' }}>
                  {result.technical.canonical}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm" style={{ color: '#2B1C06' }}>Viewport Meta Tag</span>
                <StatusBadge status={result.technical.viewport ? 'pass' : 'fail'} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm" style={{ color: '#2B1C06' }}>Structured Data</span>
                <StatusBadge status={result.technical.structured_data ? 'pass' : 'warning'} />
              </div>
            </div>

            {result.technical.robots && (
              <div>
                <div className="text-sm mb-1" style={{ color: '#2B1C06' }}>Robots</div>
                <div className="text-xs p-2 rounded" style={{ backgroundColor: '#f3f4f6', color: '#2B1C06' }}>
                  {result.technical.robots}
                </div>
              </div>
            )}

            {result.technical.issues.length > 0 && (
              <div>
                <div className="text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>Issues</div>
                <div className="space-y-1">
                  {result.technical.issues.map((issue, idx) => (
                    <div key={idx} className="text-xs" style={{ color: '#ffa400' }}>• {issue}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DetailCard>

        {/* Ecommerce */}
        <DetailCard title="Ecommerce Optimization" icon={Link2}>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm" style={{ color: '#2B1C06' }}>Price Display</span>
                <StatusBadge status={result.ecom.price_detected ? 'pass' : 'warning'} />
              </div>
            </div>

            <div>
              <div className="text-sm font-medium mb-2" style={{ color: '#2B1C06' }}>
                Trust Signals ({result.ecom.trust_signals.length})
              </div>
              {result.ecom.trust_signals.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {result.ecom.trust_signals.map((signal, idx) => (
                    <span key={idx} className="px-2 py-1 rounded text-xs" style={{ backgroundColor: '#0cce6b15', color: '#0cce6b' }}>
                      {signal}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="text-xs" style={{ color: '#ffa400' }}>No trust signals detected</div>
              )}
            </div>

            <div>
              <div className="text-sm font-medium mb-1" style={{ color: '#2B1C06' }}>Product Schema</div>
              <div className="text-xs" style={{ color: '#2B1C06', opacity: 0.7 }}>
                Detected: {result.ecom.schema_hint === 'product' ? 'Product schema likely present' : 'Not detected'}
              </div>
            </div>
          </div>
        </DetailCard>
      </div>
    </div>
  );
}
