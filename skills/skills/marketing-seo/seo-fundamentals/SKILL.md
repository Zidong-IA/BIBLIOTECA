---
name: seo-fundamentals
description: "Audits websites for SEO issues, recommends E-E-A-T improvements, evaluates Core Web Vitals, and implements technical SEO best practices. Use when the user asks to improve search rankings, run an SEO audit, optimize for Google, increase organic traffic, or review website visibility."
risk: unknown
source: community
date_added: '2026-02-27'
---

# SEO Fundamentals

Analyzes and improves search engine optimization across technical, content, and authority dimensions. Provides actionable audits rather than conceptual overviews.

## When to Use

Use when the user asks to:
- Audit a website or page for SEO issues
- Improve Google rankings or search visibility
- Optimize Core Web Vitals (LCP, INP, CLS)
- Review E-E-A-T signals on content
- Implement structured data or schema markup
- Fix technical SEO problems (crawlability, indexing, canonicalization)

## SEO Audit Workflow

1. **Technical audit** — Check crawlability, indexing, HTTPS, mobile-friendliness, and page speed
2. **Content audit** — Evaluate title tags, meta descriptions, headings, content quality, and E-E-A-T signals
3. **Structured data review** — Validate schema markup and rich result eligibility
4. **Core Web Vitals check** — Assess LCP (< 2.5s), INP (< 200ms), CLS (< 0.1)
5. **Recommendations** — Prioritize fixes by impact: content relevance > authority > page experience > technical baseline

## Technical SEO Checklist

```markdown
- [ ] XML sitemap exists and is submitted to Search Console
- [ ] robots.txt allows crawling of important pages
- [ ] Canonical tags set correctly on all pages
- [ ] HTTPS enabled site-wide with no mixed content
- [ ] Mobile-friendly responsive design
- [ ] Clean URL structure (no query parameter duplication)
- [ ] 404 pages return proper status codes
- [ ] Redirect chains resolved (max 1 hop)
- [ ] Semantic HTML with proper heading hierarchy
```

## Content Quality Signals

| Dimension | What to Check |
|-----------|---------------|
| **Relevance** | Does the page fully answer the target query? |
| **E-E-A-T** | Author credentials, first-hand experience, citations |
| **Depth** | Comprehensive coverage vs. thin content |
| **Originality** | Unique insights, not just rewritten existing content |
| **Freshness** | Last updated date, accuracy of information |

## Schema Markup Examples

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Page Title",
  "author": {
    "@type": "Person",
    "name": "Author Name",
    "url": "https://example.com/author"
  },
  "datePublished": "2026-01-15",
  "dateModified": "2026-03-01"
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is E-E-A-T?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Experience, Expertise, Authoritativeness, and Trustworthiness — a quality evaluation framework."
    }
  }]
}
```

## Core Web Vitals Targets

| Metric | Good | Needs Improvement | Poor |
|--------|------|-------------------|------|
| **LCP** | < 2.5s | 2.5s – 4.0s | > 4.0s |
| **INP** | < 200ms | 200ms – 500ms | > 500ms |
| **CLS** | < 0.1 | 0.1 – 0.25 | > 0.25 |

**Common fixes:**
- LCP: Optimize largest image (compress, use WebP, add `fetchpriority="high"`)
- INP: Reduce JavaScript execution time, break long tasks
- CLS: Set explicit `width`/`height` on images, avoid layout shifts from dynamic content

## Factor Priority (When Competing Pages Are Similar)

| Priority | Factor |
|----------|--------|
| Highest | Content relevance and quality |
| High | Authority and trust signals |
| Medium | Page experience (CWV, mobile UX) |
| Baseline | Technical accessibility (crawl, index) |

> Technical SEO enables ranking; content quality earns it.
