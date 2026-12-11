/**
 * Projects Configuration
 * Central configuration for all project data displayed on the site
 */

export interface Project {
  /** Unique key used for i18n translation lookups */
  key: string;
  /** Display title of the project */
  title: string;
  /** Whether this is a featured/highlighted project */
  featured: boolean;
  /** Whether to show on homepage (defaults to true for backward compatibility) */
  showOnHomepage?: boolean;
  /** Technology tags to display */
  techTags: string[];
  /** GitHub repository URL (optional) */
  githubUrl?: string;
  /** Live demo URL (optional) */
  demoUrl?: string;
  /** Image path in src/assets/img/projects/ or public URL (optional) */
  image?: string;
  /** Alt text for the image */
  imageAlt?: string;
}

/**
 * All projects data
 * Order determines display order on both homepage section and projects page
 */
export const projects: Project[] = [
  {
    key: 'portfolio',
    title: 'Personal Portfolio',
    featured: true,
    techTags: ['Astro', 'TypeScript', 'i18n', 'Netlify'],
    githubUrl: 'https://github.com/jjuanrivvera/website',
    demoUrl: 'https://jjuanrivvera.com',
  },
  {
    key: 'nsseWizard',
    title: 'Student Voice Navigator',
    featured: true,
    techTags: ['Django', 'Python', 'MySQL', 'GCP', 'SendGrid'],
  },
  {
    key: 'canvasKit',
    title: 'Canvas LMS PHP SDK',
    featured: true,
    techTags: ['PHP', 'PHPUnit', 'Open Source', 'Packagist'],
    githubUrl: 'https://github.com/jjuanrivvera/canvas-lms-kit',
  },
  {
    key: 'cliwright',
    title: 'cliwright — CLI Factory',
    featured: true,
    techTags: ['Go', 'Cobra', 'AI Agents', 'Code Generation', 'GoReleaser'],
    githubUrl: 'https://github.com/jjuanrivvera/cliwright',
  },
  {
    key: 'edc',
    title: 'event-driven-claude',
    featured: true,
    techTags: ['Go', 'MCP', 'Claude Code', 'Event-Driven', 'Agents'],
    githubUrl: 'https://github.com/jjuanrivvera/event-driven-claude',
  },
  {
    key: 'canvasCli',
    title: 'Canvas CLI',
    featured: true,
    techTags: ['Go', 'Cobra', 'OAuth 2.0', 'Homebrew'],
    githubUrl: 'https://github.com/jjuanrivvera/canvas-cli',
    demoUrl: 'https://jjuanrivvera.github.io/canvas-cli/',
  },
  {
    key: 'alegraCli',
    title: 'Alegra CLI',
    featured: true,
    showOnHomepage: false,
    techTags: ['Go', 'Cobra', 'Keyring', 'Homebrew'],
    githubUrl: 'https://github.com/jjuanrivvera/alegra-cli',
    demoUrl: 'https://jjuanrivvera.github.io/alegra-cli/',
  },
  {
    key: 'n8nctl',
    title: 'n8nctl',
    featured: true,
    showOnHomepage: true,
    techTags: ['Go', 'Cobra', 'MCP', 'GitOps', 'Homebrew'],
    githubUrl: 'https://github.com/jjuanrivvera/n8n-cli',
    demoUrl: 'https://jjuanrivvera.github.io/n8n-cli/',
  },
  {
    key: 'tgctl',
    title: 'tgctl',
    featured: true,
    showOnHomepage: false,
    techTags: ['Go', 'Cobra', 'Telegram', 'MCP', 'Homebrew'],
    githubUrl: 'https://github.com/jjuanrivvera/tgctl',
    demoUrl: 'https://jjuanrivvera.github.io/tgctl/',
  },
  {
    key: 'slackctl',
    title: 'slackctl',
    featured: true,
    showOnHomepage: false,
    techTags: ['Go', 'Cobra', 'Slack', 'MCP', 'Homebrew'],
    githubUrl: 'https://github.com/jjuanrivvera/slackctl',
    demoUrl: 'https://jjuanrivvera.github.io/slackctl/',
  },
  {
    key: 'wootctl',
    title: 'wootctl — Chatwoot CLI',
    featured: true,
    showOnHomepage: false,
    techTags: ['Go', 'Cobra', 'Chatwoot', 'MCP', 'Homebrew'],
    githubUrl: 'https://github.com/jjuanrivvera/wootctl',
    demoUrl: 'https://jjuanrivvera.github.io/wootctl/',
  },
  {
    key: 'tgctlClaudeChannel',
    title: 'tgctl-claude-channel',
    featured: true,
    showOnHomepage: false,
    techTags: ['Go', 'MCP', 'Telegram', 'Claude Code'],
    githubUrl: 'https://github.com/jjuanrivvera/tgctl-claude-channel',
  },
  {
    key: 'lsqueezy',
    title: 'lsqueezy — Lemon Squeezy CLI',
    featured: false,
    showOnHomepage: false,
    techTags: ['Go', 'Cobra', 'JSON:API', 'MCP', 'Homebrew'],
    githubUrl: 'https://github.com/jjuanrivvera/lemon-squeezy-cli',
    demoUrl: 'https://jjuanrivvera.github.io/lemon-squeezy-cli/',
  },
  {
    key: 'adguardCli',
    title: 'AdGuard Home CLI',
    featured: false,
    showOnHomepage: false,
    techTags: ['Go', 'Cobra', 'DNS', 'Homelab'],
    githubUrl: 'https://github.com/jjuanrivvera/adguard-cli',
    demoUrl: 'https://jjuanrivvera.github.io/adguard-cli/',
  },
  {
    key: 'garminctl',
    title: 'garminctl — Garmin Connect CLI',
    featured: false,
    showOnHomepage: false,
    techTags: ['Go', 'Cobra', 'OAuth', 'MCP', 'Homebrew'],
    githubUrl: 'https://github.com/jjuanrivvera/garminctl',
    demoUrl: 'https://jjuanrivvera.github.io/garminctl/',
  },
  {
    key: 'canvasKitLaravel',
    title: 'Canvas LMS Kit for Laravel',
    featured: false,
    showOnHomepage: false,
    techTags: ['Laravel', 'PHP', 'Packagist'],
    githubUrl: 'https://github.com/jjuanrivvera/canvas-lms-kit-laravel',
  },
  {
    key: 'financeFlow',
    title: 'FinanceFlow',
    featured: true,
    showOnHomepage: false,
    techTags: ['React', 'FastAPI', 'PostgreSQL', 'TypeScript'],
    githubUrl: 'https://github.com/jjuanrivvera/finance-flow',
  },
  {
    key: 'cvOptimizer',
    title: 'CV Optimizer',
    featured: false,
    showOnHomepage: false,
    techTags: ['Node.js', 'Claude Code', 'AI', 'CLI'],
    githubUrl: 'https://github.com/jjuanrivvera/cv-optimizer',
  },
  {
    key: 'todoWizard',
    title: 'Todo Wizard',
    featured: false,
    showOnHomepage: false,
    techTags: ['React 18', 'FastAPI', 'PostgreSQL', 'TailwindCSS'],
    githubUrl: 'https://github.com/jjuanrivvera/todo-wizard',
  },
  {
    key: 'jwDiscordBot',
    title: 'JW Discord Bot',
    featured: false,
    showOnHomepage: false,
    techTags: ['Node.js', 'Discord.js', 'MongoDB', 'Multi-language'],
    githubUrl: 'https://github.com/jjuanrivvera/jw-discord-bot',
  },
  {
    key: 'dailyTextConverter',
    title: 'Daily Text EPUB to JSON',
    featured: false,
    showOnHomepage: false,
    techTags: ['Node.js', 'React', 'Express', 'CLI'],
    githubUrl: 'https://github.com/jjuanrivvera/daily-text-epub-to-json',
  },
  {
    key: 'paymentGateway',
    title: 'Payment Gateway',
    featured: false,
    showOnHomepage: false,
    techTags: ['Laravel', 'PHP', '8+ Providers'],
  },
  {
    key: 'ecommerceGateway',
    title: 'E-commerce Gateway',
    featured: false,
    showOnHomepage: false,
    techTags: ['Laravel', 'Vue.js', 'Shopify'],
  },
  {
    key: 'courseBuilder',
    title: 'Course Builder 2.0',
    featured: false,
    showOnHomepage: false,
    techTags: ['Canvas LMS', 'PHP', 'Automation'],
  },
  {
    key: 'acueChatbots',
    title: 'ACUE Chatbots & Integrations',
    featured: true,
    techTags: ['Python', 'FastAPI', 'n8n', 'GCP', 'Vertex AI'],
  },
  {
    key: 'acueCli',
    title: 'ACUE CLI',
    featured: false,
    showOnHomepage: false,
    techTags: ['Go', 'GCP', 'Cloud Run', 'CLI'],
  },
  {
    key: 'serverlessEvents',
    title: 'Serverless Event Management',
    featured: false,
    showOnHomepage: false,
    techTags: ['GCP Functions', 'Pub/Sub', 'Serverless'],
  },
  {
    key: 'infraLab',
    title: 'Multi-Environment Infrastructure Lab',
    featured: false,
    techTags: ['Docker', 'Homelab', 'Nginx', 'Tailscale'],
  },
  {
    key: 'riveraRefrigeracion',
    title: 'Rivera Refrigeración',
    featured: false,
    showOnHomepage: false,
    techTags: ['Astro', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    demoUrl: 'https://rivera-refrigeracion.com',
  },
  {
    key: 'roperoDeSuenos',
    title: 'Ropero de Sueños',
    featured: false,
    showOnHomepage: false,
    techTags: ['Astro', 'Tailwind CSS', 'Alpine.js', 'TypeScript'],
    demoUrl: 'https://roperodesuenos.com',
  },
  {
    // Self-serve invitation SaaS for the LATAM market. Built solo
    // through the AI dev workflow Juan documents in his blog series
    // — every PR shipped via Claude Code with full test coverage,
    // CodeRabbit review, and a rolling decisions log. Featured on
    // the portfolio because it's the highest-leverage demo of the
    // documented approach: a real product with paying users (post-
    // launch) built end-to-end in this style.
    key: 'invitas',
    title: 'invitas.co — Global Digital Invitation Platform',
    featured: true,
    techTags: [
      'Go',
      'Laravel Go',
      'Astro',
      'React 19',
      'TypeScript',
      'PostgreSQL 17',
      'Claude Opus',
      'MCP',
      'WhatsApp API',
      'Better-Auth',
      'Wompi',
      'Lemon Squeezy',
      'Cloudflare R2',
      'Vitest',
      'Playwright',
    ],
    demoUrl: 'https://invitas.co',
  },
];

/**
 * Get featured projects only
 */
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

/**
 * Get projects for homepage (excludes projects with showOnHomepage: false)
 */
export function getHomepageProjects(): Project[] {
  return projects.filter((p) => p.showOnHomepage !== false);
}

/**
 * Get all projects
 */
export function getAllProjects(): Project[] {
  return projects;
}
