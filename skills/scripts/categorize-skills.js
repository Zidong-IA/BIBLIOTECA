/**
 * Script para categorizar y mover skills a subcarpetas temáticas.
 *
 * Uso:
 *   node scripts/categorize-skills.js --dry-run   # Solo muestra los movimientos
 *   node scripts/categorize-skills.js --execute    # Ejecuta los movimientos
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SKILLS_DIR = path.join(ROOT, 'skills');

// ============================================================
// REGLAS DE CATEGORIZACIÓN (orden importa: más específico primero)
// ============================================================

const CATEGORY_RULES = [
  // --- CLOUD AZURE (prefijo azure-* y m365-*) ---
  {
    category: 'cloud-azure',
    prefixes: ['azure-', 'm365-', 'microsoft-azure-'],
  },
  // --- CLOUD AWS ---
  {
    category: 'cloud-aws',
    prefixes: ['aws-'],
    exact: ['cdk-patterns', 'terraform-aws-modules'],
  },
  // --- GAME DEV ---
  {
    category: 'game-dev',
    prefixes: ['game-development', 'godot-', 'unity-', 'unreal-'],
    exact: ['bevy-ecs-expert', 'shader-programming-glsl', 'minecraft-bukkit-pro'],
  },
  // --- MOBILE ---
  {
    category: 'mobile',
    prefixes: ['android-', 'ios-', 'flutter-', 'react-native-'],
    exact: [
      'mobile-developer', 'mobile-design', 'mobile-security-coder',
      'swiftui-expert-skill', 'app-store-optimization', 'expo-deployment',
      'upgrading-expo', 'android_ui_verification',
      'frontend-mobile-development-component-scaffold',
      'frontend-mobile-security-xss-scan',
    ],
  },
  // --- AUTOMATION TOOLS (CRM, plataformas, *-automation) ---
  {
    category: 'automation-tools',
    prefixes: [
      'activecampaign-', 'airtable-', 'amplitude-', 'asana-', 'bamboohr-',
      'basecamp-', 'bitbucket-', 'box-', 'brevo-', 'cal-com-', 'calendly-',
      'canva-', 'clickup-', 'close-', 'coda-', 'confluence-', 'convertkit-',
      'datadog-', 'discord-automation', 'docusign-', 'dropbox-', 'figma-',
      'freshdesk-', 'freshservice-', 'github-automation', 'gitlab-automation',
      'gmail-', 'google-analytics-', 'google-calendar-', 'google-drive-',
      'googlesheets-', 'helpdesk-', 'hubspot-', 'instagram-', 'intercom-',
      'jira-', 'klaviyo-', 'linear-automation', 'linkedin-automation',
      'linkedin-cli', 'mailchimp-', 'make-automation', 'microsoft-teams-',
      'miro-', 'mixpanel-', 'monday-', 'notion-automation', 'notion-template-',
      'one-drive-', 'outlook-', 'outlook-calendar-', 'pagerduty-',
      'pipedrive-', 'posthog-', 'postmark-', 'reddit-', 'render-automation',
      'salesforce-automation', 'segment-automation', 'segment-cdp',
      'sendgrid-', 'sentry-', 'shopify-automation', 'slack-automation',
      'square-', 'stripe-automation', 'supabase-automation', 'telegram-automation',
      'tiktok-', 'todoist-', 'trello-', 'twilio-', 'twitter-',
      'vercel-automation', 'wrike-', 'youtube-automation', 'zapier-',
      'zendesk-', 'zoho-', 'zoom-', 'apify-',
    ],
    exact: [
      'automate-whatsapp', 'observe-whatsapp', 'whatsapp-automation',
      'billing-automation', 'browser-automation', 'n8n-code-python',
      'n8n-mcp-tools-expert', 'n8n-node-configuration', 'workflow-automation',
      'make-automation', 'inngest', 'trigger-dev',
      'webflow-automation', 'x-twitter-scraper', 'x-article-publisher-skill',
      'firecrawl-scraper', 'youtube-summarizer', 'obsidian-clipper-template-creator',
    ],
  },
  // --- MARKETING & SEO ---
  {
    category: 'marketing-seo',
    prefixes: ['seo-'],
    exact: [
      'content-marketer', 'content-creator', 'copywriting', 'copy-editing',
      'content-strategy', 'brand-guidelines-anthropic', 'brand-guidelines-community',
      'internal-comms-anthropic', 'internal-comms-community',
      'local-legal-seo-audit', 'programmatic-seo', 'schema-markup',
      'social-content', 'viral-generator-builder', 'data-storytelling',
      'podcast-generation', 'daily-news-report', 'beautiful-prose',
      'nanobanana-ppt-skills', 'geo-fundamentals',
      'videodb', 'videodb-skills',
    ],
  },
  // --- AI AGENTS ---
  {
    category: 'ai-agents',
    prefixes: ['agent-', 'agents-'],
    exact: [
      'agentfolio', 'agentmail', 'ai-agent-development', 'ai-agents-architect',
      'autonomous-agent-patterns', 'autonomous-agents', 'computer-use-agents',
      'dispatching-parallel-agents', 'parallel-agents', 'multi-agent-brainstorming',
      'multi-agent-patterns', 'hierarchical-agent-memory',
      'hosted-agents-v2-py', 'crewai', 'langgraph',
      'subagent-driven-development', 'copilot-sdk',
      'conductor-implement', 'conductor-manage', 'conductor-new-track',
      'conductor-revert', 'conductor-setup', 'conductor-status', 'conductor-validator',
    ],
  },
  // --- AI / ML ---
  {
    category: 'ai-ml',
    prefixes: ['llm-', 'ml-', 'langchain-', 'langfuse', 'fal-'],
    exact: [
      'ai-ml', 'ai-engineer', 'ai-product', 'ai-wrapper-product',
      'machine-learning-ops-ml-pipeline', 'rag-engineer', 'rag-implementation',
      'embedding-strategies', 'hybrid-search-implementation',
      'similarity-search-implementation', 'vector-database-engineer',
      'vector-index-tuning', 'data-scientist', 'data-engineer',
      'data-engineering-data-driven-feature', 'data-engineering-data-pipeline',
      'data-quality-frameworks', 'spark-optimization',
      'prompt-engineer', 'prompt-engineering', 'prompt-engineering-patterns',
      'prompt-library', 'prompt-caching', 'research-engineer',
      'deep-research', 'evaluation', 'llm-evaluation',
      'notebooklm', 'imagen', 'gemini-api-dev',
      'claude-scientific-skills', 'claude-d3js-skill',
      'voice-ai-development', 'voice-ai-engine-development', 'voice-agents',
      'audio-transcriber', 'computer-vision-expert',
      'tavily-web', 'exa-search', 'search-specialist',
      'mlops-engineer', 'ml-pipeline-workflow',
      'dbt-transformation-patterns', 'airflow-dag-patterns',
      'backtesting-frameworks', 'quant-analyst',
      'hugging-face-cli', 'hugging-face-jobs',
      'similarity-search-patterns', 'crypto-bd-agent',
    ],
  },
  // --- SECURITY OFFENSIVE ---
  {
    category: 'security-offensive',
    prefixes: ['pentest-'],
    exact: [
      'active-directory-attacks', 'anti-reversing-techniques',
      'api-fuzzing-bug-bounty', 'attack-tree-construction',
      'burp-suite-testing', 'broken-authentication',
      'cloud-penetration-testing', 'ethical-hacking-methodology',
      'ffuf-claude-skill', 'file-path-traversal', 'firmware-analyst',
      'html-injection-testing', 'idor-testing', 'linux-privilege-escalation',
      'malware-analyst', 'memory-forensics', 'metasploit-framework',
      'privilege-escalation-methods', 'protocol-reverse-engineering',
      'red-team-tactics', 'red-team-tools', 'reverse-engineer',
      'scanning-tools', 'shodan-reconnaissance', 'smtp-penetration-testing',
      'sql-injection-testing', 'sqlmap-database-pentesting',
      'ssh-penetration-testing', 'vulnerability-scanner',
      'web-security-testing', 'webapp-testing', 'wireshark-analysis',
      'windows-privilege-escalation', 'wordpress-penetration-testing',
      'xss-html-injection', 'binary-analysis-patterns',
      'top-web-vulnerabilities',
    ],
  },
  // --- SECURITY DEFENSIVE ---
  {
    category: 'security-defensive',
    prefixes: ['security-'],
    exact: [
      'accessibility-compliance-accessibility-audit',
      'api-security-best-practices', 'api-security-testing',
      'auth-implementation-patterns', 'clerk-auth',
      'backend-security-coder', 'frontend-security-coder',
      'gdpr-data-handling', 'pci-compliance', 'customs-trade-compliance',
      'incident-responder', 'incident-response-incident-response',
      'incident-response-smart-fix', 'incident-runbook-templates',
      'laravel-security-audit', 'memory-safety-patterns',
      'mtls-configuration', 'on-call-handoff-patterns',
      'sast-configuration', 'secrets-management',
      'shellcheck-configuration', 'solidity-security',
      'stride-analysis-patterns', 'threat-mitigation-mapping',
      'threat-modeling-expert', 'wcag-audit-patterns',
      'k8s-security-policies', 'production-code-audit',
      'security',
    ],
  },
  // --- CONTEXT & CLAUDE ---
  {
    category: 'context-claude',
    prefixes: ['context-', 'claude-', 'cc-skill-'],
    exact: [
      'mcp-builder', 'mcp-builder-ms', 'manifest',
      'conversation-memory', 'memory-systems',
      'behavioral-modes', 'clarity-gate', 'sharp-edges',
      'loki-mode', 'skill-creator', 'skill-creator-ms',
      'skill-developer', 'skill-rails-upgrade', 'skill-seekers',
      'using-superpowers', 'superpowers-lab', 'infinite-gratitude',
      'varlock-claude-skill', 'claude-win11-speckit-update-skill',
      'claude-speed-reader', 'claude-ally-health',
      'context7-auto-research', 'linear-claude-skill',
      'concise-planning', 'executing-plans', 'planning-with-files',
      'brainstorming', 'kaizen', 'screenshots',
      'antigravity-workflows', 'development',
      'nerdzao-elite', 'nerdzao-elite-gemini-high',
      'oss-hunter',
    ],
  },
  // --- WEB FRONTEND ---
  {
    category: 'web-frontend',
    prefixes: [
      'react-', 'angular-', 'nextjs-', 'tailwind-', 'radix-',
      'hig-', 'stitch-',
    ],
    exact: [
      '3d-web-experience', 'frontend-design', 'frontend-developer',
      'frontend-dev-guidelines', 'frontend-ui-dark-ts',
      'web-design-guidelines', 'web-performance-optimization',
      'scroll-experience', 'ui-ux-designer', 'ui-ux-pro-max',
      'ui-skills', 'ui-visual-validator', 'canvas-design',
      'interactive-portfolio', 'core-components', 'theme-factory',
      'fp-ts-react', 'fp-ts-errors', 'fp-ts-pragmatic',
      'zustand-store-ts', 'convex', 'remotion-best-practices',
      'threejs-skills', 'web-artifacts-builder',
      'frontend-slides', 'algorithmic-art',
      'angular', 'graphql', 'mermaid-expert',
      'i18n-localization', 'multi-platform-apps-multi-platform',
    ],
  },
  // --- WEB BACKEND ---
  {
    category: 'web-backend',
    prefixes: [
      'fastapi-', 'nodejs-', 'nestjs-', 'django-', 'laravel-',
      'graphql-', 'grpc-',
    ],
    exact: [
      'backend-architect', 'backend-development-feature-development',
      'backend-dev-guidelines', 'api-design-principles',
      'api-documentation', 'api-documentation-generator', 'api-documenter',
      'api-patterns', 'api-testing-observability-api-mock',
      'openapi-spec-generation', 'firebase', 'supabase-automation',
      'payment-integration', 'paypal-integration', 'stripe-integration',
      'plaid-fintech', 'hubspot-integration', 'shopify-development',
      'shopify-apps', 'wordpress-plugin-development',
      'wordpress-theme-development', 'wordpress-woocommerce-development',
      'wordpress', 'moodle-external-api-development',
      'cloudflare-workers-expert', 'bun-development',
      'bullmq-specialist', 'email-systems', 'file-uploads',
      'error-handling-patterns', 'async-python-patterns',
      'salesforce-development', 'web3-testing',
      'dotnet-backend', 'dotnet-backend-patterns',
      'python-fastapi-development', 'algolia-search',
      'upstash-qstash', 'dbos-golang', 'dbos-python', 'dbos-typescript',
      'app-builder', 'blockchain-developer', 'defi-protocol-templates',
      'nft-standards',
    ],
  },
  // --- DEVOPS & CICD ---
  {
    category: 'devops-cicd',
    prefixes: [
      'docker-', 'kubernetes-', 'k8s-', 'helm-', 'terraform-',
      'deployment-', 'gitops-', 'vercel-deploy', 'vercel-deployment',
      'circleci-', 'github-actions-', 'github-workflow-',
      'gitlab-ci-', 'istio-', 'linkerd-',
    ],
    exact: [
      'appdeploy', 'cloud-devops', 'devops-troubleshooter',
      'server-management', 'service-mesh-expert', 'service-mesh-observability',
      'observability-engineer', 'observability-monitoring-monitor-setup',
      'observability-monitoring-slo-implement', 'distributed-tracing',
      'distributed-debugging-debug-trace', 'prometheus-configuration',
      'grafana-dashboards', 'slo-implementation',
      'environment-setup-guide', 'gcp-cloud-run',
      'bazel-build-optimization', 'turborepo-caching',
      'monorepo-architect', 'monorepo-management',
      'nx-workspace-patterns', 'hybrid-cloud-architect',
      'hybrid-cloud-networking', 'multi-cloud-architecture',
      'cloud-architect', 'cloudformation-best-practices',
      'cost-optimization', 'render-automation',
      'azd-deployment', 'cicd-automation-workflow-automate',
      'network-101', 'network-engineer',
    ],
  },
  // --- DATABASES ---
  {
    category: 'databases',
    prefixes: ['database-', 'postgres-', 'postgresql-', 'sql-'],
    exact: [
      'nosql-expert', 'prisma-expert', 'neon-postgres', 'using-neon',
      'data-structure-protocol', 'database', 'postgresql',
    ],
  },
  // --- ARCHITECTURE ---
  {
    category: 'architecture-patterns',
    prefixes: ['architecture-', 'c4-', 'ddd-', 'microservices-'],
    exact: [
      'architect-review', 'senior-architect', 'senior-fullstack',
      'cqrs-implementation', 'event-sourcing-architect', 'event-store-design',
      'projection-patterns', 'saga-orchestration',
      'domain-driven-design', 'software-architecture',
      'design-orchestration', 'design-md',
      'full-stack-orchestration-full-stack-feature',
      'backend-architect', 'architecture',
      'workflow-orchestration-patterns', 'workflow-patterns',
    ],
  },
  // --- CODE QUALITY (reviews, testing, debugging) ---
  {
    category: 'code-quality',
    prefixes: [
      'code-review-', 'code-refactoring-', 'codebase-cleanup-',
      'code-documentation-', 'comprehensive-review-',
      'error-debugging-', 'error-diagnostics-',
      'debugging-', 'tdd-', 'performance-testing-',
    ],
    exact: [
      'clean-code', 'codex-review', 'find-bugs',
      'systematic-debugging', 'debugger', 'error-detective',
      'e2e-testing', 'e2e-testing-patterns', 'playwright-skill',
      'test-automator', 'test-driven-development', 'test-fixing',
      'testing-patterns', 'testing-qa', 'unit-testing-test-generate',
      'bats-testing-patterns', 'javascript-testing-patterns',
      'python-testing-patterns', 'pypict-skill',
      'screen-reader-testing', 'lint-and-validate',
      'dependency-management-deps-audit', 'dependency-upgrade',
      'performance-engineer', 'performance-profiling',
      'application-performance-performance-optimization',
      'receiving-code-review', 'requesting-code-review',
      'fix-review', 'iterate-pr', 'create-pr',
      'verification-before-completion',
      'vibe-code-auditor', 'dx-optimizer',
      'code-reviewer', 'commit', 'address-github-comments',
      'git-advanced-workflows', 'git-pr-workflows-git-workflow',
      'git-pr-workflows-onboard', 'git-pr-workflows-pr-enhance',
      'git-pushing', 'github-issue-creator', 'using-git-worktrees',
      'finishing-a-development-branch',
      'framework-migration-code-migrate', 'framework-migration-deps-upgrade',
      'framework-migration-legacy-modernize', 'legacy-modernizer',
    ],
  },
  // --- DOCUMENTATION ---
  {
    category: 'documentation',
    prefixes: ['wiki-', 'documentation-'],
    exact: [
      'docs-architect', 'readme', 'reference-builder',
      'doc-coauthoring', 'docx', 'docx-official',
      'pdf', 'pdf-official', 'pptx', 'pptx-official',
      'xlsx', 'xlsx-official', 'libreoffice',
      'tutorial-engineer', 'changelog-automation',
      'postmortem-writing', 'writing-skills', 'writing-plans',
      'plan-writing', 'SPDD',
      'office-productivity', 'documentation',
    ],
  },
  // --- PROGRAMMING LANGUAGES ---
  {
    category: 'programming-languages',
    exact: [
      'python-pro', 'python-patterns', 'python-performance-optimization',
      'python-packaging', 'python-development-python-scaffold',
      'javascript-pro', 'javascript-mastery', 'modern-javascript-patterns',
      'typescript-pro', 'typescript-expert', 'typescript-advanced-types',
      'javascript-typescript-typescript-scaffold',
      'golang-pro', 'go-concurrency-patterns', 'go-playwright', 'go-rod-master',
      'rust-pro', 'rust-async-patterns', 'systems-programming-rust-project',
      'java-pro', 'kotlin-coroutines-expert',
      'csharp-pro', 'dotnet-architect',
      'ruby-pro', 'php-pro', 'scala-pro', 'elixir-pro',
      'haskell-pro', 'julia-pro', 'cpp-pro', 'c-pro',
      'bash-pro', 'bash-scripting', 'bash-linux', 'bash-defensive-patterns',
      'powershell-windows', 'posix-shell-pro', 'busybox-on-windows',
      'os-scripting', 'linux-shell-scripting', 'linux-troubleshooting',
      'pydantic-models-py', 'uv-package-manager',
      'temporal-golang-pro', 'temporal-python-pro', 'temporal-python-testing',
    ],
  },
  // --- BUSINESS & PRODUCT ---
  {
    category: 'business-product',
    prefixes: ['startup-'],
    exact: [
      'business-analyst', 'product-manager-toolkit',
      'competitive-landscape', 'competitor-alternatives',
      'market-sizing-analysis', 'kpi-dashboard-design',
      'risk-manager', 'risk-metrics-calculation',
      'legal-advisor', 'employment-contract-templates',
      'hr-pro', 'customer-support', 'sales-automator',
      'carrier-relationship-management', 'culture-index',
      'team-composition-analysis', 'team-collaboration-issue',
      'team-collaboration-standup-notes',
      'inventory-demand-planning', 'production-scheduling',
      'returns-reverse-logistics', 'logistics-exception-management',
      'energy-procurement', 'quality-nonconformance',
      'micro-saas-launcher', 'content-strategy',
      'last30days', 'track-management', 'vexor',
    ],
  },
  // --- DESKTOP & EMBEDDED ---
  {
    category: 'desktop-embedded',
    prefixes: ['avalonia-', 'makepad-'],
    exact: [
      'chrome-extension-developer', 'browser-extension-builder',
      'telegram-bot-builder', 'telegram-mini-app',
      'discord-bot-architect', 'slack-bot-builder',
      'slack-gif-creator', 'arm-cortex-expert',
      'personal-tool-builder', 'tool-design',
      'file-organizer', 'blockrun',
    ],
  },
  // --- CLOUD GENERAL (catch remaining cloud/terraform) ---
  {
    category: 'cloud-general',
    prefixes: ['cloud-', 'terraform-'],
    exact: [
      'multi-cloud-architecture', 'hybrid-cloud-architect',
      'hybrid-cloud-networking',
    ],
  },
];

// Skills que se quedan en la raíz (meta/especiales)
const ROOT_SKILLS = new Set([
  '00-andruia-consultant',
  '10-andruia-skill-smith',
  '20-andruia-niche-intelligence',
  'INSTRUCCIONES.md',
  'README.md',
  'workflow-bundles_readme.md',
  'workflow- bundlesREADME.md',
]);

function categorizeSkill(skillName) {
  if (ROOT_SKILLS.has(skillName)) return null; // stays in root

  for (const rule of CATEGORY_RULES) {
    // Check exact matches first
    if (rule.exact && rule.exact.includes(skillName)) {
      return rule.category;
    }
    // Check prefix matches
    if (rule.prefixes) {
      for (const prefix of rule.prefixes) {
        if (skillName.startsWith(prefix)) {
          return rule.category;
        }
      }
    }
  }

  return null; // uncategorized
}

function main() {
  const mode = process.argv[2] || '--dry-run';
  const isExecute = mode === '--execute';

  // Get all skill directories
  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true });
  const skillDirs = entries
    .filter(e => e.isDirectory() && !e.name.startsWith('.'))
    .map(e => e.name);

  const categorized = {};
  const uncategorized = [];

  for (const skill of skillDirs) {
    const category = categorizeSkill(skill);
    if (category === null && !ROOT_SKILLS.has(skill)) {
      uncategorized.push(skill);
    } else if (category) {
      if (!categorized[category]) categorized[category] = [];
      categorized[category].push(skill);
    }
  }

  // Print summary
  console.log('\n=== CATEGORIZATION SUMMARY ===\n');
  let total = 0;
  const sortedCats = Object.entries(categorized).sort((a, b) => b[1].length - a[1].length);
  for (const [cat, skills] of sortedCats) {
    console.log(`${cat}/ (${skills.length} skills)`);
    total += skills.length;
  }
  console.log(`\nRoot (meta): ${[...ROOT_SKILLS].filter(s => !s.includes('.')).length} skills`);
  console.log(`Uncategorized: ${uncategorized.length} skills`);
  console.log(`Total categorized: ${total}`);
  console.log(`Total skills: ${skillDirs.length}`);

  if (uncategorized.length > 0) {
    console.log('\n=== UNCATEGORIZED SKILLS ===');
    uncategorized.forEach(s => console.log(`  - ${s}`));
  }

  if (isExecute) {
    console.log('\n=== EXECUTING MOVES ===\n');

    // Create category directories
    for (const cat of Object.keys(categorized)) {
      const catDir = path.join(SKILLS_DIR, cat);
      if (!fs.existsSync(catDir)) {
        fs.mkdirSync(catDir, { recursive: true });
        console.log(`Created: skills/${cat}/`);
      }
    }

    // Move skills
    let moved = 0;
    for (const [cat, skills] of Object.entries(categorized)) {
      for (const skill of skills) {
        const src = path.join(SKILLS_DIR, skill);
        const dest = path.join(SKILLS_DIR, cat, skill);
        if (!fs.existsSync(src)) continue;
        if (fs.existsSync(dest)) continue;
        // Skip if source IS the category dir itself (name collision)
        if (skill === cat) {
          // Move to temp, then move inside category
          const tmp = path.join(SKILLS_DIR, `__tmp_${skill}`);
          fs.renameSync(src, tmp);
          // Recreate category dir if needed
          const catDir2 = path.join(SKILLS_DIR, cat);
          if (!fs.existsSync(catDir2)) {
            fs.mkdirSync(catDir2, { recursive: true });
          }
          fs.renameSync(tmp, dest);
          moved++;
          continue;
        }
        fs.renameSync(src, dest);
        moved++;
      }
    }

    console.log(`\nMoved ${moved} skills to ${Object.keys(categorized).length} categories.`);
  } else {
    console.log('\n(Dry run - use --execute to move files)');
  }
}

main();
