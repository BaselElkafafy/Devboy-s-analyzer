import { PageInput, SEOAnalysisResult } from '../types/seo';

export function analyzeSEO(input: PageInput): SEOAnalysisResult {
  let totalScore = 0;

  const metaAnalysis = analyzeMeta(input);
  totalScore += metaAnalysis.score;

  const headingsAnalysis = analyzeHeadings(input);
  totalScore += headingsAnalysis.score;

  const contentAnalysis = analyzeContent(input);
  totalScore += contentAnalysis.score;

  const imagesAnalysis = analyzeImages(input);
  totalScore += imagesAnalysis.score;

  const technicalAnalysis = analyzeTechnical(input);
  totalScore += technicalAnalysis.score;

  const ecomAnalysis = analyzeEcommerce(input);
  totalScore += ecomAnalysis.score;

  const grade = getGrade(totalScore);

  const actions = generateActions({
    metaAnalysis,
    headingsAnalysis,
    contentAnalysis,
    imagesAnalysis,
    technicalAnalysis,
    ecomAnalysis,
  });

  return {
    seo_score: Math.round(totalScore),
    grade,
    meta: metaAnalysis.details,
    headings: headingsAnalysis.details,
    keywords: contentAnalysis.keywords,
    images: imagesAnalysis.details,
    technical: technicalAnalysis.details,
    ecom: ecomAnalysis.details,
    actions,
    url: input.url,
    language: input.language,
  };
}

function analyzeMeta(input: PageInput) {
  const maxScore = 25;
  let score = 0;
  const issues: string[] = [];
  const descIssues: string[] = [];

  const title = input.meta_title || input.page_title || null;
  const titleLength = title?.length || null;

  if (!title) {
    issues.push('Meta title is missing');
  } else {
    if (titleLength! >= 30 && titleLength! <= 60) {
      score += 10;
    } else if (titleLength! < 30) {
      issues.push(`Title too short (${titleLength} chars). Aim for 30-60.`);
      score += 5;
    } else {
      issues.push(`Title too long (${titleLength} chars). Keep it under 60.`);
      score += 7;
    }

    const hasKeyword = input.target_keywords?.some(kw =>
      title.toLowerCase().includes(kw.toLowerCase())
    );
    if (input.target_keywords && input.target_keywords.length > 0) {
      if (hasKeyword) {
        score += 5;
      } else {
        issues.push('Primary keyword not found in title');
        score += 2;
      }
    } else {
      score += 3;
    }
  }

  const desc = input.meta_description || null;
  const descLength = desc?.length || null;

  if (!desc) {
    descIssues.push('Meta description is missing');
  } else {
    if (descLength! <= 155) {
      score += 7;
    } else {
      descIssues.push(`Description too long (${descLength} chars). Keep it under 155.`);
      score += 4;
    }

    const hasKeyword = input.target_keywords?.some(kw =>
      desc.toLowerCase().includes(kw.toLowerCase())
    );
    if (input.target_keywords && input.target_keywords.length > 0) {
      if (hasKeyword) {
        score += 3;
      } else {
        descIssues.push('Primary keyword not in description');
        score += 1;
      }
    } else {
      score += 2;
    }
  }

  const recommendedTitle = !title || issues.length > 0
    ? generateRecommendedTitle(input)
    : null;

  const recommendedDescription = !desc || descIssues.length > 0
    ? generateRecommendedDescription(input)
    : null;

  return {
    score: (score / maxScore) * 25,
    details: {
      title: { found: title, length: titleLength, issues },
      description: { found: desc, length: descLength, issues: descIssues },
      recommended_title: recommendedTitle,
      recommended_description: recommendedDescription,
    },
  };
}

function analyzeHeadings(input: PageInput) {
  const maxScore = 15;
  let score = 0;
  const issues: string[] = [];

  const h1Count = input.h1_list.length;

  if (h1Count === 0) {
    issues.push('No H1 tag found');
  } else if (h1Count === 1) {
    score += 8;
    const h1 = input.h1_list[0];
    const hasKeyword = input.target_keywords?.some(kw =>
      h1.toLowerCase().includes(kw.toLowerCase())
    );
    if (input.target_keywords && input.target_keywords.length > 0 && hasKeyword) {
      score += 2;
    }
  } else {
    issues.push(`Multiple H1 tags found (${h1Count}). Use only one.`);
    score += 3;
  }

  if (input.h2_list.length > 0) {
    score += 5;
  } else {
    issues.push('No H2 tags found. Add subheadings for structure.');
  }

  return {
    score: (score / maxScore) * 15,
    details: {
      h1: { count: h1Count, values: input.h1_list, issues },
      h2_sample: input.h2_list.slice(0, 6),
    },
  };
}

function analyzeContent(input: PageInput) {
  const maxScore = 25;
  let score = 10;

  const words = input.text_content.toLowerCase().split(/\s+/);
  const wordCount = words.length;

  const detected: string[] = [];
  const allKeywords = input.target_keywords || [];

  allKeywords.forEach(kw => {
    const kwLower = kw.toLowerCase();
    if (words.includes(kwLower)) {
      detected.push(kwLower);
    }
  });

  const targetMatch = {
    hits: detected,
    missing: allKeywords.filter(kw => !detected.includes(kw.toLowerCase())),
  };

  if (allKeywords.length > 0) {
    const matchRate = detected.length / allKeywords.length;
    score += matchRate * 10;
  } else {
    score += 5;
  }

  if (wordCount > 300) {
    score += 5;
  } else {
    score += 2;
  }

  const gaps: string[] = [];
  if (wordCount < 300) {
    gaps.push('Add more content (aim for 300+ words)');
  }
  if (!input.text_content.includes('http')) {
    gaps.push('Consider adding internal/external links');
  }

  return {
    score: (score / maxScore) * 25,
    keywords: {
      detected,
      gaps,
      target_match: targetMatch,
    },
  };
}

function analyzeImages(input: PageInput) {
  const maxScore = 10;
  let score = 0;

  const total = input.images.length;
  const missingAlt = input.images.filter(img => !img.alt || img.alt.trim() === '').length;

  if (total === 0) {
    score += 5;
  } else {
    if (missingAlt === 0) {
      score += 10;
    } else {
      const altRate = (total - missingAlt) / total;
      score += altRate * 10;
    }
  }

  return {
    score: (score / maxScore) * 10,
    details: {
      total,
      missing_alt: missingAlt,
      large_files_hint: false,
    },
  };
}

function analyzeTechnical(input: PageInput) {
  const maxScore = 15;
  let score = 0;
  const issues: string[] = [];

  const perf = input.performance;

  if (perf?.lighthouse_score !== undefined) {
    if (perf.lighthouse_score >= 90) {
      score += 5;
    } else if (perf.lighthouse_score >= 50) {
      score += 3;
      issues.push(`Lighthouse score is ${perf.lighthouse_score}. Aim for 90+.`);
    } else {
      score += 1;
      issues.push(`Low Lighthouse score (${perf.lighthouse_score}). Optimize performance.`);
    }
  } else {
    score += 2;
    issues.push('Lighthouse score not provided');
  }

  if (perf?.lcp_ms !== undefined) {
    if (perf.lcp_ms < 2500) {
      score += 3;
    } else {
      issues.push(`LCP is ${perf.lcp_ms}ms. Keep it under 2500ms.`);
      score += 1;
    }
  } else {
    score += 1;
  }

  if (perf?.mobile_ok !== undefined) {
    if (perf.mobile_ok) {
      score += 4;
    } else {
      issues.push('Page is not mobile-friendly');
      score += 1;
    }
  } else {
    score += 2;
  }

  if (perf?.cls !== undefined) {
    if (perf.cls < 0.1) {
      score += 3;
    } else {
      issues.push(`CLS is ${perf.cls}. Aim for < 0.1 for visual stability.`);
      score += 1;
    }
  } else {
    score += 1;
  }

  return {
    score: (score / maxScore) * 15,
    details: {
      lighthouse_score: perf?.lighthouse_score || null,
      lcp_ms: perf?.lcp_ms || null,
      tbt_ms: perf?.tbt_ms || null,
      cls: perf?.cls || null,
      mobile_ok: perf?.mobile_ok || null,
      issues,
    },
  };
}

function analyzeEcommerce(input: PageInput) {
  const maxScore = 10;
  let score = 0;

  const textLower = input.text_content.toLowerCase();

  const pricePattern = /\$|€|£|price|cost|usd|eur|gbp|sar|aed/i;
  const priceDetected = pricePattern.test(textLower);

  if (priceDetected) {
    score += 3;
  }

  const trustSignals: string[] = [];
  if (/review|rating|star/i.test(textLower)) {
    trustSignals.push('reviews');
    score += 2;
  }
  if (/return|refund|guarantee/i.test(textLower)) {
    trustSignals.push('returns policy');
    score += 2;
  }
  if (/shipping|delivery|free shipping/i.test(textLower)) {
    trustSignals.push('shipping info');
    score += 1;
  }
  if (/secure|ssl|safe|trust/i.test(textLower)) {
    trustSignals.push('security badges');
    score += 1;
  }

  const schemaHint: 'product' | 'none' | 'unknown' =
    priceDetected && textLower.includes('product') ? 'product' : 'unknown';

  if (schemaHint === 'product') {
    score += 1;
  }

  return {
    score: (score / maxScore) * 10,
    details: {
      schema_hint: schemaHint,
      price_detected: priceDetected,
      trust_signals: trustSignals,
    },
  };
}

function getGrade(score: number): 'A' | 'B' | 'C' | 'D' | 'F' {
  if (score >= 90) return 'A';
  if (score >= 75) return 'B';
  if (score >= 60) return 'C';
  if (score >= 50) return 'D';
  return 'F';
}

function generateRecommendedTitle(input: PageInput): string {
  const keyword = input.target_keywords?.[0] || 'Product';
  const brand = 'YourBrand';
  return `${keyword} - Premium Quality | ${brand}`;
}

function generateRecommendedDescription(input: PageInput): string {
  const keyword = input.target_keywords?.[0] || 'product';
  return `Shop ${keyword} with fast shipping and easy returns. Premium quality guaranteed. Order now and save.`;
}

function generateActions(analyses: any) {
  const actions: Array<{
    priority: 1 | 2 | 3;
    item: string;
    why: string;
    how: string;
  }> = [];

  if (analyses.metaAnalysis.details.title.issues.length > 0) {
    actions.push({
      priority: 1,
      item: 'Fix meta title',
      why: 'Title is crucial for rankings and click-through rate',
      how: analyses.metaAnalysis.details.recommended_title || 'Use 30-60 chars with primary keyword near start',
    });
  }

  if (analyses.headingsAnalysis.details.h1.issues.length > 0) {
    actions.push({
      priority: 1,
      item: 'Fix H1 structure',
      why: 'H1 signals main topic to search engines',
      how: 'Use exactly one H1 that includes your primary keyword',
    });
  }

  if (analyses.metaAnalysis.details.description.issues.length > 0) {
    actions.push({
      priority: 2,
      item: 'Optimize meta description',
      why: 'Improves click-through rate from search results',
      how: analyses.metaAnalysis.details.recommended_description || 'Write 120-155 chars with keyword and benefit',
    });
  }

  if (analyses.imagesAnalysis.details.missing_alt > 0) {
    actions.push({
      priority: 2,
      item: `Add ALT text to ${analyses.imagesAnalysis.details.missing_alt} images`,
      why: 'ALT text helps search engines understand images',
      how: 'Write descriptive ALT text including relevant keywords naturally',
    });
  }

  if (analyses.technicalAnalysis.details.issues.length > 0) {
    actions.push({
      priority: 2,
      item: 'Improve page speed',
      why: 'Faster pages rank higher and convert better',
      how: 'Compress images, minimize JS/CSS, enable caching',
    });
  }

  if (analyses.contentAnalysis.keywords.gaps.length > 0) {
    actions.push({
      priority: 3,
      item: 'Expand content',
      why: 'More comprehensive content ranks for more keywords',
      how: analyses.contentAnalysis.keywords.gaps.join('; '),
    });
  }

  if (!analyses.ecomAnalysis.details.price_detected) {
    actions.push({
      priority: 3,
      item: 'Display pricing clearly',
      why: 'Price visibility improves conversion and search appearance',
      how: 'Show price prominently with currency symbol',
    });
  }

  if (analyses.ecomAnalysis.details.trust_signals.length < 2) {
    actions.push({
      priority: 3,
      item: 'Add trust signals',
      why: 'Trust markers increase conversion rates',
      how: 'Add reviews, return policy, security badges',
    });
  }

  return actions.sort((a, b) => a.priority - b.priority).slice(0, 8);
}
