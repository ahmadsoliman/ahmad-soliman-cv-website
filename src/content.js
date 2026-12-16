/**
 * ──────────────────────────────────────────────────────────────
 *  ALL RESUME CONTENT LIVES IN THIS FILE.
 *  Edit text here, save, and the page updates (npm run dev).
 *  Nothing else needs to change for normal content updates.
 *
 *  Tips
 *  - Bullets accept a little inline HTML: <strong>, <em>, <a>.
 *  - Remove an item by deleting its object. Order = display order.
 *  - `tags` on a job render as small chips (e.g. "via Toptal").
 * ──────────────────────────────────────────────────────────────
 */

export const site = {
  // Set this to your real domain once you have it (used for canonical URL,
  // Open Graph and sitemap). Example: 'https://ahmadsoliman.dev'
  url: 'https://ahmadsoliman.site',
  lang: 'en',
  title: 'Ahmad Soliman · Senior Full-Stack & AI Engineer',
  description:
    'Senior Full-Stack & AI Engineer in Cairo (remote, US/EU overlap). I build LLM products, RAG systems and workflow automation that real businesses run on.',
  // Files in /public. Replace them with your own (keep the same names).
  photo: '/photo.webp',
  cvPdf: '/Ahmad_Soliman_CV_2027.pdf',
};

export const person = {
  firstName: 'Ahmad',
  lastName: 'Soliman',
  initials: 'AS',
  role: 'Senior Full-Stack & AI Engineer',
  focus: 'LLM Applications · RAG · Workflow Automation',
  tagline:
    'I ship LLM products for real businesses, and prove they work. From the first stakeholder call to production support.',
  location: 'Cairo, Egypt',
  availability: 'Remote · US/EU time-zone overlap',
  email: 'ahmadadel92@gmail.com',
  stack: [
    'TypeScript',
    'React',
    'Next.js',
    'Python',
    'PostgreSQL',
    'RAG',
    'n8n',
  ],
  links: [
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/ahmad-adel-soliman',
      text: 'ahmad-adel-soliman',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/ahmadsoliman',
      text: 'ahmadsoliman',
    },
  ],
};

/** Big numbers in the "At a glance" grid. */
export const stats = [
  {
    value: '10+',
    label:
      'years shipping production React, Next.js, TypeScript, Python and PostgreSQL',
  },
  {
    value: '3h → 5m',
    label:
      'deal-to-lender matching time after the client portal I built for a $2B+ advisory firm',
  },
  {
    value: '5×',
    label:
      'faster AI chatbot responses (40s+ to under 8s) by reworking agents, prompts and caching',
  },
  {
    value: '95%+',
    label:
      'success rate held across 10+ business-critical n8n workflows with alerts and recovery',
  },
  {
    value: '10×',
    label:
      'faster client outreach drafting (20 min to 2) with data-grounded AI email drafts',
  },
  {
    value: '30 → 70%',
    label:
      'completed article interviews after I restructured the agent workflows',
  },
];

export const profile = [
  'Full-stack engineer who ships LLM products for real businesses and proves they work. As sole technical lead for a $2B+ capital advisory firm, I sat down with the founders to map how deals actually move, then built the client portal, a RAG chatbot and n8n automations that cut lender matching from hours to under 5 minutes.',
  'Four-plus years grading frontier coding agents’ output means I know where LLMs fail before users do, so evaluation and monitoring go in from day one. Behind that: ten-plus years of production React, Next.js, TypeScript, Python and PostgreSQL, and the habit of owning a problem from the first stakeholder call to production support without waiting for a spec.',
];

/** Work history, newest first. */
export const experience = [
  {
    role: 'Forward Deployed, Full-Stack & AI Automation Engineer',
    company: 'SaltAndWisdom',
    location: 'United States · Remote',
    period: 'Jun 2025 – Jan 2026',
    tags: ['via Toptal', 'Sole engineer', 'Project delivered'],
    note: 'Sole engineer for a $2B+ capital advisory firm.',
    bullets: [
      'Cut deal-to-lender matching from <strong>over 3 hours to under 5 minutes</strong>: mapped intake with the founders and advisors, then built the client portal (WeWeb, Storyblok, Supabase, n8n) with match scoring in PostgreSQL functions.',
      'Built a production <strong>RAG chatbot</strong> (agents with tools, vector search, structured financial data) so advisors can find and update client and deal data that used to live in manual sheets.',
      'Eliminated manual re-entry across Pipedrive, Supabase and spreadsheets with PostgreSQL sync triggers, GitHub Actions and n8n, holding <strong>10+ critical workflows at 95%+ success</strong>.',
      'Cut outreach drafting from <strong>20+ to 2 minutes</strong> per email with AI drafts grounded in client and deal data, saved to Gmail for review.',
      'Shipped passwordless login (Supabase Auth) and a Storyblok CMS website so the team publishes without developers.',
    ],
    stack: [
      'Supabase',
      'PostgreSQL',
      'n8n',
      'OpenAI',
      'WeWeb',
      'Storyblok',
      'Pipedrive',
    ],
  },
  {
    role: 'Senior Full-Stack Developer & Product Owner',
    company: 'Kdventures',
    location: 'United States · Remote',
    period: 'Feb 2025 – Jul 2025',
    tags: ['via Toptal', 'Early-stage startup'],
    bullets: [
      'Cut chatbot response time from <strong>40+ seconds to under 8</strong> (about 5×), lifting completed article interviews from 30% to 70%, by restructuring agent workflows and prompts and adding frontend and backend caching.',
      'Shipped an AI article co-writer in Next.js to <strong>50+ beta users</strong> and raised the FTC-compliance pass rate of generated articles from 50% to 80% with checklist testing and LLM review.',
      'Took an AI newsletter generator from concept to MVP in <strong>6 weeks</strong> as product owner; cut idea validation from 3 weeks to 3 days by prototyping in n8n and Airtable first.',
    ],
    stack: ['Next.js', 'TypeScript', 'LLM agents', 'n8n', 'Airtable', 'Make'],
  },
  {
    role: 'AI Coding Agent Evaluator',
    company: 'DataAnnotation',
    location: 'Remote',
    period: 'Mar 2022 – Present',
    tags: ['Part-time', 'Ongoing'],
    bullets: [
      'Graded hundreds of AI-generated solutions, up to full applications, on correctness, edge cases, efficiency, code quality and security; written rationales <strong>upheld in 95% of QA reviews</strong>.',
      'Built and verified <strong>10+ backend and full-stack apps</strong> (Next.js, Node.js, Python, Docker) as benchmarks for frontier coding agents.',
      'Traced recurring failures in agent planning, tool use and code quality across real-world runs, and fed findings back to improve model behavior.',
    ],
    stack: ['LLM evaluation', 'Next.js', 'Node.js', 'Python', 'Docker'],
  },
  {
    role: 'Senior Web Developer',
    company: 'Tinloof',
    location: 'Berlin, Germany · Remote',
    period: 'Jan 2024 – Jun 2024',
    tags: ['Contract'],
    bullets: [
      'Built <a href="https://www.rascalsbaby.com/en-us" rel="noopener">rascalsbaby.com</a> in Next.js, TypeScript and Sanity.io with server-side rendering, scoring <strong>92+ on Lighthouse</strong>.',
      'Turned designs into production UI with Tailwind CSS and maintained headless CMS workflows with designers and cross-functional teams.',
    ],
    stack: ['Next.js', 'TypeScript', 'Sanity.io', 'Tailwind CSS'],
  },
  {
    role: 'Frontend Architect',
    company: 'Cloud5 Technology',
    location: 'Sydney, Australia · Remote',
    period: 'Mar 2017 – Jun 2023',
    tags: ['6 years'],
    bullets: [
      'Led a team of 4 engineers across 5 B2B products, and built a shared Angular component library that cut new-project setup from <strong>2 weeks to 2 days</strong>.',
      'Shipped Zeemo Chat (React, Next.js, TypeScript) with expert booking, PayPal payments and Agora video consultations.',
    ],
    stack: ['Angular', 'NGXS', 'React', 'Next.js', '.NET Core', 'Jest'],
  },
  {
    role: 'Frontend Architect',
    company: 'TRIM',
    location: 'Florida, United States · Remote',
    period: 'Nov 2019 – Apr 2020',
    tags: ['via Toptal', 'Part-time'],
    bullets: [
      'Led 4 developers on Angular PWA portals for a nutritional database, with a Node.js GraphQL Yoga API.',
      'Deployed to Google Kubernetes Engine through GitLab CI/CD (Helm, Kubernetes); built fuzzy ingredient matching with Levenshtein distance.',
    ],
    stack: ['Angular', 'PWA', 'GraphQL', 'Kubernetes', 'GitLab CI'],
  },
  {
    role: 'Co-Founder & Full-Stack Engineer',
    company: 'Goyasites',
    location: 'Cairo, Egypt',
    period: 'Oct 2015 – Sep 2016',
    tags: ['Startup'],
    bullets: [
      'Built a multi-tenant e-commerce platform (Django, AngularJS) with a merchant admin portal and theme customization.',
    ],
    stack: ['Django', 'AngularJS', 'Sass'],
  },
  {
    role: 'IT / Web Developer Intern',
    company: 'Google',
    location: 'Munich, Germany',
    period: 'Jul 2014 – Oct 2014',
    tags: ['Internship'],
    bullets: [
      'Built an internal Python web app aggregating data from multiple databases to list every Google TechStop worldwide.',
    ],
    stack: ['Python'],
  },
];

export const skills = [
  {
    group: 'AI & LLM',
    items: [
      'OpenAI',
      'Anthropic Claude',
      'Gemini',
      'Perplexity',
      'RAG',
      'Embeddings',
      'Vector search',
      'AI agents',
      'PydanticAI',
      'Prompt engineering',
      'LLM evaluation & monitoring',
    ],
  },
  {
    group: 'Full-stack',
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'SQL',
      'React',
      'Next.js',
      'Node.js',
      'FastAPI',
      'Flask',
      'REST',
      'GraphQL',
    ],
  },
  {
    group: 'Data & cloud',
    items: [
      'PostgreSQL',
      'Supabase',
      'MongoDB',
      'Redis',
      'AWS',
      'GCP',
      'Azure',
      'Docker',
      'Kubernetes',
      'CI/CD',
    ],
  },
  {
    group: 'Automation',
    items: [
      'n8n',
      'Make',
      'Zapier',
      'Airtable',
      'Pipedrive',
      'Gmail API',
      'Slack API',
    ],
  },
  {
    group: 'Also',
    items: [
      'Angular',
      '.NET Core',
      'React Native',
      'Tailwind CSS',
      'Sanity.io',
      'Storyblok',
      'Jest',
      'Cypress',
      'Pytest',
    ],
  },
  {
    group: 'Ways of working',
    items: [
      'Stakeholder discovery',
      'Requirements gathering',
      'Rapid prototyping',
      'Product ownership',
      'Production support',
    ],
  },
];

export const projects = [
  {
    name: 'PlayChessBooks',
    period: '2026',
    context: 'Personal project · Open source',
    href: 'https://playchessbooks.site/',
    description:
      'Web app that turns a photo of a chess book page into an interactive lesson. It reads the board and the author’s moves, lays the variations out as a move tree with the author’s notes, and lets you guess the moves or play the position against Stockfish in the browser.',
    stack: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'Stockfish'],
  },
  {
    name: 'Ludian Advisors Client Portal & Website',
    period: '2025 – 2026',
    context: 'SaltAndWisdom',
    href: 'https://www.ludianadvisors.com/',
    description:
      'Client-facing SaaS portal that ranks lender programs for real estate deals, plus the public marketing site, for a capital advisory firm with $2B+ in closed transactions. Magic-link auth, AI email drafts and n8n lead capture into Supabase and Pipedrive.',
    stack: ['WeWeb', 'Supabase', 'n8n', 'OpenAI', 'Storyblok'],
  },
  {
    name: 'IslamQA AI',
    period: '2025',
    context: 'Personal project · Android',
    href: 'https://play.google.com/store/apps/details?id=com.anonymous.IslamQA',
    description:
      'Full-stack RAG app shipped to Google Play in about 3 months. Answers questions with a 100% grounded-answer rate using embedding-based vector search, with PydanticAI for agent tools and output validation.',
    stack: ['React Native', 'Flask', 'PydanticAI', 'OpenAI', 'Vector search'],
  },
  {
    name: 'Rascals Baby',
    period: '2024',
    context: 'Tinloof',
    href: 'https://www.rascalsbaby.com/en-us',
    description:
      'Server-rendered e-commerce content site built from design concepts, scoring 92+ on Lighthouse.',
    stack: ['Next.js', 'Sanity.io', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'Zeemo Chat',
    period: '2021 – 2022',
    context: 'Cloud5 Technology',
    description:
      'Expert consultancy platform with availability-based booking, PayPal payments and real-time video calls with chat, file and screen sharing.',
    stack: ['React', 'Next.js', 'Agora SDK', 'PayPal'],
  },
  {
    name: 'Goyasites',
    period: '2015 – 2016',
    context: 'Co-founded',
    href: 'https://goyasites.com/',
    description:
      'Multi-tenant e-commerce platform where merchants register, configure stores, manage products and pick themes.',
    stack: ['Django', 'AngularJS'],
  },
];

export const education = [
  {
    degree: 'B.Sc. Computer Science & Engineering',
    school: 'The German University in Cairo',
    period: '2010 – 2015',
    details: [
      'Grade 1.05 on the German scale (1.0 is the highest).',
      'Junior Teaching Assistant for 4 years in algorithms and data structures; tutored the ACM algorithms camp.',
    ],
  },
  {
    degree: 'IGCSE & A-Levels',
    school: 'Saint Fatima International School',
    period: '2010',
    details: ['A* in 9 subjects; ranked top in Egypt in A-Level Mathematics.'],
  },
];

export const certifications = [
  // { name: 'Frontend Developer (React)', issuer: 'HackerRank', year: '2023' },
];

export const languages = [
  { name: 'English', level: 'Full professional' },
  { name: 'Arabic', level: 'Native' },
  { name: 'Spanish', level: 'Limited working' },
  { name: 'German', level: 'Elementary' },
];

export const contact = {
  heading: 'Let’s build something that works.',
  text: 'Open to senior full-stack and AI engineering roles, remote with US/EU overlap. The fastest way to reach me is email.',
};
