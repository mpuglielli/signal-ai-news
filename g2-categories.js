// G2 AI Category Intelligence
// Auto-refreshed by scheduled task — every 2 weeks
// Last fetched: 2026-12-15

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
      { name: 'ClickUp', slug: 'clickup', stars: 4.6, reviews: 16358, g2_url: 'https://www.g2.com/products/clickup/reviews' },
      { name: 'Paylocity', slug: 'paylocity', stars: 4.4, reviews: 6431, g2_url: 'https://www.g2.com/products/paylocity/reviews' },
      { name: 'HiBob', slug: 'hibob-hris', stars: 4.5, reviews: 2758, g2_url: 'https://www.g2.com/products/hibob-hris/reviews' },
      { name: 'Retell AI', slug: 'retell-ai', stars: 4.8, reviews: 2663, g2_url: 'https://www.g2.com/products/retell-ai/reviews' },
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
      { name: 'Notion', slug: 'notion', stars: 4.6, reviews: 14047, g2_url: 'https://www.g2.com/products/notion/reviews' },
      { name: 'ChatGPT', slug: 'chatgpt', stars: 4.6, reviews: 6449, g2_url: 'https://www.g2.com/products/chatgpt/reviews' },
      { name: 'Simplified', slug: 'simplified', stars: 4.6, reviews: 5012, g2_url: 'https://www.g2.com/products/simplified/reviews' },
      { name: 'Gemini', slug: 'google-gemini', stars: 4.4, reviews: 3541, g2_url: 'https://www.g2.com/products/google-gemini/reviews' },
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
      { name: 'Firecrawl', slug: 'firecrawl', stars: 4.7, reviews: 2070, g2_url: 'https://www.g2.com/products/firecrawl/reviews' },
      { name: 'Databricks', slug: 'databricks', stars: 4.6, reviews: 1459, g2_url: 'https://www.g2.com/products/databricks/reviews' },
      { name: 'Gemini platform', slug: 'gemini-platform', stars: 4.3, reviews: 937, g2_url: 'https://www.g2.com/products/gemini-platform/reviews' },
      { name: 'LangChain', slug: 'langchain', stars: 4.5, reviews: 163, g2_url: 'https://www.g2.com/products/langchain/reviews' },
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
      { name: 'Grammarly', slug: 'grammarly', stars: 4.7, reviews: 14207, g2_url: 'https://www.g2.com/products/grammarly/reviews' },
      { name: 'Notion', slug: 'notion', stars: 4.6, reviews: 14047, g2_url: 'https://www.g2.com/products/notion/reviews' },
      { name: 'Simplified', slug: 'simplified', stars: 4.6, reviews: 5012, g2_url: 'https://www.g2.com/products/simplified/reviews' },
      { name: 'Writesonic', slug: 'writesonic', stars: 4.7, reviews: 2153, g2_url: 'https://www.g2.com/products/writesonic/reviews' },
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
      { name: 'JumpCloud', slug: 'jumpcloud', stars: 4.5, reviews: 4157, g2_url: 'https://www.g2.com/products/jumpcloud/reviews' },
      { name: 'Drata', slug: 'drata', stars: 4.7, reviews: 1402, g2_url: 'https://www.g2.com/products/drata/reviews' },
      { name: 'Willow AI Governance Control Plane', slug: 'willow-ai', stars: 4.9, reviews: 291, g2_url: 'https://www.g2.com/products/willow-ai/reviews' },
      { name: 'Coder', slug: 'coder', stars: 4.2, reviews: 238, g2_url: 'https://www.g2.com/products/coder/reviews' },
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
      { name: 'Databricks', slug: 'databricks', stars: 4.6, reviews: 1459, g2_url: 'https://www.g2.com/products/databricks/reviews' },
      { name: 'Gemini platform', slug: 'gemini-platform', stars: 4.3, reviews: 937, g2_url: 'https://www.g2.com/products/gemini-platform/reviews' },
      { name: 'Snowflake', slug: 'snowflake', stars: 4.6, reviews: 796, g2_url: 'https://www.g2.com/products/snowflake/reviews' },
      { name: 'Saturn Cloud', slug: 'saturn-cloud-saturn-cloud', stars: 4.8, reviews: 320, g2_url: 'https://www.g2.com/products/saturn-cloud-saturn-cloud/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
  {
    name: 'AI Data Engineering Agents',
    slug: 'ai-data-engineering-agents',
    g2_url: 'https://www.g2.com/categories/ai-data-engineering-agents',
    signal: 'emerging',
    signal_label: 'New Category',
    description: 'AI agents that build, test, and maintain data pipelines and transformations — bringing autonomous workflows to the data engineering stack behind B2B analytics and AI.',
    product_count_label: '5+ products',
    top_products: [
      { name: 'dbt', slug: 'dbt', stars: 4.7, reviews: 212, g2_url: 'https://www.g2.com/products/dbt/reviews' },
      { name: 'Astro by Astronomer', slug: 'astro-by-astronomer', stars: 4.5, reviews: 136, g2_url: 'https://www.g2.com/products/astro-by-astronomer/reviews' },
      { name: 'Coalesce', slug: 'coalesce-coalesce', stars: 4.7, reviews: 119, g2_url: 'https://www.g2.com/products/coalesce-coalesce/reviews' },
    ],
    updated_at: new Date().toISOString(),
  },
];

// ── What's Changed — diff vs previous refresh ─────────────────────
// Updated by g2-category-refresh scheduled task each cycle
const changelog = {
  refreshDate: '2026-12-15',
  previousRefreshDate: '2026-12-01',
  entries: [
    {
      category: 'AI Data Engineering Agents',
      change: 'New category: AI Data Engineering Agents',
      detail: 'G2 launched AI Data Engineering Agents under Agentic AI, led by dbt (212 reviews, 4.7★) ahead of Astro by Astronomer (136) and Coalesce (119) — agent-driven pipeline building is now a distinct buying category for B2B data teams.',
      direction: 'new',
    },
    {
      category: 'Generative AI',
      change: 'Gemini enters top 4',
      detail: 'Gemini (3,541 reviews, 4.4★) moved into the #4 slot, with Claude (2,973) just behind — frontier-model assistants are now crowding out marketing-suite AI in the category.',
      direction: 'up',
    },
    {
      category: 'Generative AI',
      change: 'ChatGPT adds 658 reviews, extends #2 lead',
      detail: 'ChatGPT grew from 5,791 to 6,449 reviews (+658) and holds #2 behind Notion (14,047), widening its gap over Simplified (5,012) — general-purpose assistants keep gaining buyer validation.',
      direction: 'up',
    },
    {
      category: 'Generative AI',
      change: 'Synthesia drops out of top 4',
      detail: 'Synthesia (2,877 reviews) fell out of the top 4 as Gemini (3,541) and Claude (2,973) passed it — AI video now trails general-purpose assistants in review volume.',
      direction: 'down',
    },
    {
      category: 'Agentic AI',
      change: 'ClickUp adds 290 reviews to extend lead',
      detail: 'ClickUp reached 16,358 reviews (+290) versus Paylocity (6,431), HiBob (2,758) and Retell AI (2,663) — work-management platforms still dominate Agentic AI buyer validation.',
      direction: 'up',
    },
    {
      category: 'Generative AI Infrastructure',
      change: 'Firecrawl adds 197 reviews, extending #1 lead',
      detail: 'Firecrawl rose from 1,873 to 2,070 reviews (+197) while Databricks (1,459) and Gemini platform (937) held #2 and #3 — web-data infrastructure for AI agents remains the most-validated layer of the GenAI stack.',
      direction: 'up',
    },
    {
      category: 'AI Code Review',
      change: 'Rotated out of featured slot',
      detail: 'AI Code Review (Grok Build formerly Cursor 340; CodeRabbit 224; Qodo 122) was replaced in the featured "New Category" slot by AI Data Engineering Agents, with only minor review movement this cycle.',
      direction: 'down',
    },
  ],
};

module.exports = { categories, changelog };
