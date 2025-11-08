import { SEOAnalysisResult } from '../types/seo';

export function generateHumanSummary(result: SEOAnalysisResult): string {
  if (result.language === 'AR') {
    return generateArabicSummary(result);
  }
  return generateEnglishSummary(result);
}

function generateEnglishSummary(result: SEOAnalysisResult): string {
  const highlights: string[] = [];
  const issues: string[] = [];

  if (result.meta.title.found && result.meta.title.issues.length === 0) {
    highlights.push('Meta title is well-optimized');
  } else if (result.meta.title.issues.length > 0) {
    issues.push('Meta title needs optimization');
  }

  if (result.headings.h1.count === 1) {
    highlights.push('Proper H1 structure');
  } else if (result.headings.h1.count === 0) {
    issues.push('Missing H1 tag');
  } else {
    issues.push('Multiple H1 tags detected');
  }

  if (result.images.missing_alt > 0) {
    issues.push(`${result.images.missing_alt} images missing ALT text`);
  } else if (result.images.total > 0) {
    highlights.push('All images have ALT text');
  }

  if (result.technical.lighthouse_score && result.technical.lighthouse_score >= 90) {
    highlights.push('Excellent page performance');
  } else if (result.technical.issues.length > 0) {
    issues.push('Performance improvements needed');
  }

  if (result.ecom.trust_signals.length >= 2) {
    highlights.push('Strong trust signals present');
  }

  let html = '<div class="space-y-4">';

  html += '<div><h3 class="font-semibold text-lg mb-2" style="color: #2B1C06;">Quick Overview</h3>';
  html += `<p style="color: #2B1C06; opacity: 0.9;">Your page scored <strong>${result.seo_score}/100 (Grade ${result.grade})</strong>. `;

  if (result.seo_score >= 90) {
    html += 'Outstanding performance across all SEO factors.</p>';
  } else if (result.seo_score >= 75) {
    html += 'Strong foundation with room for improvement.</p>';
  } else if (result.seo_score >= 60) {
    html += 'Decent baseline but several optimizations needed.</p>';
  } else {
    html += 'Significant improvements required to compete in search.</p>';
  }
  html += '</div>';

  if (highlights.length > 0) {
    html += '<div><h4 class="font-semibold mb-2" style="color: #10b981;">✓ What\'s Working</h4><ul class="space-y-1">';
    highlights.forEach(h => {
      html += `<li style="color: #2B1C06; opacity: 0.9;">• ${h}</li>`;
    });
    html += '</ul></div>';
  }

  if (issues.length > 0) {
    html += '<div><h4 class="font-semibold mb-2" style="color: #ef4444;">⚠ Priority Issues</h4><ul class="space-y-1">';
    issues.forEach(i => {
      html += `<li style="color: #2B1C06; opacity: 0.9;">• ${i}</li>`;
    });
    html += '</ul></div>';
  }

  if (result.meta.recommended_title || result.meta.recommended_description) {
    html += '<div class="p-4 rounded-lg" style="background-color: #73480C08;"><h4 class="font-semibold mb-2" style="color: #73480C;">Recommended Updates</h4>';
    if (result.meta.recommended_title) {
      html += `<div class="mb-2"><strong style="color: #2B1C06;">Title:</strong> <span style="color: #2B1C06; opacity: 0.8;">${result.meta.recommended_title}</span></div>`;
    }
    if (result.meta.recommended_description) {
      html += `<div><strong style="color: #2B1C06;">Description:</strong> <span style="color: #2B1C06; opacity: 0.8;">${result.meta.recommended_description}</span></div>`;
    }
    html += '</div>';
  }

  html += '</div>';

  return html;
}

function generateArabicSummary(result: SEOAnalysisResult): string {
  const highlights: string[] = [];
  const issues: string[] = [];

  if (result.meta.title.found && result.meta.title.issues.length === 0) {
    highlights.push('عنوان الصفحة محسّن بشكل جيد');
  } else if (result.meta.title.issues.length > 0) {
    issues.push('عنوان الصفحة يحتاج إلى تحسين');
  }

  if (result.headings.h1.count === 1) {
    highlights.push('بنية H1 صحيحة');
  } else if (result.headings.h1.count === 0) {
    issues.push('عنوان H1 مفقود');
  } else {
    issues.push('عدة عناوين H1 تم اكتشافها');
  }

  if (result.images.missing_alt > 0) {
    issues.push(`${result.images.missing_alt} صور تفتقد نص ALT`);
  } else if (result.images.total > 0) {
    highlights.push('جميع الصور تحتوي على نص ALT');
  }

  if (result.technical.lighthouse_score && result.technical.lighthouse_score >= 90) {
    highlights.push('أداء ممتاز للصفحة');
  } else if (result.technical.issues.length > 0) {
    issues.push('تحسينات الأداء مطلوبة');
  }

  if (result.ecom.trust_signals.length >= 2) {
    highlights.push('إشارات ثقة قوية موجودة');
  }

  let html = '<div class="space-y-4" dir="rtl">';

  html += '<div><h3 class="font-semibold text-lg mb-2" style="color: #2B1C06;">نظرة عامة سريعة</h3>';
  html += `<p style="color: #2B1C06; opacity: 0.9;">حصلت صفحتك على <strong>${result.seo_score}/100 (الدرجة ${result.grade})</strong>. `;

  if (result.seo_score >= 90) {
    html += 'أداء متميز في جميع عوامل تحسين محركات البحث.</p>';
  } else if (result.seo_score >= 75) {
    html += 'أساس قوي مع إمكانية التحسين.</p>';
  } else if (result.seo_score >= 60) {
    html += 'مستوى جيد ولكن يحتاج عدة تحسينات.</p>';
  } else {
    html += 'تحسينات كبيرة مطلوبة للمنافسة في نتائج البحث.</p>';
  }
  html += '</div>';

  if (highlights.length > 0) {
    html += '<div><h4 class="font-semibold mb-2" style="color: #10b981;">✓ ما يعمل بشكل جيد</h4><ul class="space-y-1">';
    highlights.forEach(h => {
      html += `<li style="color: #2B1C06; opacity: 0.9;">• ${h}</li>`;
    });
    html += '</ul></div>';
  }

  if (issues.length > 0) {
    html += '<div><h4 class="font-semibold mb-2" style="color: #ef4444;">⚠ المشاكل ذات الأولوية</h4><ul class="space-y-1">';
    issues.forEach(i => {
      html += `<li style="color: #2B1C06; opacity: 0.9;">• ${i}</li>`;
    });
    html += '</ul></div>';
  }

  if (result.meta.recommended_title || result.meta.recommended_description) {
    html += '<div class="p-4 rounded-lg" style="background-color: #73480C08;"><h4 class="font-semibold mb-2" style="color: #73480C;">التحديثات الموصى بها</h4>';
    if (result.meta.recommended_title) {
      html += `<div class="mb-2"><strong style="color: #2B1C06;">العنوان:</strong> <span style="color: #2B1C06; opacity: 0.8;">${result.meta.recommended_title}</span></div>`;
    }
    if (result.meta.recommended_description) {
      html += `<div><strong style="color: #2B1C06;">الوصف:</strong> <span style="color: #2B1C06; opacity: 0.8;">${result.meta.recommended_description}</span></div>`;
    }
    html += '</div>';
  }

  html += '</div>';

  return html;
}
