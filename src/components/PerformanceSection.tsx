import { PerformanceData } from '../types/seo';
import ScoreGauge from './ScoreGauge';
import { Smartphone, Monitor, Zap, AlertCircle } from 'lucide-react';

interface PerformanceSectionProps {
  mobile: PerformanceData | null;
  desktop: PerformanceData | null;
}

export default function PerformanceSection({ mobile, desktop }: PerformanceSectionProps) {
  const formatTime = (ms: number | null) => {
    if (!ms) return 'N/A';
    if (ms < 1000) return `${Math.round(ms)}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  const getMetricColor = (value: number | null, thresholds: [number, number]) => {
    if (!value) return '#6b7280';
    if (value <= thresholds[0]) return '#0cce6b';
    if (value <= thresholds[1]) return '#ffa400';
    return '#ff4e42';
  };

  const MetricCard = ({ label, value, unit, color }: { label: string; value: string; unit?: string; color: string }) => (
    <div className="p-4 rounded-lg" style={{ backgroundColor: '#73480C08' }}>
      <div className="text-sm mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>{label}</div>
      <div className="flex items-baseline gap-1">
        <div className="text-2xl font-bold" style={{ color }}>{value}</div>
        {unit && <div className="text-sm" style={{ color: '#2B1C06', opacity: 0.6 }}>{unit}</div>}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold" style={{ color: '#2B1C06' }}>Performance Metrics</h3>
        <p className="text-sm mt-1" style={{ color: '#2B1C06', opacity: 0.6 }}>
          Powered by Google PageSpeed Insights
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Mobile Performance */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className="w-5 h-5" style={{ color: '#73480C' }} />
            <h4 className="font-semibold text-lg" style={{ color: '#2B1C06' }}>Mobile</h4>
          </div>

          {mobile ? (
            <>
              <div className="flex flex-col items-center mb-6">
                <ScoreGauge score={Math.round(mobile.performance)} size={140} />
                <div className="text-xs mt-2 text-center" style={{ color: '#2B1C06', opacity: 0.6 }}>
                  Google PageSpeed Performance Score
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-lg text-center" style={{ backgroundColor: '#0cce6b15' }}>
                  <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>SEO</div>
                  <div className="text-xl font-bold" style={{ color: '#0cce6b' }}>{Math.round(mobile.seo)}</div>
                </div>
                <div className="p-3 rounded-lg text-center" style={{ backgroundColor: '#3b82f615' }}>
                  <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>Accessibility</div>
                  <div className="text-xl font-bold" style={{ color: '#3b82f6' }}>{Math.round(mobile.accessibility)}</div>
                </div>
                <div className="p-3 rounded-lg text-center col-span-2" style={{ backgroundColor: '#f59e0b15' }}>
                  <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>Best Practices</div>
                  <div className="text-xl font-bold" style={{ color: '#f59e0b' }}>{Math.round(mobile.bestPractices)}</div>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="font-semibold text-sm mb-3" style={{ color: '#2B1C06' }}>Core Web Vitals</h5>
                <div className="grid grid-cols-2 gap-2">
                  <MetricCard
                    label="FCP"
                    value={formatTime(mobile.metrics.fcp)}
                    color={getMetricColor(mobile.metrics.fcp, [1800, 3000])}
                  />
                  <MetricCard
                    label="LCP"
                    value={formatTime(mobile.metrics.lcp)}
                    color={getMetricColor(mobile.metrics.lcp, [2500, 4000])}
                  />
                  <MetricCard
                    label="TBT"
                    value={formatTime(mobile.metrics.tbt)}
                    color={getMetricColor(mobile.metrics.tbt, [200, 600])}
                  />
                  <MetricCard
                    label="CLS"
                    value={mobile.metrics.cls?.toFixed(3) || 'N/A'}
                    color={getMetricColor(mobile.metrics.cls ? mobile.metrics.cls * 1000 : null, [100, 250])}
                  />
                </div>
              </div>

              {mobile.opportunities.length > 0 && (
                <div className="mt-4">
                  <h5 className="font-semibold text-sm mb-2 flex items-center gap-2" style={{ color: '#2B1C06' }}>
                    <Zap className="w-4 h-4" style={{ color: '#ffa400' }} />
                    Opportunities
                  </h5>
                  <div className="space-y-2">
                    {mobile.opportunities.slice(0, 3).map((opp, idx) => (
                      <div key={idx} className="p-3 rounded-lg text-sm" style={{ backgroundColor: '#ffa40015' }}>
                        <div className="font-medium mb-1" style={{ color: '#2B1C06' }}>{opp.title}</div>
                        {opp.savings > 0 && (
                          <div className="text-xs" style={{ color: '#2B1C06', opacity: 0.7 }}>
                            Potential savings: {formatTime(opp.savings)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center" style={{ color: '#2B1C06', opacity: 0.6 }}>
              <AlertCircle className="w-12 h-12 mb-3" />
              <div>Mobile performance data unavailable</div>
            </div>
          )}
        </div>

        {/* Desktop Performance */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Monitor className="w-5 h-5" style={{ color: '#73480C' }} />
            <h4 className="font-semibold text-lg" style={{ color: '#2B1C06' }}>Desktop</h4>
          </div>

          {desktop ? (
            <>
              <div className="flex flex-col items-center mb-6">
                <ScoreGauge score={Math.round(desktop.performance)} size={140} />
                <div className="text-xs mt-2 text-center" style={{ color: '#2B1C06', opacity: 0.6 }}>
                  Google PageSpeed Performance Score
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-lg text-center" style={{ backgroundColor: '#0cce6b15' }}>
                  <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>SEO</div>
                  <div className="text-xl font-bold" style={{ color: '#0cce6b' }}>{Math.round(desktop.seo)}</div>
                </div>
                <div className="p-3 rounded-lg text-center" style={{ backgroundColor: '#3b82f615' }}>
                  <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>Accessibility</div>
                  <div className="text-xl font-bold" style={{ color: '#3b82f6' }}>{Math.round(desktop.accessibility)}</div>
                </div>
                <div className="p-3 rounded-lg text-center col-span-2" style={{ backgroundColor: '#f59e0b15' }}>
                  <div className="text-xs mb-1" style={{ color: '#2B1C06', opacity: 0.7 }}>Best Practices</div>
                  <div className="text-xl font-bold" style={{ color: '#f59e0b' }}>{Math.round(desktop.bestPractices)}</div>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="font-semibold text-sm mb-3" style={{ color: '#2B1C06' }}>Core Web Vitals</h5>
                <div className="grid grid-cols-2 gap-2">
                  <MetricCard
                    label="FCP"
                    value={formatTime(desktop.metrics.fcp)}
                    color={getMetricColor(desktop.metrics.fcp, [1800, 3000])}
                  />
                  <MetricCard
                    label="LCP"
                    value={formatTime(desktop.metrics.lcp)}
                    color={getMetricColor(desktop.metrics.lcp, [2500, 4000])}
                  />
                  <MetricCard
                    label="TBT"
                    value={formatTime(desktop.metrics.tbt)}
                    color={getMetricColor(desktop.metrics.tbt, [200, 600])}
                  />
                  <MetricCard
                    label="CLS"
                    value={desktop.metrics.cls?.toFixed(3) || 'N/A'}
                    color={getMetricColor(desktop.metrics.cls ? desktop.metrics.cls * 1000 : null, [100, 250])}
                  />
                </div>
              </div>

              {desktop.opportunities.length > 0 && (
                <div className="mt-4">
                  <h5 className="font-semibold text-sm mb-2 flex items-center gap-2" style={{ color: '#2B1C06' }}>
                    <Zap className="w-4 h-4" style={{ color: '#ffa400' }} />
                    Opportunities
                  </h5>
                  <div className="space-y-2">
                    {desktop.opportunities.slice(0, 3).map((opp, idx) => (
                      <div key={idx} className="p-3 rounded-lg text-sm" style={{ backgroundColor: '#ffa40015' }}>
                        <div className="font-medium mb-1" style={{ color: '#2B1C06' }}>{opp.title}</div>
                        {opp.savings > 0 && (
                          <div className="text-xs" style={{ color: '#2B1C06', opacity: 0.7 }}>
                            Potential savings: {formatTime(opp.savings)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center" style={{ color: '#2B1C06', opacity: 0.6 }}>
              <AlertCircle className="w-12 h-12 mb-3" />
              <div>Desktop performance data unavailable</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
