---
name: market-sizing-analysis
description: "Calculates Total Addressable Market (TAM), Serviceable Addressable Market (SAM), and Serviceable Obtainable Market (SOM) using top-down, bottom-up, and value theory methodologies. Use when the user asks to size the market, calculate TAM, determine SAM, estimate SOM, calculate market opportunity, or assess total addressable market."
risk: unknown
source: community
date_added: '2026-02-27'
---

# Market Sizing Analysis

Calculates TAM, SAM, and SOM for startup opportunities using three complementary methodologies: top-down (industry reports), bottom-up (customer segment data), and value theory (willingness to pay).

## When to Use

Use when the user asks to:
- Calculate TAM, SAM, or SOM for a product or market
- Size a market opportunity for fundraising or strategy
- Estimate market potential for a new category or geography
- Validate market assumptions for a business plan
- Compare market sizing methodologies

## Quick Start Workflow

1. **Define the market** — Specify problem, customers, category, geography, time horizon
2. **Choose methodology** — Bottom-up (preferred by investors) or top-down + triangulation
3. **Gather data** — Industry reports, customer data, competitive intelligence
4. **Calculate TAM** — Apply methodology formulas below
5. **Narrow to SAM** — Apply product, geographic, and segment filters
6. **Estimate SOM** — Apply realistic capture rate (2-5% for new entrants)
7. **Validate** — Cross-check top-down vs bottom-up (should be within 30%)
8. **STOP if divergence > 50%** — Investigate assumptions before proceeding

## Formulas

### Top-Down
```
TAM = Total Market Category Size (from research reports)
SAM = TAM × Geographic % × Segment %
SOM = SAM × Capture Rate (2-5%)
```

### Bottom-Up (Most Credible for Investors)
```
TAM = Σ (Segment Size × Annual Revenue per Customer)
SAM = TAM × (Segments You Can Serve / Total Segments)
SOM = SAM × Penetration Rate (Year 3-5)
```

### Value Theory (For New Categories)
```
Value per Customer = Problem Cost × % Solved
Price per Customer = Value × Willingness to Pay (10-30%)
TAM = Total Potential Customers × Price per Customer
```

## Worked Example: AI Email Marketing SaaS

```
TAM (Top-Down):
  Global email marketing software = $10B

SAM:
  Geographic filter (North America) = 40%
  Product filter (e-commerce focus) = 30%
  Feature filter (AI capabilities)  = 60%
  SAM = $10B × 0.40 × 0.30 × 0.60 = $720M

SOM:
  Year 3 (2% capture) = $720M × 0.02 = $14.4M
  Year 5 (5% capture) = $720M × 0.05 = $36.0M

TAM (Bottom-Up validation):
  Target companies = 180,000 (e-commerce >$1M rev, NA)
  Average ACV = $4,000
  TAM = 180,000 × $4,000 = $720M ✓ (matches top-down SAM)
```

## Industry-Specific Formulas

| Market Type | TAM Formula |
|-------------|-------------|
| **SaaS** | Total Target Companies × ACV × (1 + Expansion Rate) |
| **Marketplace** | Category GMV × Take Rate |
| **Consumer** | Total Users × ARPU × Purchase Frequency |
| **B2B Services** | Target Companies × Avg Deal Size × Deals/Year |

## Validation Red Flags

| Red Flag | Threshold |
|----------|-----------|
| TAM too small for VC | < $1B |
| TAM unsupported by data | No credible sources cited |
| SOM too aggressive | > 10% in 5 years for new entrant |
| Methodology divergence | Top-down vs bottom-up differ > 50% |

## Reference Files

For detailed methodology worksheets, data source lists, and industry-specific templates, see:
- `references/methodology-deep-dive.md`
- `references/data-sources.md`
- `references/industry-templates.md`
- `examples/saas-market-sizing.md`
- `examples/marketplace-sizing.md`
- `examples/value-theory-example.md`
