/**
 * English copy. This file defines the shape (`Dictionary`) that es.ts must match.
 * Placeholders such as [X%] are intentional until real figures are available.
 */
export const en = {
  meta: {
    siteName: 'EGM Solutions',
    description:
      'Two decades turning complexity into systems that work. Software engineering, business analytics and AI workflow design by Eduardo Gomez, founder of EGM Solutions.',
  },
  common: {
    skip: 'Skip to main content',
    menu: 'Menu',
    closeMenu: 'Close menu',
    primaryNav: 'Primary navigation',
    readMore: 'Read case study',
    close: 'Collapse',
    expand: 'Expand details',
    openPage: 'Open full page',
    back: 'Back to portfolio',
    bookCall: 'Book a 15-minute intro call',
    startConversation: 'Start a conversation',
    version: 'Version',
    notFoundTitle: 'Signal lost',
    notFoundBody: 'That page does not exist.',
    goHome: 'Return home',
  },
  nav: {
    home: 'Home',
    services: 'Services',
    portfolio: 'Portfolio',
    credentials: 'Credentials & Skills',
    about: 'About',
    contact: 'Contact',
  },
  toggles: {
    theme: 'Color theme',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    language: 'Language',
    switchTo: 'Switch language to Español',
  },
  availability: {
    open: 'Available for new projects from {month}',
    limited: 'Limited availability from {month}',
    closed: 'Fully booked — waitlist open',
    label: 'Availability',
  },
  hero: {
    eyebrow: 'EGM Solutions · Software engineering & business analytics',
    title: 'Two decades turning complexity into systems that work.',
    tagline: 'Executive vision, engineered.',
    lead: 'I am Eduardo Gomez — a software engineer and business analytics leader who connects executive intent with the teams and systems that deliver it.',
    ctaPrimary: 'Book a 15-minute intro call',
    ctaSecondary: 'See selected work',
    canvasLabel:
      'Decorative interactive network of connected nodes. Move the cursor over it to influence the nodes.',
    hudTitle: 'SYS.STATUS',
    hudOnline: 'ONLINE',
    hudCaption: 'Operating profile',
  },
  stats: {
    years: 'Years in software engineering',
    enterprise: 'Years building enterprise software',
    founder: 'Years leading EGM Solutions',
    apps: 'Custom internal apps delivered',
    trendLabel: 'Illustrative trend',
  },
  sections: {
    servicesEyebrow: '01 / Capabilities',
    servicesTitle: 'What I build for you',
    servicesLead:
      'Focused engagements that remove friction, surface the numbers that matter, and leave you with systems your team can run.',
    workEyebrow: '02 / Selected work',
    workTitle: 'Outcomes, not just deliverables',
    workLead:
      'Anonymized case studies. Figures are shown as placeholders until they are cleared for publication.',
    fitEyebrow: '03 / Fit',
    fitTitle: 'Best fit — and not a fit',
    fitLead: 'A quick filter so we both spend our time well.',
    bookEyebrow: '04 / Next step',
    testimonialsEyebrow: 'Signal from clients',
    testimonialsTitle: 'What working together feels like',
  },
  services: {
    pageTitle: 'Services',
    pageLead:
      'Five practice areas, one thread: complex problems turned into simple, maintainable systems.',
    items: [
      {
        id: 'analytics',
        title: 'Business Analytics & Custom Dashboards',
        desc: 'Turn scattered data into decisions: SQL, reporting and dashboards designed around the questions leadership actually asks.',
        points: [
          'KPI definition and metric design',
          'SQL data modelling and reporting',
          'Executive dashboards',
        ],
      },
      {
        id: 'apps',
        title: 'Custom Internal Apps & Workflow Automation',
        desc: 'Purpose-built tools that replace spreadsheets and manual hand-offs, so teams spend time on work that matters.',
        points: [
          'Process mapping and simplification',
          'Tracking and approval workflows',
          'Integration with existing systems',
        ],
      },
      {
        id: 'architecture',
        title: 'Systems Architecture & Troubleshooting',
        desc: 'Clear architecture for new builds and calm, methodical diagnosis for systems that misbehave.',
        points: ['Architecture reviews', 'Root-cause analysis', 'Simplification roadmaps'],
      },
      {
        id: 'web',
        title: 'Web / UI Development',
        desc: 'Fast, accessible, maintainable front-ends in JavaScript, HTML and CSS — built for real users, not templates.',
        points: [
          'Accessible, responsive UI',
          'Design-system thinking',
          'Performance-minded builds',
        ],
      },
      {
        id: 'ai',
        title: 'AI Workflow & Prompt Design',
        desc: 'Master-prompt and workflow design that makes AI tools dependable inside your actual business processes.',
        points: [
          'Master-prompt design',
          'Human-in-the-loop workflows',
          'Evaluation and guardrails',
        ],
      },
    ],
  },
  engagement: {
    title: 'Engagement models',
    lead: 'Choose the shape that fits your situation. Pricing is confirmed after a short conversation.',
    caption: 'Engagement models compared',
    columns: {
      model: 'Model',
      bestFor: 'Best for',
      deliverables: 'Deliverables',
      timeline: 'Timeline',
      startingAt: 'Starting at',
    },
    rows: [
      {
        id: 'project',
        name: 'Project',
        bestFor: 'A defined problem with a clear outcome',
        deliverables: 'Scoped build, documentation, handover',
        timeline: '[N weeks]',
        from: '[$ starting at]',
      },
      {
        id: 'retainer',
        name: 'Retainer',
        bestFor: 'Ongoing improvement and on-call engineering',
        deliverables: 'Reserved monthly capacity, prioritized backlog',
        timeline: 'Monthly, [N-month minimum]',
        from: '[$ / month]',
      },
      {
        id: 'advisory',
        name: 'Advisory',
        bestFor: 'Leaders who need a senior technical sounding board',
        deliverables: 'Strategy sessions, architecture and vendor reviews',
        timeline: 'Recurring sessions',
        from: '[$ / session]',
      },
      {
        id: 'discovery',
        name: 'Discovery Sprint',
        bestFor: 'Unclear scope that needs a plan before budget is committed',
        deliverables: 'Findings, roadmap, estimate, prototype',
        timeline: '[N weeks]',
        from: '[$ starting at]',
      },
    ],
  },
  fit: {
    bestTitle: 'Best fit',
    bestStatus: 'MATCH',
    best: [
      'A defined business pain you want solved',
      'Committed budget',
      'Decision-making authority in the conversation',
      'Interest in a long-term partnership',
    ],
    notTitle: 'Not a fit',
    notStatus: 'NO MATCH',
    not: ['Lowest-bid shopping', 'Undefined scope with no budget', 'Template-only websites'],
  },
  booking: {
    title: 'Book a 15-minute intro call',
    body: 'A short, no-pressure conversation to understand your goal and decide whether we are a fit.',
    cta: 'Pick a time',
    note: 'Opens the scheduling page in a new tab.',
  },
  testimonials: {
    items: [
      {
        quote: '[Client testimonial about outcomes delivered.]',
        name: '[Client name]',
        role: '[Role, Company]',
      },
      {
        quote: '[Client testimonial about communication and trust.]',
        name: '[Client name]',
        role: '[Role, Company]',
      },
    ],
  },
  portfolio: {
    pageTitle: 'Portfolio',
    pageLead:
      'Selected engagements, described by outcome. Client and employer names are withheld except where public.',
    sections: {
      challenge: 'Challenge',
      approach: 'Approach',
      solution: 'Solution',
      result: 'Result',
    },
    metricsLabel: 'Key metrics',
    notFound: 'Case study not found.',
    items: [
      {
        id: 'internal-apps',
        tag: 'Enterprise · Internal apps',
        title: 'Enterprise internal-app portfolio',
        summary:
          '20+ custom apps covering quality, efficiency, delivery, tracking, logistics, outlet and recognition tools.',
        challenge:
          'Teams across a global organization relied on manual processes and disconnected tools, which drove rework, delays and rising operating cost.',
        approach:
          'Mapped each workflow end to end, prioritized by workload and cost, and built small, composable apps that shared patterns and data.',
        solution:
          'More than 20 custom applications: quality, efficiency and delivery metrics, trends analytics, tracking, logistics, outlet and recognition tools.',
        result:
          'Continuously reduced team workload and operating cost while improving consistency and visibility.',
        metrics: [
          { label: 'Workload reduced', value: '[X%]' },
          { label: 'Cost saved', value: '[$ saved]' },
          { label: 'Active users', value: '[N users]' },
        ],
      },
      {
        id: 'exec-metrics',
        tag: 'Executive · Analytics',
        title: 'Executive quality, efficiency & delivery metrics platform',
        summary: 'One trusted view of quality, efficiency and delivery for senior leadership.',
        challenge:
          'Leaders were reviewing conflicting numbers from different sources, which slowed decisions and hid emerging problems.',
        approach:
          'Agreed a small set of definitions with executives, then automated data collection and reporting end to end.',
        solution:
          'A metrics platform with trend views, drill-downs and consistent definitions, designed for fast executive review.',
        result:
          'Faster, evidence-based decisions and earlier detection of quality and delivery issues.',
        metrics: [
          { label: 'Reporting time saved', value: '[X%]' },
          { label: 'Metrics unified', value: '[N metrics]' },
          { label: 'Decision cycle', value: '[X days faster]' },
        ],
      },
      {
        id: 'logistics',
        tag: 'Operations · Logistics',
        title: 'Logistics & tracking suite',
        summary: 'Shipment and order tracking that gives operations real-time clarity.',
        challenge:
          'Operations lacked a single view of orders and shipments, so exceptions were found late and handled by hand.',
        approach:
          'Modelled the order lifecycle, identified the exception points, and automated detection and hand-offs.',
        solution:
          'A tracking suite with status visibility, alerts and reporting integrated with existing systems.',
        result: 'Fewer late surprises and less manual follow-up for operations teams.',
        metrics: [
          { label: 'Exceptions caught earlier', value: '[X%]' },
          { label: 'Manual follow-ups removed', value: '[N / week]' },
          { label: 'On-time delivery', value: '[X pts]' },
        ],
      },
      {
        id: 'consumer-brand',
        tag: 'Web · National brand',
        title: 'Webmaster for a national consumer brand',
        summary: 'Long-running ownership of Blendtec.com: content, performance and reliability.',
        challenge:
          'A high-traffic consumer site needed dependable day-to-day stewardship and steady improvement.',
        approach:
          'Treated the site as a product: monitored, prioritized and shipped small improvements continuously.',
        solution:
          'Ongoing webmaster services for Blendtec.com covering updates, troubleshooting and front-end work.',
        result: 'A stable, current site that supports marketing and sales without drama.',
        metrics: [
          { label: 'Uptime', value: '[X%]' },
          { label: 'Page speed gain', value: '[X%]' },
          { label: 'Years supported', value: '[N years]' },
        ],
      },
      {
        id: 'small-business',
        tag: 'Web · Small business',
        title: 'Small-business websites',
        summary:
          'Custom, fast websites that explain what a small business does and make it easy to get in touch.',
        challenge:
          'Small businesses needed a credible web presence without template look-alikes or bloated platforms.',
        approach:
          'Started from the owner’s goals and customers, then designed only what was needed.',
        solution:
          'Hand-built, responsive, accessible sites with clear calls to action and simple maintenance.',
        result: 'Professional presence that generates inquiries and is easy to keep current.',
        metrics: [
          { label: 'Inquiries', value: '[X% increase]' },
          { label: 'Sites launched', value: '[N sites]' },
          { label: 'Load time', value: '[X s]' },
        ],
      },
    ],
  },
  credentials: {
    pageTitle: 'Credentials & Skills',
    pageLead: 'Formal education, languages, and an honest view of where my skills sit.',
    experienceTitle: 'Experience',
    timeline: [
      {
        label: 'Software engineering',
        meta: '20 years',
        body: 'Two decades across architecture, development, analytics and troubleshooting.',
      },
      {
        label: 'Global enterprise',
        meta: '15 years',
        body: 'Building enterprise software for a global company, in service of executives and teams.',
      },
      {
        label: 'Founder & President, EGM Solutions',
        meta: '18 years',
        body: 'Contract work and services for businesses of every size, in parallel with enterprise roles.',
      },
    ],
    educationTitle: 'Education',
    education: [
      { degree: 'M.S. Business Analytics', school: 'University of Utah' },
      { degree: 'M.S. Information Systems', school: 'University of Utah' },
      { degree: 'B.S. Technology Education', school: 'Brigham Young University' },
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Fluent' },
      { name: 'Portuguese', level: 'Conversational' },
      { name: 'Japanese', level: 'Learning' },
    ],
    skillsTitle: 'Skills by capability',
    skillsLead: 'Rated on a five-step scale. I would rather be accurate than impressive.',
    scale: 'out of 5',
    levels: ['Learning', 'Working', 'Proficient', 'Advanced', 'Expert'],
    groups: {
      strategy: 'Strategy & Architecture',
      troubleshooting: 'Troubleshooting & Simplification',
      analytics: 'Business Analytics',
      engineering: 'Engineering',
      ai: 'AI Workflow & Master-Prompt Design',
      leadership: 'Leadership',
    },
    skills: {
      'systems-architecture': 'Systems architecture',
      'solution-strategy': 'Solution strategy',
      'root-cause': 'Root-cause analysis',
      simplification: 'Process simplification',
      sql: 'SQL',
      reporting: 'Reporting',
      dashboards: 'Dashboards',
      javascript: 'JavaScript',
      html: 'HTML',
      css: 'CSS',
      java: 'Java',
      csharp: 'C#',
      python: 'Python',
      'master-prompts': 'Master-prompt design',
      'ai-workflows': 'AI workflow design',
      'exec-alignment': 'Connecting executives with missions',
      'team-leadership': 'Leading and enabling teams',
    },
  },
  about: {
    pageTitle: 'About',
    pageLead: 'Software engineer, business analytics leader, founder.',
    headshot: 'Eduardo Gomez',
    headshotAlt: 'Portrait of Eduardo Gomez seated by a window overlooking the city at dusk',
    paragraphs: [
      'I have spent twenty years turning complicated problems into systems people can actually use. For fifteen of those years I built enterprise software at a global company; for eighteen I have also run EGM Solutions, taking on contract work and services.',
      'My strength is the bridge: translating executive intent into clear requirements, and engineering reality back into decisions leaders can act on.',
      'I hold a B.S. in Technology Education from Brigham Young University and two master’s degrees from the University of Utah, in Information Systems and Business Analytics. I speak Spanish natively, English, conversational Portuguese, and I am learning Japanese.',
    ],
    principlesTitle: 'How I work',
    principles: [
      {
        title: 'Simplify first',
        body: 'The best system is the one with the fewest moving parts that still does the job.',
      },
      {
        title: 'Measure what matters',
        body: 'Every build ties back to a metric leadership cares about.',
      },
      {
        title: 'Leave it maintainable',
        body: 'Documentation and handover are part of the deliverable.',
      },
    ],
  },
  contact: {
    pageTitle: 'Contact',
    pageLead: 'Tell me about the goal. I will reply with next steps.',
    form: {
      title: 'Project inquiry',
      name: 'Name',
      email: 'Email',
      company: 'Company',
      goal: 'What are you trying to achieve?',
      budget: 'Budget range',
      timeline: 'Timeline',
      choose: 'Select…',
      required: 'Required',
      invalidEmail: 'Enter a valid email address',
      submit: 'Send inquiry',
      sending: 'Sending…',
      successTitle: 'Message sent',
      successBody: 'Thank you. I will reply within [N business days].',
      errorTitle: 'Could not send',
      errorBody: 'Something went wrong. Please try again in a moment.',
      noEndpoint: 'The contact form is not connected yet. Please use the intro-call link instead.',
      budgets: ['Under [$X]', '[$X] – [$Y]', '[$Y] – [$Z]', 'Over [$Z]', 'Not sure yet'],
      timelines: ['As soon as possible', 'Within 1–3 months', '3–6 months', 'Just exploring'],
    },
  },
  footer: {
    tagline: 'Executive vision, engineered.',
    rights: '© {year} EGM Solutions. All rights reserved.',
    built: 'Built with care, in plain HTML, CSS and TypeScript.',
  },
};

export type Dictionary = typeof en;
