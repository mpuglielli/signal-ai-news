// G2 AI Category Intelligence
// Auto-refreshed by scheduled task — every 2 weeks
// Last fetched: 2026-12-01

const categories = [
  {
    name: 'Agentic AI',
    slug: 'agentic-ai',
    g2_url: 'https://www.g2.com/categories/agentic-ai',
    signal: 'hot',        // hot | growing | emerging | stable
    signal_label: 'Hottest Category',
    description: 'AI systems that autonomously plan, reason, and execute multi-step tasks — the defining shift from passive tools to active digital workers.',
    product_count_label: '35+ products',
    top_products: [
      { name: 'ClickUp',    slug: 'clickup',    stars: 4.6, reviews: 16068, g2_url: 'https://www.g2.com/products/clickup/reviews' },
      { name: 'Paylocity',  slug: 'paylocity',  stars: 4.4, reviews: 6398,  g2_url: 'https://www.g2.com/products/paylocity/reviews' },
      { name: 'HiBob',      slug: 'hibob-hris', stars: 4.5, reviews: 2754,  g2_url: 'https://www.g2.com/products/hibob-hris/reviews' },
      { name: 'Retell AI',  slug: 'retell-ai',  stars: 4.8, reviews: 2656,  g2_url: 'https://www.g2.com/products/retell-ai/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
  {
    name: 'Generative AI',
    slug: 'generative-ai',
    g2_url: 'https://www.g2.com/categories/generative-ai',
    signal: 'growing',
    signal_label: 'Fastest Growing',
    description: 'Foundation models and applications that generate text, images, video, and code — now powering the core of every B2B SaaS product roadmap.',
    product_count_label: '200+ products',
    top_products: [
      { name: 'Notion',     slug: 'notion',     stars: 4.6, reviews: 14034, g2_url: 'https://www.g2.com/products/notion/reviews' },
      { name: 'ChatGPT',    slug: 'chatgpt',    stars: 4.6, reviews: 5791,  g2_url: 'https://www.g2.com/products/chatgpt/reviews' },
      { name: 'Simplified', slug: 'simplified', stars: 4.6, reviews: 5011,  g2_url: 'https://www.g2.com/products/simplified/reviews' },
      { name: 'Synthesia',  slug: 'synthesia',  stars: 4.6, reviews: 2869,  g2_url: 'https://www.g2.com/products/synthesia/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
  {
    name: 'Generative AI Infrastructure',
    slug: 'generative-ai-infrastructure',
    g2_url: 'https://www.g2.com/categories/generative-ai-infrastructure',
    signal: 'emerging',
    signal_label: 'B2B Backbone',
    description: 'The stack powering enterprise AI deployment — model APIs, vector databases, MLOps, and the platforms B2B vendors build on.',
    product_count_label: '480+ products',
    top_products: [
      { name: 'Firecrawl',       slug: 'firecrawl',       stars: 4.7, reviews: 1873, g2_url: 'https://www.g2.com/products/firecrawl/reviews' },
      { name: 'Databricks',      slug: 'databricks',      stars: 4.6, reviews: 1436, g2_url: 'https://www.g2.com/products/databricks/reviews' },
      { name: 'Gemini platform', slug: 'gemini-platform', stars: 4.3, reviews: 926,  g2_url: 'https://www.g2.com/products/gemini-platform/reviews' },
      { name: 'LangChain',       slug: 'langchain',       stars: 4.5, reviews: 163,  g2_url: 'https://www.g2.com/products/langchain/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
  {
    name: 'AI Writing Assistant',
    slug: 'ai-writing-assistant',
    g2_url: 'https://www.g2.com/categories/ai-writing-assistant',
    signal: 'stable',
    signal_label: 'Market Leader',
    description: 'The first mass-market AI category — now table stakes for B2B SaaS. Differentiation has moved to vertical depth and workflow integration.',
    product_count_label: '1,200+ products',
    top_products: [
      { name: 'Grammarly',  slug: 'grammarly',  stars: 4.7, reviews: 14178, g2_url: 'https://www.g2.com/products/grammarly/reviews' },
      { name: 'Notion',     slug: 'notion',     stars: 4.6, reviews: 14034, g2_url: 'https://www.g2.com/products/notion/reviews' },
      { name: 'Simplified', slug: 'simplified', stars: 4.6, reviews: 5011,  g2_url: 'https://www.g2.com/products/simplified/reviews' },
      { name: 'Writesonic', slug: 'writesonic', stars: 4.7, reviews: 2151,  g2_url: 'https://www.g2.com/products/writesonic/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
  {
    name: 'AI Governance Tools',
    slug: 'ai-governance-tools',
    g2_url: 'https://www.g2.com/categories/ai-governance-tools',
    signal: 'emerging',
    signal_label: 'Watch This Space',
    description: 'Tools for auditing, monitoring, and governing AI systems in enterprise environments — demand accelerating with EU AI Act enforcement.',
    product_count_label: '600+ products',
    top_products: [
      { name: 'JumpCloud',                          slug: 'jumpcloud', stars: 4.5, reviews: 4154, g2_url: 'https://www.g2.com/products/jumpcloud/reviews' },
      { name: 'Drata',                              slug: 'drata',     stars: 4.7, reviews: 1400, g2_url: 'https://www.g2.com/products/drata/reviews' },
      { name: 'Willow AI Governance Control Plane', slug: 'willow-ai', stars: 4.9, reviews: 291,  g2_url: 'https://www.g2.com/products/willow-ai/reviews' },
      { name: 'Coder',                              slug: 'coder',     stars: 4.2, reviews: 242,  g2_url: 'https://www.g2.com/products/coder/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
  {
    name: 'MLOps Platforms',
    slug: 'mlops-platforms',
    g2_url: 'https://www.g2.com/categories/mlops-platforms',
    signal: 'growing',
    signal_label: 'Enterprise Demand',
    description: 'Operationalizing machine learning at scale — model monitoring, deployment pipelines, and experiment tracking for production AI.',
    product_count_label: '360+ products',
    top_products: [
      { name: 'Databricks',      slug: 'databricks',                stars: 4.6, reviews: 1436, g2_url: 'https://www.g2.com/products/databricks/reviews' },
      { name: 'Gemini platform', slug: 'gemini-platform',           stars: 4.3, reviews: 926,  g2_url: 'https://www.g2.com/products/gemini-platform/reviews' },
      { name: 'Snowflake',       slug: 'snowflake',                 stars: 4.6, reviews: 789,  g2_url: 'https://www.g2.com/products/snowflake/reviews' },
      { name: 'Saturn Cloud',    slug: 'saturn-cloud-saturn-cloud', stars: 4.8, reviews: 320,  g2_url: 'https://www.g2.com/products/saturn-cloud-saturn-cloud/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
  {
    name: 'AI Code Review',
    slug: 'ai-code-review',
    g2_url: 'https://www.g2.com/categories/ai-code-review',
    signal: 'emerging',
    signal_label: 'New Category',
    description: 'AI and LLM-powered tools that automatically review pull requests, post inline comments and suggested fixes, and enforce team coding standards — keeping quality in check as AI accelerates code output.',
    product_count_label: '5+ products',
    top_products: [
      { name: 'Cursor',     slug: 'cursor',     stars: 4.6, reviews: 334, g2_url: 'https://www.g2.com/products/cursor/reviews' },
      { name: 'CodeRabbit', slug: 'coderabbit', stars: 4.4, reviews: 227, g2_url: 'https://www.g2.com/products/coderabbit/reviews' },
      { name: 'Qodo',       slug: 'qodo',       stars: 4.5, reviews: 122, g2_url: 'https://www.g2.com/products/qodo/reviews' },
      { name: 'Codacy',     slug: 'codacy',     stars: 4.6, reviews: 31,  g2_url: 'https://www.g2.com/products/codacy/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
];

// ── What's Changed — diff vs previous refresh ─────────────────────
// Updated by g2-category-refresh scheduled task each cycle
const changelog = {
  refreshDate: '2026-12-01',
  previousRefreshDate: '2026-11-17',
  entries: [
    {
      category: 'AI Code Review',
      change: 'New category: AI Code Review',
      detail: 'G2 launched AI Code Review, led by Cursor (334 reviews, 4.6★) ahead of CodeRabbit (227) and Qodo (122) — PR-level AI review is now a distinct buying category for B2B engineering teams.',
      direction: 'new',
    },
    {
      category: 'Generative AI Infrastructure',
      change: 'Firecrawl adds 413 reviews, extending #1 lead',
      detail: 'Firecrawl rose from 1,460 to 1,873 reviews (+413) while Databricks (1,436) and Gemini platform (926) held #2 and #3 — web-data infrastructure for AI agents keeps pulling away as the most-validated layer of the GenAI stack.',
      direction: 'up',
    },
    {
      category: 'Generative AI',
      change: 'ChatGPT adds 633 reviews, closing gap on Notion',
      detail: 'ChatGPT grew from 5,158 to 5,791 reviews (+633) and holds #2 behind Notion (14,034), with Simplified (5,011) and Synthesia (2,869) at #3–4 — general-purpose assistants keep widening their lead over marketing-suite AI.',
      direction: 'up',
    },
    {
      category: 'Agentic AI',
      change: 'ClickUp adds 336 reviews to extend lead',
      detail: 'ClickUp reached 16,068 reviews (+336) versus Paylocity (6,398), HiBob (2,754) and Retell AI (2,656) — work-management platforms continue to dominate Agentic AI buyer validation.',
      direction: 'up',
    },
    {
      category: 'AI Writing Assistant',
      change: 'Grammarly adds 55 reviews, stays #1 over Notion',
      detail: 'Grammarly moved to 14,178 reviews (+55) against Notion (14,034, +47), keeping a narrow lead — the top two remain nearly tied while Simplified (5,011) and Writesonic (2,151) hold #3–4.',
      direction: 'up',
    },
    {
      category: 'AI Content Intelligence Platforms',
      change: 'Rotated out of featured slot',
      detail: 'AI Content Intelligence Platforms (Google Workspace 48,355; Dropbox 31,508; Box 5,382; Laserfiche 1,250) was replaced in the featured "New Category" slot by AI Code Review, with no material review movement this cycle.',
      direction: 'down',
    },
  ],
};

module.exports = { categories, changelog };
