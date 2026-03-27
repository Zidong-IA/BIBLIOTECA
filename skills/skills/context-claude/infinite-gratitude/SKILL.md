---
name: infinite-gratitude
description: "Conducts parallel deep research across multiple topics using 10 coordinated agents that search, gather sources, and synthesize findings into structured reports. Use when the user needs comprehensive research on complex topics, wants multiple perspectives gathered simultaneously, or asks to investigate, explore, or research a subject thoroughly."
risk: safe
source: "https://github.com/sstklen/infinite-gratitude"
date_added: "2026-02-27"
---

# Infinite Gratitude

Orchestrates 10 parallel research agents to conduct deep, multi-source investigation on complex topics. Each agent focuses on a distinct research angle, and results are synthesized into a unified report.

> **Source**: [sstklen/infinite-gratitude](https://github.com/sstklen/infinite-gratitude)

## When to Use

Use when the user asks to:
- Research a complex topic requiring multiple perspectives
- Investigate or explore a subject in depth
- Gather comprehensive information from diverse sources
- Compare viewpoints or synthesize findings across domains
- Conduct literature review or competitive analysis

## Workflow

1. **Define research scope** — Identify the topic, key questions, and desired depth
2. **Configure agents** — Assign each of the 10 agents a distinct research angle or sub-topic
3. **Execute parallel research** — All agents search, gather, and analyze sources concurrently
4. **Synthesize findings** — Merge agent outputs into a structured report with citations
5. **Validate and refine** — Cross-check findings for consistency, flag contradictions, and fill gaps

## Setup

```bash
git clone https://github.com/sstklen/infinite-gratitude
cd infinite-gratitude
# Follow setup instructions in the repository README
```

## Agent Roles (Default Configuration)

| Agent | Focus Area |
|-------|-----------|
| 1-2 | Primary topic research and key facts |
| 3-4 | Contrasting viewpoints and counterarguments |
| 5-6 | Historical context and trend analysis |
| 7-8 | Technical details and implementation specifics |
| 9-10 | Source verification and citation gathering |

## Output Format

The synthesized report includes:
- **Executive summary** — Key findings in 3-5 bullet points
- **Detailed analysis** — Section per research angle with sourced claims
- **Source list** — All references with relevance scores
- **Contradictions log** — Conflicting information flagged for review

For full configuration options and advanced usage, see the [official documentation](https://github.com/sstklen/infinite-gratitude).
