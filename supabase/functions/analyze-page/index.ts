import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface AnalysisRequest {
  url: string;
  language: 'EN' | 'AR';
  target_keywords?: string[];
  psi_api_key?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { url, language, target_keywords, psi_api_key }: AnalysisRequest = await req.json();

    if (!url) {
      return new Response(
        JSON.stringify({ error: 'URL is required' }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    if (!psi_api_key) {
      return new Response(
        JSON.stringify({ error: 'PageSpeed Insights API key is required' }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    const [pageResponse, mobilePageSpeedResponse, desktopPageSpeedResponse] = await Promise.all([
      fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; DevBoy-SEO-Analyzer/1.0)',
        },
      }),
      fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&key=${psi_api_key}&category=performance&category=seo&category=accessibility&category=best-practices`),
      fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=desktop&key=${psi_api_key}&category=performance&category=seo&category=accessibility&category=best-practices`),
    ]);

    if (!pageResponse.ok) {
      return new Response(
        JSON.stringify({ error: `Failed to fetch page: ${pageResponse.status}` }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    const html = await pageResponse.text();

    let mobilePageSpeed = null;
    let desktopPageSpeed = null;

    try {
      if (mobilePageSpeedResponse.ok) {
        mobilePageSpeed = await mobilePageSpeedResponse.json();
      }
    } catch (e) {
      console.warn('Failed to fetch mobile PageSpeed data:', e);
    }

    try {
      if (desktopPageSpeedResponse.ok) {
        desktopPageSpeed = await desktopPageSpeedResponse.json();
      }
    } catch (e) {
      console.warn('Failed to fetch desktop PageSpeed data:', e);
    }

    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';

    const metaDescMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
    const metaDescription = metaDescMatch ? metaDescMatch[1].trim() : '';

    const h1Matches = html.match(/<h1[^>]*>([^<]+)<\/h1>/gi);
    const h1Values = h1Matches ? h1Matches.map(h => h.replace(/<\/?h1[^>]*>/gi, '').trim()) : [];
    const h1Count = h1Values.length;

    const h2Matches = html.match(/<h2[^>]*>([^<]+)<\/h2>/gi);
    const h2Values = h2Matches ? h2Matches.map(h => h.replace(/<\/?h2[^>]*>/gi, '').trim()).slice(0, 5) : [];

    const imgMatches = html.match(/<img[^>]*>/gi) || [];
    const totalImages = imgMatches.length;
    const imagesWithAlt = imgMatches.filter(img => /alt=["'][^"']+["']/i.test(img)).length;
    const missingAlt = totalImages - imagesWithAlt;

    const linkMatches = html.match(/<a[^>]*href=["'][^"']*["'][^>]*>/gi) || [];
    const internalLinks = linkMatches.filter(link => {
      const hrefMatch = link.match(/href=["']([^"']*)["']/i);
      if (!hrefMatch) return false;
      const href = hrefMatch[1];
      return href.startsWith('/') || href.startsWith(url) || (!href.startsWith('http') && !href.startsWith('//'));
    }).length;
    const externalLinks = linkMatches.length - internalLinks;

    const ogTitleMatch = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']*)["']/i);
    const ogTitle = ogTitleMatch ? ogTitleMatch[1].trim() : null;

    const ogDescMatch = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']*)["']/i);
    const ogDescription = ogDescMatch ? ogDescMatch[1].trim() : null;

    const ogImageMatch = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']*)["']/i);
    const ogImage = ogImageMatch ? ogImageMatch[1].trim() : null;

    const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
    const canonicalUrl = canonicalMatch ? canonicalMatch[1].trim() : null;

    const robotsMatch = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
    const robotsMeta = robotsMatch ? robotsMatch[1].trim() : null;

    const viewportMatch = html.match(/<meta[^>]*name=["']viewport["'][^>]*content=["']([^"']*)["']/i);
    const viewport = viewportMatch ? viewportMatch[1].trim() : null;

    const structuredDataMatches = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([^<]*)<\/script>/gi);
    const hasStructuredData = !!structuredDataMatches;

    const hasSSL = url.startsWith('https://');

    const textContent = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const wordCount = textContent.split(/\s+/).length;

    const priceMatch = html.match(/\$\d+|\d+\s*(USD|EUR|GBP|SAR|AED)/i);
    const priceDetected = !!priceMatch;

    const metaTitleIssues: string[] = [];
    if (!title) metaTitleIssues.push('Missing title tag');
    else if (title.length < 30) metaTitleIssues.push('Title is too short (aim for 30-60 chars)');
    else if (title.length > 60) metaTitleIssues.push('Title is too long (keep under 60 chars)');

    const metaDescIssues: string[] = [];
    if (!metaDescription) metaDescIssues.push('Missing meta description');
    else if (metaDescription.length < 120) metaDescIssues.push('Description is too short (aim for 120-160 chars)');
    else if (metaDescription.length > 160) metaDescIssues.push('Description is too long (keep under 160 chars)');

    const ogIssues: string[] = [];
    if (!ogTitle) ogIssues.push('Missing og:title');
    if (!ogDescription) ogIssues.push('Missing og:description');
    if (!ogImage) ogIssues.push('Missing og:image');

    const h1Issues: string[] = [];
    if (h1Count === 0) h1Issues.push('No H1 heading found');
    else if (h1Count > 1) h1Issues.push(`Multiple H1 tags found (${h1Count})`);

    const technicalIssues: string[] = [];
    if (!hasSSL) technicalIssues.push('Not using HTTPS');
    if (!canonicalUrl) technicalIssues.push('Missing canonical URL');
    if (!viewport) technicalIssues.push('Missing viewport meta tag');
    if (!hasStructuredData) technicalIssues.push('No structured data (schema.org)');

    const detectedKeywords: string[] = [];
    const words = textContent.toLowerCase().split(/\s+/);
    const wordFreq: Record<string, number> = {};
    words.forEach(w => {
      if (w.length > 4) {
        wordFreq[w] = (wordFreq[w] || 0) + 1;
      }
    });
    const sorted = Object.entries(wordFreq).sort((a, b) => b[1] - a[1]).slice(0, 10);
    sorted.forEach(([word]) => detectedKeywords.push(word));

    let targetHits: string[] = [];
    let targetMissing: string[] = [];
    if (target_keywords && target_keywords.length > 0) {
      target_keywords.forEach(kw => {
        const kwLower = kw.toLowerCase();
        if (textContent.toLowerCase().includes(kwLower)) {
          targetHits.push(kw);
        } else {
          targetMissing.push(kw);
        }
      });
    }

    let titleScore = 0;
    if (title.length >= 30 && title.length <= 60) titleScore = 100;
    else if (title.length > 0) titleScore = 50;

    let metaDescScore = 0;
    if (metaDescription.length >= 120 && metaDescription.length <= 160) metaDescScore = 100;
    else if (metaDescription.length > 0) metaDescScore = 50;

    const h1Score = h1Count === 1 ? 100 : (h1Count > 0 ? 50 : 0);
    const imageScore = totalImages > 0 ? Math.round((imagesWithAlt / totalImages) * 100) : 100;
    const linkScore = internalLinks > 2 && externalLinks > 0 ? 100 : 50;
    const ogScore = (ogTitle && ogDescription && ogImage) ? 100 : ((ogTitle || ogDescription) ? 50 : 0);
    const technicalScore = (
      (hasSSL ? 25 : 0) +
      (canonicalUrl ? 25 : 0) +
      (viewport ? 25 : 0) +
      (hasStructuredData ? 25 : 0)
    );

    const seoScore = Math.round(
      (titleScore * 0.2) +
      (metaDescScore * 0.2) +
      (h1Score * 0.15) +
      (imageScore * 0.1) +
      (linkScore * 0.1) +
      (ogScore * 0.15) +
      (technicalScore * 0.1)
    );

    const grade = seoScore >= 90 ? 'A' : seoScore >= 80 ? 'B' : seoScore >= 70 ? 'C' : seoScore >= 60 ? 'D' : 'F';

    const actions: Array<{ priority: 1 | 2 | 3; item: string; why: string; how: string }> = [];

    if (metaTitleIssues.length > 0) {
      actions.push({
        priority: 1,
        item: 'Fix Title Tag',
        why: 'Title tag is critical for search rankings and click-through rates',
        how: 'Create a unique, descriptive title between 30-60 characters that includes your main keyword',
      });
    }

    if (metaDescIssues.length > 0) {
      actions.push({
        priority: 1,
        item: 'Optimize Meta Description',
        why: 'Meta descriptions influence click-through rates from search results',
        how: 'Write a compelling description between 120-160 characters that summarizes the page',
      });
    }

    if (h1Issues.length > 0) {
      actions.push({
        priority: 2,
        item: 'Fix H1 Heading',
        why: 'H1 tags help search engines understand page content hierarchy',
        how: 'Use exactly one H1 tag per page with your primary keyword',
      });
    }

    if (missingAlt > 0) {
      actions.push({
        priority: 2,
        item: `Add Alt Text to ${missingAlt} Images`,
        why: 'Alt text improves accessibility and helps search engines understand images',
        how: 'Add descriptive alt attributes to all images, including relevant keywords naturally',
      });
    }

    if (ogIssues.length > 0) {
      actions.push({
        priority: 2,
        item: 'Add Open Graph Tags',
        why: 'OG tags control how your page appears when shared on social media',
        how: 'Add og:title, og:description, and og:image meta tags to your page',
      });
    }

    if (!hasStructuredData) {
      actions.push({
        priority: 3,
        item: 'Add Structured Data',
        why: 'Schema markup helps search engines display rich snippets',
        how: 'Implement JSON-LD structured data for Product, Organization, or BreadcrumbList',
      });
    }

    actions.sort((a, b) => a.priority - b.priority);

    function parsePageSpeedData(pageSpeedData: any) {
      if (!pageSpeedData) return null;

      const lighthouse = pageSpeedData.lighthouseResult;
      const categories = lighthouse.categories;
      const audits = lighthouse.audits;

      const metrics = audits['metrics']?.details?.items?.[0] || {};

      const opportunities = Object.entries(audits)
        .filter(([_, audit]: any) => audit.details?.type === 'opportunity' && audit.score !== null && audit.score < 1)
        .map(([id, audit]: any) => ({
          id,
          title: audit.title,
          description: audit.description,
          savings: audit.details?.overallSavingsMs || 0,
        }))
        .sort((a, b) => b.savings - a.savings)
        .slice(0, 5);

      const diagnostics = Object.entries(audits)
        .filter(([_, audit]: any) => audit.details?.type === 'table' && audit.score !== null && audit.score < 1)
        .map(([id, audit]: any) => ({
          id,
          title: audit.title,
          description: audit.description,
          score: audit.score || 0,
        }))
        .slice(0, 5);

      return {
        performance: Math.round((categories.performance?.score || 0) * 100),
        seo: Math.round((categories.seo?.score || 0) * 100),
        accessibility: Math.round((categories.accessibility?.score || 0) * 100),
        bestPractices: Math.round((categories['best-practices']?.score || 0) * 100),
        metrics: {
          fcp: metrics.firstContentfulPaint || null,
          lcp: metrics.largestContentfulPaint || null,
          cls: metrics.cumulativeLayoutShift || null,
          tbt: metrics.totalBlockingTime || null,
          si: metrics.speedIndex || null,
          tti: metrics.interactive || null,
        },
        opportunities,
        diagnostics,
      };
    }

    const mobilePerformanceData = parsePageSpeedData(mobilePageSpeed);
    const desktopPerformanceData = parsePageSpeedData(desktopPageSpeed);

    const result = {
      seo_score: seoScore,
      grade,
      url,
      language,
      meta: {
        title: {
          found: title || null,
          length: title.length,
          issues: metaTitleIssues,
        },
        description: {
          found: metaDescription || null,
          length: metaDescription.length,
          issues: metaDescIssues,
        },
        social: {
          og_title: ogTitle,
          og_description: ogDescription,
          og_image: ogImage,
          issues: ogIssues,
        },
        canonical: canonicalUrl,
        robots: robotsMeta,
        viewport,
        recommended_title: null,
        recommended_description: null,
      },
      headings: {
        h1: {
          count: h1Count,
          values: h1Values,
          issues: h1Issues,
        },
        h2_sample: h2Values,
      },
      keywords: {
        detected: detectedKeywords,
        gaps: targetMissing,
        target_match: {
          hits: targetHits,
          missing: targetMissing,
        },
        word_count: wordCount,
        links_count: linkMatches.length,
      },
      images: {
        total: totalImages,
        missing_alt: missingAlt,
        large_files_hint: false,
      },
      technical: {
        has_ssl: hasSSL,
        canonical: canonicalUrl,
        viewport,
        robots: robotsMeta,
        structured_data: hasStructuredData,
        mobile_performance: mobilePerformanceData?.performance || null,
        issues: technicalIssues,
      },
      ecom: {
        schema_hint: hasStructuredData ? 'product' : 'none',
        price_detected: priceDetected,
        trust_signals: [],
      },
      performance: {
        mobile: mobilePerformanceData,
        desktop: desktopPerformanceData,
      },
      actions,
    };

    return new Response(
      JSON.stringify(result),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (err) {
    console.error('Analysis error:', err);
    return new Response(
      JSON.stringify({ error: 'Failed to analyze page', details: err.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});