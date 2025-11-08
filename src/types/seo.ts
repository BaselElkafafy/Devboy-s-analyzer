export interface PageInput {
  url: string;
  page_title: string;
  meta_title?: string;
  meta_description?: string;
  h1_list: string[];
  h2_list: string[];
  text_content: string;
  images: Array<{ src: string; alt?: string }>;
  performance?: {
    lighthouse_score?: number;
    lcp_ms?: number;
    tbt_ms?: number;
    cls?: number;
    mobile_ok?: boolean;
  };
  language: 'EN' | 'AR';
  target_keywords?: string[];
}

export interface PerformanceMetrics {
  fcp: number | null;
  lcp: number | null;
  cls: number | null;
  tbt: number | null;
  si: number | null;
  tti: number | null;
}

export interface PerformanceData {
  performance: number;
  seo: number;
  accessibility: number;
  bestPractices: number;
  metrics: PerformanceMetrics;
  opportunities: Array<{
    id: string;
    title: string;
    description: string;
    savings: number;
  }>;
  diagnostics: Array<{
    id: string;
    title: string;
    description: string;
    score: number;
  }>;
}

export interface SEOAnalysisResult {
  seo_score: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  meta: {
    title: { found: string | null; length: number | null; issues: string[] };
    description: { found: string | null; length: number | null; issues: string[] };
    social: {
      og_title: string | null;
      og_description: string | null;
      og_image: string | null;
      issues: string[];
    };
    canonical: string | null;
    robots: string | null;
    viewport: string | null;
    recommended_title: string | null;
    recommended_description: string | null;
  };
  headings: {
    h1: { count: number; values: string[]; issues: string[] };
    h2_sample: string[];
    h3_sample?: string[];
  };
  keywords: {
    detected: string[];
    gaps: string[];
    target_match: { hits: string[]; missing: string[] };
    word_count: number;
    links_count: number;
  };
  images: {
    total: number;
    missing_alt: number;
    missing_dimensions?: number;
    large_files_hint: boolean;
  };
  technical: {
    has_ssl: boolean;
    canonical: string | null;
    viewport: string | null;
    robots: string | null;
    structured_data: boolean;
    mobile_performance: number | null;
    issues: string[];
  };
  ecom: {
    schema_hint: 'product' | 'none' | 'unknown';
    price_detected: boolean;
    trust_signals: string[];
  };
  performance: {
    mobile: PerformanceData | null;
    desktop: PerformanceData | null;
  };
  actions: Array<{
    priority: 1 | 2 | 3;
    item: string;
    why: string;
    how: string;
  }>;
  url: string;
  language: 'EN' | 'AR';
}
