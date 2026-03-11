# BIBLIOTECA

Base de conocimiento y herramientas para agentes de IA.
Mas de 1000 skills organizados por tematica, herramientas de productividad, y material de referencia.

## Estructura

```text
BIBLIOTECA/
├── skills/                # Motor de skills (1007 skills en 21 categorias)
│   ├── skills/            # Las skills organizadas por tematica
│   │   ├── cloud-azure/        (120)  SDKs y servicios Azure
│   │   ├── automation-tools/   (110)  Automatizacion: Zapier, n8n, CRMs, Apify
│   │   ├── code-quality/        (80)  Review, debugging, testing, refactoring
│   │   ├── web-frontend/        (71)  React, Angular, Next.js, UI/UX, web quality
│   │   ├── ai-ml/               (65)  ML, LLMs, RAG, data science, voice AI
│   │   ├── marketing-seo/       (62)  SEO, CRO, copywriting, ads, growth
│   │   ├── context-claude/      (57)  Context engineering, MCP, memoria, Claude
│   │   ├── devops-cicd/         (53)  Docker, K8s, Terraform, deployment
│   │   ├── web-backend/         (53)  Node, FastAPI, Django, APIs, pagos
│   │   ├── programming-languages/(47) Python, JS, Rust, Go, Java, Bash
│   │   ├── security-offensive/  (39)  Pentesting, red team, exploits
│   │   ├── business-product/    (38)  Producto, startups, analisis de mercado
│   │   ├── security-defensive/  (37)  Auditorias, compliance, hardening
│   │   ├── ai-agents/           (33)  Frameworks de agentes, multi-agente
│   │   ├── documentation/       (30)  Wikis, docs, Office, technical writing
│   │   ├── architecture-patterns/(28) DDD, microservicios, CQRS, C4
│   │   ├── databases/           (19)  PostgreSQL, SQL, NoSQL, Prisma
│   │   ├── desktop-embedded/    (16)  Extensions, bots, firmware, desktop
│   │   ├── mobile/              (14)  iOS, Android, Flutter, React Native
│   │   └── game-dev/            (9)   Unity, Godot, Unreal, shaders
│   ├── web-app/           # App web para explorar skills
│   ├── scripts/           # Scripts de build y validacion
│   ├── data/              # Indices JSON (catalog, aliases, bundles)
│   ├── docs/              # Guias detalladas
│   └── CATALOG.md         # Indice completo de skills
│
├── estructuras-de-prompts/ # System prompts, patrones y templates
│   ├── system-prompts-filtrados/      Prompts por empresa (Anthropic, OpenAI, Google, xAI)
│   ├── prompts-de-herramientas-ia/    Prompts de 35+ herramientas (Cursor, Devin, Replit...)
│   └── templates/                     Plantillas de estructura para nuevos proyectos
│
├── tools/                 # Herramientas
│   ├── claude-supermemory/    Plugin de memoria persistente para Claude
│   └── cli/                   Firecrawl CLI (web scraping para LLMs)
│
└── references/            # Material de referencia
    ├── public-apis/           Directorio de APIs publicas
    └── repos-referencia/      Repos de ejemplo y best practices
```

## Uso rapido

```bash
# Explorar skills por categoria
ls skills/skills/web-frontend/
ls skills/skills/ai-ml/

# Buscar un skill especifico
grep -r "nombre" skills/data/catalog.json

# Regenerar el catalogo
cd skills && node scripts/build-catalog.js

# Lanzar la web app de skills
cd skills && npm start
```
