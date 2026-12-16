import type { CvData } from '@/types/CvData';
import { emptyCv } from './schema';

/**
 * Role catalog.
 *
 * A "category" is the broad field (Developer, Designer, ...). A "specialization"
 * is the concrete role inside it (Frontend, Backend, UI/UX, ...). Picking one
 * seeds the editor with realistic starter content, a skills vocabulary and
 * achievement ideas so nobody starts from a blank page.
 *
 * All starter text is placeholder content and is clearly marked as such: the
 * name is "Your Name", the company "Company Name", etc. The ATS checker warns
 * while placeholders are still present.
 */

export interface RolePreset {
  id: string;
  label: string;
  jobTitle: string;
  summary: string;
  /** Skills pre-selected on the CV. */
  skills: string[];
  /** Extra one-tap skill chips offered in the Skills step. */
  suggestedSkills: string[];
  /** Starter project ideas (optional). */
  projects: Array<{ title: string; description: string; technologies: string[] }>;
  /** Starter bullets for the first experience entry. */
  bullets: string[];
  /** Extra bullet ideas offered while editing experience. */
  bulletIdeas: string[];
}

export interface RoleCategory {
  id: string;
  label: string;
  blurb: string;
  /** Lucide icon name; resolved in the UI layer. */
  icon: string;
  softSkills: string[];
  /** Template ids, best match first. */
  templates: number[];
  specializations: RolePreset[];
}

export const PLACEHOLDER_NAME = { first: 'Your', last: 'Name' } as const;

const SOFT_TECH = ['Code review', 'Mentoring', 'Cross-team collaboration', 'Technical writing', 'Problem solving'];
const SOFT_DESIGN = ['Design critique', 'Stakeholder workshops', 'Storytelling', 'Collaboration with engineers', 'User empathy'];
const SOFT_BIZ = ['Stakeholder management', 'Prioritisation', 'Clear communication', 'Negotiation', 'Leadership'];

export const ROLE_CATEGORIES: RoleCategory[] = [
  {
    id: 'developer',
    label: 'Developer',
    blurb: 'Frontend, backend, mobile, cloud, data and AI engineering.',
    icon: 'Code2',
    softSkills: SOFT_TECH,
    templates: [6, 1, 3, 2],
    specializations: [
      {
        id: 'frontend',
        label: 'Frontend Developer',
        jobTitle: 'Frontend Developer',
        summary:
          'Frontend developer who ships fast, accessible interfaces in React and TypeScript. Comfortable owning a feature from design handoff to production, with a focus on performance budgets, component quality and clean state management.',
        skills: ['TypeScript', 'React', 'Next.js', 'HTML & CSS', 'Tailwind CSS', 'Accessibility (WCAG)', 'Testing Library', 'Playwright', 'Vite', 'Git'],
        suggestedSkills: ['Vue', 'Svelte', 'Redux', 'Zustand', 'GraphQL', 'Storybook', 'Web Vitals', 'Figma handoff', 'Jest', 'Cypress', 'Webpack', 'CSS-in-JS'],
        projects: [
          { title: 'Design system component library', description: 'Built 40+ accessible components used by four product teams, with Storybook docs and visual regression tests.', technologies: ['React', 'TypeScript', 'Storybook'] },
          { title: 'Realtime analytics dashboard', description: 'Interactive dashboard rendering 100k+ data points with virtualised tables and chart zoom.', technologies: ['Next.js', 'D3', 'TanStack Query'] },
        ],
        bullets: [
          'Cut Largest Contentful Paint from 3.4s to 1.6s by code-splitting routes and moving to server components',
          'Led the migration of a 120-page app from JavaScript to TypeScript with zero downtime',
          'Raised Lighthouse accessibility score from 71 to 98 and fixed all critical WCAG 2.2 AA issues',
        ],
        bulletIdeas: [
          'Reduced bundle size by 38% by replacing heavy dependencies and lazy-loading below-the-fold code',
          'Built a shared form library adopted by 6 teams, cutting form build time from days to hours',
          'Introduced component-level tests that caught 30+ regressions before release',
          'Partnered with design to ship a new onboarding flow that raised activation by 12%',
        ],
      },
      {
        id: 'backend',
        label: 'Backend Developer',
        jobTitle: 'Backend Developer',
        summary:
          'Backend developer building reliable APIs and data pipelines. Strong on service design, database performance and observability, with a habit of writing the runbook before the incident.',
        skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'REST & GraphQL', 'Docker', 'Message queues', 'Unit & integration testing', 'CI/CD', 'Git'],
        suggestedSkills: ['Go', 'Python', 'Java', 'Kafka', 'gRPC', 'MongoDB', 'Elasticsearch', 'OpenTelemetry', 'Kubernetes', 'Terraform', 'OAuth 2.0', 'Rate limiting'],
        projects: [
          { title: 'Payments API', description: 'Idempotent payment API handling 2M requests/day with webhook retries and an audit trail.', technologies: ['Node.js', 'PostgreSQL', 'Redis'] },
          { title: 'Event-driven order pipeline', description: 'Replaced a cron-based batch job with a queue-driven pipeline, cutting order latency from minutes to seconds.', technologies: ['Kafka', 'Go', 'Docker'] },
        ],
        bullets: [
          'Designed a service that handles 2M requests/day at p99 under 120ms with horizontal autoscaling',
          'Cut database load by 55% through query tuning, indexing and a read-through Redis cache',
          'Added tracing and SLO dashboards that reduced mean time to resolution from 45 to 12 minutes',
        ],
        bulletIdeas: [
          'Migrated a monolith module to a standalone service with zero customer-facing downtime',
          'Wrote an internal rate-limiting library now used across 9 services',
          'Reduced cloud spend by 22% by right-sizing instances and removing idle resources',
          'Hardened auth flows (OAuth 2.0, refresh rotation) and closed 14 findings from an external pen test',
        ],
      },
      {
        id: 'fullstack',
        label: 'Full-stack Developer',
        jobTitle: 'Full-stack Developer',
        summary:
          'Full-stack developer who takes products from idea to production. Works across React, Node and Postgres, and cares as much about the deploy pipeline and the empty state as the happy path.',
        skills: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'REST & GraphQL', 'Docker', 'AWS', 'CI/CD'],
        suggestedSkills: ['tRPC', 'MongoDB', 'Redis', 'Stripe', 'WebSockets', 'Vercel', 'Playwright', 'Tailwind CSS', 'Auth.js', 'Terraform', 'Python', 'Supabase'],
        projects: [
          { title: 'SaaS billing platform', description: 'End-to-end subscription product with Stripe, team workspaces and role-based access.', technologies: ['Next.js', 'Prisma', 'Stripe'] },
          { title: 'Collaborative planning tool', description: 'Realtime boards with presence and offline-safe edits.', technologies: ['React', 'WebSockets', 'PostgreSQL'] },
        ],
        bullets: [
          'Shipped a self-serve checkout flow end to end, increasing paid conversions by 18% in the first quarter',
          'Owned the full stack of a customer portal used by 25,000 monthly active users',
          'Set up preview deployments and CI checks that cut release cycle time from 5 days to same-day',
        ],
        bulletIdeas: [
          'Replaced a legacy admin panel with a typed internal tool, saving support 10 hours a week',
          'Added background job processing and retries, eliminating a class of timeout errors',
          'Introduced end-to-end tests covering the 12 most critical user journeys',
          'Mentored two junior developers through their first production releases',
        ],
      },
      {
        id: 'mobile',
        label: 'Mobile Developer',
        jobTitle: 'Mobile Developer (iOS / Android)',
        summary:
          'Mobile developer shipping polished apps to the App Store and Google Play. Experienced with offline-first data, push notifications and release automation, and careful about battery, memory and startup time.',
        skills: ['Swift', 'Kotlin', 'React Native', 'SwiftUI', 'Jetpack Compose', 'REST APIs', 'Offline sync', 'Push notifications', 'Fastlane', 'Git'],
        suggestedSkills: ['Flutter', 'Dart', 'Core Data', 'Room', 'Firebase', 'TestFlight', 'App Store Connect', 'Play Console', 'Instruments', 'Accessibility (VoiceOver/TalkBack)', 'Deep linking', 'In-app purchases'],
        projects: [
          { title: 'Offline-first field service app', description: 'Technicians complete jobs without signal; changes sync and resolve conflicts when back online.', technologies: ['Kotlin', 'Room', 'WorkManager'] },
          { title: 'Fitness tracking app', description: 'Rebuilt the workout logger in SwiftUI, cutting cold start from 2.8s to 1.1s.', technologies: ['Swift', 'SwiftUI', 'HealthKit'] },
        ],
        bullets: [
          'Shipped 14 releases with a 99.7% crash-free session rate across 600k installs',
          'Cut cold-start time by 60% through lazy initialisation and a lighter dependency graph',
          'Automated build, signing and store upload with Fastlane, reducing release effort from a day to 20 minutes',
        ],
        bulletIdeas: [
          'Built an offline queue that recovered 97% of submissions made without connectivity',
          'Raised app store rating from 3.9 to 4.6 by fixing the five most reported crashes',
          'Implemented biometric login and secure storage following OWASP MASVS guidance',
          'Migrated screens from UIKit to SwiftUI incrementally without a feature freeze',
        ],
      },
      {
        id: 'devops',
        label: 'DevOps / Cloud Engineer',
        jobTitle: 'DevOps & Cloud Engineer',
        summary:
          'Cloud and DevOps engineer who turns manual, fragile releases into repeatable pipelines. Focused on infrastructure as code, observability and cost, with an on-call mindset.',
        skills: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'GitHub Actions', 'Linux', 'Prometheus & Grafana', 'Python', 'Bash', 'Incident response'],
        suggestedSkills: ['GCP', 'Azure', 'Helm', 'ArgoCD', 'Ansible', 'Datadog', 'OpenTelemetry', 'Vault', 'Cloudflare', 'Pulumi', 'FinOps', 'Chaos engineering'],
        projects: [
          { title: 'Multi-environment platform in Terraform', description: 'Reusable modules to provision dev, staging and production consistently in under 30 minutes.', technologies: ['Terraform', 'AWS', 'GitHub Actions'] },
          { title: 'Observability stack', description: 'Unified metrics, logs and traces with SLO-based alerting that replaced noisy threshold alarms.', technologies: ['Prometheus', 'Grafana', 'Loki'] },
        ],
        bullets: [
          'Reduced deployment time from 45 to 8 minutes and moved the team to multiple production deploys per day',
          'Cut monthly cloud spend by 27% through rightsizing, autoscaling and spot instances',
          'Defined SLOs and error budgets for 12 services, reducing alert noise by 70%',
        ],
        bulletIdeas: [
          'Migrated workloads from VMs to Kubernetes with blue-green rollouts and automatic rollback',
          'Introduced policy-as-code checks that blocked misconfigured infrastructure in pull requests',
          'Achieved 99.95% availability over 12 months across customer-facing services',
          'Ran blameless post-incident reviews and closed 90% of action items within a sprint',
        ],
      },
      {
        id: 'data-engineer',
        label: 'Data Engineer',
        jobTitle: 'Data Engineer',
        summary:
          'Data engineer building trustworthy pipelines and warehouse models. Cares about data contracts, testing and lineage so analysts can answer questions without asking engineering.',
        skills: ['Python', 'SQL', 'dbt', 'Airflow', 'Spark', 'Snowflake', 'BigQuery', 'Kafka', 'Data modelling', 'Data quality testing'],
        suggestedSkills: ['Databricks', 'Delta Lake', 'Flink', 'Great Expectations', 'Dagster', 'Terraform', 'Redshift', 'Parquet', 'CDC', 'Data governance', 'Looker', 'Docker'],
        projects: [
          { title: 'Self-serve analytics warehouse', description: 'Modelled core business entities in dbt with tests and docs, adopted by 40+ analysts.', technologies: ['dbt', 'Snowflake', 'Airflow'] },
          { title: 'Streaming ingestion pipeline', description: 'Near-real-time event pipeline processing 50M events/day with schema validation.', technologies: ['Kafka', 'Spark', 'Delta Lake'] },
        ],
        bullets: [
          'Rebuilt the core ETL layer, reducing nightly runtime from 6 hours to 55 minutes',
          'Introduced automated data quality checks that caught 200+ bad loads before reaching dashboards',
          'Designed a dimensional model that became the single source of truth for revenue reporting',
        ],
        bulletIdeas: [
          'Cut warehouse compute cost by 35% via partitioning, clustering and incremental models',
          'Documented lineage for 300+ tables so teams could trace metrics back to source',
          'Built a CDC pipeline replacing nightly full-table dumps',
          'Created data contracts with product teams to stop breaking schema changes',
        ],
      },
      {
        id: 'ml-ai',
        label: 'ML / AI Engineer',
        jobTitle: 'Machine Learning Engineer',
        summary:
          'ML engineer who gets models out of notebooks and into production. Experience with evaluation, retrieval-augmented generation and monitoring, and honest about what a model can and cannot do.',
        skills: ['Python', 'PyTorch', 'scikit-learn', 'LLM applications', 'RAG & vector search', 'Model evaluation', 'MLOps', 'Docker', 'SQL', 'FastAPI'],
        suggestedSkills: ['TensorFlow', 'Hugging Face', 'LangChain', 'MLflow', 'Weights & Biases', 'Ray', 'Prompt engineering', 'Fine-tuning', 'Feature stores', 'ONNX', 'Kubernetes', 'A/B testing'],
        projects: [
          { title: 'Document question-answering assistant', description: 'RAG system over 80k internal documents with citation and an offline evaluation suite.', technologies: ['Python', 'FastAPI', 'pgvector'] },
          { title: 'Demand forecasting service', description: 'Gradient-boosted forecasting service replacing spreadsheet planning, retrained weekly.', technologies: ['scikit-learn', 'MLflow', 'Airflow'] },
        ],
        bullets: [
          'Shipped a recommendation model that increased click-through by 14% in an A/B test across 1M users',
          'Built an evaluation harness for LLM features, catching regressions before each release',
          'Reduced inference latency by 3x and serving cost by 40% through batching and quantisation',
        ],
        bulletIdeas: [
          'Set up model monitoring for drift and data quality with automated retraining triggers',
          'Introduced a labelled evaluation set that replaced anecdotal prompt testing',
          'Productionised a notebook prototype into a versioned, tested service',
          'Partnered with legal and security on data handling for model training',
        ],
      },
      {
        id: 'qa',
        label: 'QA / Test Automation Engineer',
        jobTitle: 'QA Automation Engineer',
        summary:
          'QA engineer who builds fast, trustworthy test suites and quality gates. Shifts testing left, keeps flaky tests near zero, and helps teams ship with confidence.',
        skills: ['Playwright', 'Cypress', 'TypeScript', 'API testing', 'Test strategy', 'CI/CD', 'Performance testing', 'SQL', 'Accessibility testing', 'Bug triage'],
        suggestedSkills: ['Selenium', 'Postman', 'k6', 'JMeter', 'Jest', 'Appium', 'BDD / Cucumber', 'Contract testing (Pact)', 'Docker', 'Jira', 'Visual regression', 'Exploratory testing'],
        projects: [
          { title: 'End-to-end regression suite', description: 'Replaced a 3-day manual regression with a 14-minute automated suite on every pull request.', technologies: ['Playwright', 'GitHub Actions'] },
        ],
        bullets: [
          'Automated 450 regression scenarios, shrinking release regression from 3 days to 14 minutes',
          'Brought test flakiness from 11% to under 1% by isolating data and removing fixed waits',
          'Introduced contract tests that prevented 20+ integration breakages between services',
        ],
        bulletIdeas: [
          'Defined a risk-based test strategy adopted by five squads',
          'Built a load-testing baseline that found a connection pool bottleneck before launch',
          'Added accessibility checks to CI covering the 20 highest-traffic pages',
          'Trained developers to write component tests, raising coverage from 41% to 78%',
        ],
      },
      {
        id: 'security',
        label: 'Security Engineer',
        jobTitle: 'Application Security Engineer',
        summary:
          'Application security engineer who makes the secure path the easy path. Experienced with threat modelling, code review and vulnerability management, and practical about risk.',
        skills: ['Threat modelling', 'OWASP Top 10', 'Secure code review', 'Penetration testing', 'SAST / DAST', 'Cloud security (AWS)', 'IAM', 'Python', 'Incident response', 'Security awareness training'],
        suggestedSkills: ['Burp Suite', 'Semgrep', 'Snyk', 'Metasploit', 'SIEM', 'Zero trust', 'OAuth / OIDC', 'Kubernetes security', 'SOC 2', 'ISO 27001', 'Secrets management', 'Supply-chain security'],
        projects: [
          { title: 'Secure development pipeline', description: 'Integrated SAST, dependency and secret scanning into CI with developer-friendly triage.', technologies: ['Semgrep', 'GitHub Actions', 'Snyk'] },
        ],
        bullets: [
          'Reduced median time to fix critical vulnerabilities from 34 to 6 days through automated triage and ownership routing',
          'Led threat modelling for 8 new services before launch, catching 23 design-level issues',
          'Supported SOC 2 Type II audit with zero major findings',
        ],
        bulletIdeas: [
          'Rolled out secret scanning and rotated 120+ exposed credentials',
          'Ran quarterly phishing simulations, lowering click rate from 18% to 4%',
          'Built a security champions programme across 10 engineering teams',
          'Hardened IAM policies, removing 60% of over-privileged roles',
        ],
      },
      {
        id: 'game',
        label: 'Game Developer',
        jobTitle: 'Game Developer',
        summary:
          'Game developer focused on gameplay systems and tools. Strong in C# and C++, profiling, and the unglamorous work of making a game run at a steady 60 fps on modest hardware.',
        skills: ['Unity', 'C#', 'C++', 'Unreal Engine', 'Gameplay programming', 'Profiling & optimisation', 'Shaders (HLSL)', 'Multiplayer networking', 'Git / Perforce', 'Tools development'],
        suggestedSkills: ['Godot', 'Blueprints', 'ECS / DOTS', 'AI behaviour trees', 'Physics', 'Procedural generation', 'Steamworks', 'Addressables', 'Animation systems', 'Unit testing', 'Mobile optimisation', 'VR / XR'],
        projects: [
          { title: 'Co-op roguelike prototype', description: 'Four-player online co-op with deterministic procedural levels and rollback netcode.', technologies: ['Unity', 'C#', 'Netcode'] },
        ],
        bullets: [
          'Optimised draw calls and GC allocations to hold 60 fps on target mobile hardware, up from 28 fps',
          'Built a data-driven ability system that let designers create 50+ abilities without code changes',
          'Shipped on PC and console with a 98% crash-free rate in the first month',
        ],
        bulletIdeas: [
          'Implemented client-side prediction and reconciliation for responsive multiplayer',
          'Created editor tooling that cut level iteration time by half',
          'Reduced load times by 40% with asset bundling and async streaming',
          'Collaborated with artists to add LOD and occlusion that saved 30% GPU time',
        ],
      },
    ],
  },
  {
    id: 'designer',
    label: 'Designer',
    blurb: 'Product, UI/UX, brand, motion and design systems.',
    icon: 'PenTool',
    softSkills: SOFT_DESIGN,
    templates: [7, 4, 3, 2],
    specializations: [
      {
        id: 'ui-ux',
        label: 'UI / UX Designer',
        jobTitle: 'UI/UX Designer',
        summary:
          'UI/UX designer who turns research into clear, usable interfaces. Comfortable running interviews, shaping flows and handing off specs engineers can build without guessing.',
        skills: ['Figma', 'User research', 'Wireframing', 'Prototyping', 'Interaction design', 'Usability testing', 'Information architecture', 'Design systems', 'Accessibility', 'Design critique'],
        suggestedSkills: ['FigJam', 'Maze', 'Hotjar', 'Journey mapping', 'Personas', 'A/B testing', 'Framer', 'ProtoPie', 'Jobs to be done', 'Card sorting', 'Microcopy', 'HTML & CSS basics'],
        projects: [
          { title: 'Onboarding redesign', description: 'Interviewed 14 users, mapped drop-off points and redesigned onboarding, lifting activation by 19%.', technologies: ['Figma', 'Maze', 'User interviews'] },
          { title: 'Mobile booking flow', description: 'Reduced the booking path from 7 screens to 3, tested with 20 participants.', technologies: ['Figma', 'Prototyping'] },
        ],
        bullets: [
          'Redesigned the checkout flow after 12 usability sessions, increasing completed purchases by 16%',
          'Introduced a research cadence of two studies per sprint that shaped the next two quarters of roadmap',
          'Partnered with engineering on a component library that cut handoff questions by half',
        ],
        bulletIdeas: [
          'Ran a heuristic audit that identified 40 usability issues and prioritised the top 10 by impact',
          'Reduced support tickets about settings by 30% after a navigation overhaul',
          'Facilitated cross-functional workshops to align on problem framing before design began',
          'Improved accessibility to WCAG 2.2 AA across the core flows',
        ],
      },
      {
        id: 'product-designer',
        label: 'Product Designer',
        jobTitle: 'Product Designer',
        summary:
          'Product designer working end to end, from problem framing to shipped, measured outcomes. Balances user needs with business goals and is happy to ship small and iterate.',
        skills: ['Product strategy', 'Figma', 'Prototyping', 'User research', 'Design systems', 'Data-informed design', 'Roadmapping', 'Workshop facilitation', 'Visual design', 'Experimentation'],
        suggestedSkills: ['Amplitude', 'Mixpanel', 'Lean UX', 'OKRs', 'Pricing & packaging', 'B2B SaaS', 'Marketplace design', 'Mobile design', 'Notion', 'Linear', 'SQL basics', 'Storytelling'],
        projects: [
          { title: 'Self-serve upgrade flow', description: 'Redesigned plan selection and billing, increasing paid upgrades by 22%.', technologies: ['Figma', 'Experimentation'] },
        ],
        bullets: [
          'Owned design for the core workflow used by 50,000 weekly users, raising task completion from 61% to 84%',
          'Defined success metrics with product and data, then shipped 9 experiments in one quarter',
          'Led the visual refresh across web and iOS while keeping existing users productive',
        ],
        bulletIdeas: [
          'Cut time-to-first-value from 11 minutes to 4 through a guided setup',
          'Created the product principles that the team now uses to settle design debates',
          'Mentored two junior designers and ran weekly critique',
          'Worked with engineering to scope MVPs that shipped six weeks earlier',
        ],
      },
      {
        id: 'graphic',
        label: 'Graphic / Brand Designer',
        jobTitle: 'Graphic & Brand Designer',
        summary:
          'Brand and graphic designer who builds identities that hold together across print and digital. Strong in typography, layout and getting a project from brief to final artwork.',
        skills: ['Brand identity', 'Typography', 'Adobe Illustrator', 'Adobe InDesign', 'Adobe Photoshop', 'Layout design', 'Packaging', 'Print production', 'Art direction', 'Figma'],
        suggestedSkills: ['Logo design', 'Colour theory', 'Brand guidelines', 'Editorial design', 'Social media design', 'Pitch decks', 'Photo retouching', 'Pantone', 'Signage', 'Canva', 'Procreate', 'Copywriting'],
        projects: [
          { title: 'Full rebrand for a regional coffee roaster', description: 'Logo, packaging system and brand guidelines rolled out across 12 products and 3 shops.', technologies: ['Illustrator', 'InDesign', 'Packaging'] },
        ],
        bullets: [
          'Led a rebrand across print, web and packaging that lifted shelf pick-up in test stores by 17%',
          'Produced brand guidelines adopted by 5 agencies and an in-house team',
          'Managed print production end to end, hitting every deadline across 30+ campaigns',
        ],
        bulletIdeas: [
          'Designed a modular template system that cut campaign turnaround from 5 days to 2',
          'Directed photoshoots and art-directed a 40-asset campaign library',
          'Built a type and colour system that works from favicon to billboard',
          'Won a regional design award for packaging',
        ],
      },
      {
        id: 'motion',
        label: 'Motion / Video Designer',
        jobTitle: 'Motion Designer',
        summary:
          'Motion designer who makes ideas move with clarity. Experience across product animations, explainers and social cuts, with strong timing and a practical grasp of delivery formats.',
        skills: ['After Effects', 'Cinema 4D', 'Premiere Pro', 'Lottie', 'Storyboarding', 'Typography in motion', 'Sound design basics', 'Rive', 'Figma', 'Colour grading'],
        suggestedSkills: ['Blender', 'DaVinci Resolve', 'Redshift', 'Expressions', 'Character animation', 'Kinetic type', 'UI motion', 'Framer Motion', 'Social video', 'Broadcast graphics', 'Compositing', 'Audio editing'],
        projects: [
          { title: 'Product launch explainer', description: 'Scripted, storyboarded and animated a 90-second explainer that drove 120k views in its first week.', technologies: ['After Effects', 'Illustrator'] },
        ],
        bullets: [
          'Delivered 60+ motion assets per quarter across social, web and in-product placements',
          'Created a Lottie animation library that replaced heavy GIFs and cut page weight by 1.2MB',
          'Built reusable After Effects templates that reduced production time by 50%',
        ],
        bulletIdeas: [
          'Defined motion principles (easing, duration, choreography) now used in the design system',
          'Directed a 3D product animation used across the launch campaign',
          'Collaborated with engineers to implement UI motion that respects reduced-motion settings',
          'Optimised exports for each platform, keeping files under size limits without visible loss',
        ],
      },
      {
        id: 'design-systems',
        label: 'Design Systems Designer',
        jobTitle: 'Design Systems Designer',
        summary:
          'Design systems designer who treats the system as a product. Builds tokens, components and documentation that designers and engineers both trust, and measures adoption.',
        skills: ['Design systems', 'Design tokens', 'Figma variables', 'Component architecture', 'Documentation', 'Accessibility', 'Governance', 'Storybook', 'Versioning', 'Stakeholder alignment'],
        suggestedSkills: ['Style Dictionary', 'Theming', 'Dark mode', 'Contribution model', 'Adoption metrics', 'Icon systems', 'Motion tokens', 'Content design', 'React basics', 'Chromatic', 'Zeroheight', 'Audit'],
        projects: [
          { title: 'Tokens and theming overhaul', description: 'Moved from hard-coded values to semantic tokens, enabling dark mode and two brand themes.', technologies: ['Figma variables', 'Style Dictionary'] },
        ],
        bullets: [
          'Grew design system adoption from 30% to 85% of product screens in 12 months',
          'Introduced a contribution model that brought in 25 community-submitted components',
          'Cut design-to-code drift by syncing Figma variables with code tokens',
        ],
        bulletIdeas: [
          'Audited 400 screens and consolidated 9 button variants into 1',
          'Wrote accessibility guidance baked into every component spec',
          'Ran office hours that resolved 150+ design questions per quarter',
          'Published a roadmap and changelog that earned engineering trust',
        ],
      },
    ],
  },
  {
    id: 'product',
    label: 'Product & Project',
    blurb: 'Product managers, project managers and delivery leads.',
    icon: 'Compass',
    softSkills: SOFT_BIZ,
    templates: [8, 2, 3, 1],
    specializations: [
      {
        id: 'product-manager',
        label: 'Product Manager',
        jobTitle: 'Product Manager',
        summary:
          'Product manager who ties customer problems to measurable outcomes. Experienced with discovery, roadmapping and working closely with design and engineering to ship in small, learnable increments.',
        skills: ['Product discovery', 'Roadmapping', 'User interviews', 'Prioritisation frameworks', 'SQL', 'A/B testing', 'OKRs', 'Stakeholder management', 'Go-to-market', 'Jira'],
        suggestedSkills: ['Amplitude', 'Mixpanel', 'Figma', 'PRDs', 'Pricing', 'Competitive analysis', 'Growth loops', 'API products', 'B2B SaaS', 'Agile / Scrum', 'Customer journey mapping', 'Business cases'],
        projects: [],
        bullets: [
          'Led a cross-functional team of 9 to launch a self-serve plan that generated $1.2M ARR in six months',
          'Reduced churn by 11% after identifying onboarding gaps through 30 customer interviews and funnel analysis',
          'Defined and owned the quarterly roadmap, saying no to 60% of requests to protect the top three bets',
        ],
        bulletIdeas: [
          'Ran 14 A/B tests, with 5 winning variants shipped to all users',
          'Introduced a weekly metrics review that surfaced a conversion drop within 48 hours',
          'Aligned sales, support and engineering on a single prioritised backlog',
          'Wrote PRDs with explicit success metrics and non-goals',
        ],
      },
      {
        id: 'project-manager',
        label: 'Project / Programme Manager',
        jobTitle: 'Project Manager',
        summary:
          'Project manager who delivers on scope, budget and timeline without drama. Experienced with agile and waterfall delivery, risk management and keeping stakeholders informed with short, honest updates.',
        skills: ['Project planning', 'Risk management', 'Agile / Scrum', 'Budget management', 'Stakeholder communication', 'Resource planning', 'Jira', 'MS Project', 'Vendor management', 'PMP'],
        suggestedSkills: ['Kanban', 'Prince2', 'Change management', 'RACI', 'Gantt charts', 'Confluence', 'Asana', 'Retrospectives', 'Contract management', 'Business analysis', 'Reporting dashboards', 'Escalation'],
        projects: [],
        bullets: [
          'Delivered a £2.4M platform migration on time and 4% under budget across 5 teams',
          'Introduced a weekly risk review that reduced late-surfacing issues by 40%',
          'Managed 8 vendors and renegotiated contracts to save £180k annually',
        ],
        bulletIdeas: [
          'Rolled out Scrum for 3 teams, increasing sprint predictability from 55% to 85%',
          'Built a single status dashboard replacing four separate weekly reports',
          'Coordinated a go-live with zero critical incidents in the first 30 days',
          'Facilitated post-project reviews that fed into a reusable delivery playbook',
        ],
      },
    ],
  },
  {
    id: 'data',
    label: 'Data & Analytics',
    blurb: 'Analysts, BI developers and data scientists.',
    icon: 'BarChart3',
    softSkills: ['Data storytelling', 'Stakeholder communication', 'Curiosity', 'Attention to detail', 'Problem solving'],
    templates: [8, 3, 6, 2],
    specializations: [
      {
        id: 'data-analyst',
        label: 'Data Analyst',
        jobTitle: 'Data Analyst',
        summary:
          'Data analyst who turns messy data into decisions. Strong in SQL and dashboards, and good at explaining what the numbers do and do not say.',
        skills: ['SQL', 'Excel / Google Sheets', 'Tableau', 'Power BI', 'Python (pandas)', 'Data cleaning', 'A/B test analysis', 'Dashboard design', 'Statistics', 'Stakeholder reporting'],
        suggestedSkills: ['Looker', 'dbt', 'BigQuery', 'Snowflake', 'R', 'Regression', 'Cohort analysis', 'Funnel analysis', 'Google Analytics 4', 'Data visualisation', 'ETL basics', 'Forecasting'],
        projects: [
          { title: 'Customer retention analysis', description: 'Cohort analysis that identified a 30-day drop-off and informed a lifecycle email programme.', technologies: ['SQL', 'Python', 'Tableau'] },
        ],
        bullets: [
          'Built an executive dashboard used weekly by 35 leaders, replacing 6 manual reports and saving 15 hours a week',
          'Identified a pricing inefficiency through cohort analysis that added $480k in annual revenue',
          'Standardised KPI definitions across 4 departments, ending recurring metric disputes',
        ],
        bulletIdeas: [
          'Automated monthly reporting with scheduled SQL and Python jobs',
          'Designed and analysed A/B tests, advising on significance and practical impact',
          'Improved data quality by documenting and fixing 25 tracking issues',
          'Trained non-technical teams to self-serve common questions',
        ],
      },
      {
        id: 'data-scientist',
        label: 'Data Scientist',
        jobTitle: 'Data Scientist',
        summary:
          'Data scientist who frames business problems as testable questions. Combines statistics and machine learning with clear communication so models actually change decisions.',
        skills: ['Python', 'SQL', 'Statistics', 'scikit-learn', 'Experiment design', 'Feature engineering', 'Time series forecasting', 'Causal inference', 'Data visualisation', 'Jupyter'],
        suggestedSkills: ['PyTorch', 'XGBoost', 'Bayesian methods', 'NLP', 'R', 'Spark', 'MLflow', 'Streamlit', 'Uplift modelling', 'Survival analysis', 'Geospatial', 'Model monitoring'],
        projects: [
          { title: 'Churn prediction model', description: 'Gradient-boosted model with calibrated probabilities driving a retention outreach programme.', technologies: ['Python', 'XGBoost', 'SQL'] },
        ],
        bullets: [
          'Built a churn model (AUC 0.86) that enabled a retention programme saving an estimated $900k a year',
          'Designed experiments with proper power analysis, avoiding three false-positive launches',
          'Presented findings to the executive team, leading to a reprioritised quarterly roadmap',
        ],
        bulletIdeas: [
          'Reduced forecast error (MAPE) from 18% to 9% for inventory planning',
          'Moved a research notebook into a scheduled, monitored production job',
          'Created a feature store used by four modelling teams',
          'Wrote a methods guide so analysts could run causal analyses consistently',
        ],
      },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing & Content',
    blurb: 'Growth, SEO, content, social and communications.',
    icon: 'Megaphone',
    softSkills: ['Creativity', 'Storytelling', 'Collaboration', 'Adaptability', 'Data-driven thinking'],
    templates: [4, 2, 3, 8],
    specializations: [
      {
        id: 'digital-marketing',
        label: 'Digital / Growth Marketer',
        jobTitle: 'Digital Marketing Manager',
        summary:
          'Digital marketer who runs measurable campaigns across paid, email and organic channels. Comfortable with budgets, attribution and turning experiments into repeatable playbooks.',
        skills: ['Paid media (Google & Meta)', 'SEO', 'Email marketing', 'Google Analytics 4', 'Conversion optimisation', 'A/B testing', 'Marketing automation', 'Budget management', 'Attribution', 'Copywriting'],
        suggestedSkills: ['HubSpot', 'Mailchimp', 'Klaviyo', 'LinkedIn Ads', 'TikTok Ads', 'Looker Studio', 'CRM', 'Lifecycle marketing', 'Landing pages', 'Affiliate', 'Retargeting', 'Customer segmentation'],
        projects: [],
        bullets: [
          'Managed a $300k annual ad budget, reducing cost per acquisition by 31% while growing leads by 45%',
          'Built a lifecycle email programme that lifted repeat purchases by 19%',
          'Grew organic traffic 2.4x in 12 months through a topic-cluster SEO strategy',
        ],
        bulletIdeas: [
          'Ran 40+ landing page tests, raising conversion rate from 2.1% to 3.6%',
          'Set up GA4 and server-side tracking for reliable attribution',
          'Launched a referral programme that delivered 15% of new signups',
          'Aligned campaigns with sales, increasing marketing-qualified lead acceptance to 78%',
        ],
      },
      {
        id: 'content',
        label: 'Content / Social Media',
        jobTitle: 'Content & Social Media Manager',
        summary:
          'Content and social lead who builds audiences with useful, well-edited work. Strong editorial instincts, a consistent voice and a practical eye on what each channel rewards.',
        skills: ['Content strategy', 'Copywriting', 'Editing', 'SEO writing', 'Social media management', 'Content calendars', 'Analytics', 'Community management', 'Video scripting', 'Brand voice'],
        suggestedSkills: ['Canva', 'CapCut', 'Notion', 'Buffer', 'Hootsuite', 'Newsletter growth', 'Podcast production', 'Influencer partnerships', 'Case studies', 'Thought leadership', 'AP style', 'Photography'],
        projects: [],
        bullets: [
          'Grew the newsletter from 4,000 to 38,000 subscribers in 18 months with a 46% average open rate',
          'Launched a weekly video series that reached 1.2M views and doubled demo requests from social',
          'Created a content calendar and style guide that cut production time per article by 35%',
        ],
        bulletIdeas: [
          'Refreshed 60 legacy posts, increasing organic traffic to them by 90%',
          'Managed a freelance network of 12 writers and designers',
          'Built a community of 8,000 members with a 30% monthly active rate',
          'Turned customer interviews into 15 case studies used by sales',
        ],
      },
    ],
  },
  {
    id: 'business',
    label: 'Business & Operations',
    blurb: 'Sales, operations, finance, HR and customer success.',
    icon: 'Briefcase',
    softSkills: SOFT_BIZ,
    templates: [8, 3, 2, 5],
    specializations: [
      {
        id: 'sales',
        label: 'Sales / Account Executive',
        jobTitle: 'Account Executive',
        summary:
          'Sales professional who builds trust, qualifies hard and closes consistently. Experienced across full-cycle B2B sales, with a record of exceeding quota.',
        skills: ['Full-cycle sales', 'Pipeline management', 'Negotiation', 'Discovery calls', 'Salesforce', 'Forecasting', 'Solution selling', 'Prospecting', 'Contract management', 'Presentations'],
        suggestedSkills: ['HubSpot', 'Outreach', 'LinkedIn Sales Navigator', 'MEDDIC', 'Challenger sale', 'Enterprise accounts', 'Channel partners', 'Upselling', 'CRM hygiene', 'RFPs', 'Territory planning', 'Demo delivery'],
        projects: [],
        bullets: [
          'Achieved 128% of annual quota ($1.6M), ranking 2nd of 24 account executives',
          'Built a pipeline of $4.5M through outbound prospecting and partner referrals',
          'Shortened the average sales cycle from 74 to 52 days by qualifying earlier',
        ],
        bulletIdeas: [
          'Expanded 11 existing accounts, growing average contract value by 35%',
          'Closed the largest deal in the region at $320k',
          'Documented a discovery playbook adopted by the team',
          'Collaborated with product to turn objections into roadmap input',
        ],
      },
      {
        id: 'operations',
        label: 'Operations / Business Analyst',
        jobTitle: 'Operations Analyst',
        summary:
          'Operations analyst who simplifies how work gets done. Finds the bottleneck, proves it with data, and implements a fix the team keeps using.',
        skills: ['Process improvement', 'Business analysis', 'Excel / Sheets', 'SQL', 'Reporting', 'Lean / Six Sigma', 'Project coordination', 'Vendor management', 'Documentation', 'KPI tracking'],
        suggestedSkills: ['Power BI', 'Tableau', 'Zapier', 'Process mapping', 'Requirements gathering', 'Change management', 'Inventory planning', 'Cost analysis', 'Stakeholder interviews', 'Automation', 'ERP', 'Forecasting'],
        projects: [],
        bullets: [
          'Redesigned the order fulfilment process, cutting average processing time by 32% and errors by 45%',
          'Automated weekly reporting, saving 12 hours of manual work per week',
          'Identified $210k of annual savings through vendor consolidation',
        ],
        bulletIdeas: [
          'Documented 25 processes with owners and SLAs',
          'Built a KPI dashboard giving managers daily visibility',
          'Led requirements gathering for a new ERP module',
          'Trained 40 colleagues on updated procedures',
        ],
      },
      {
        id: 'customer-success',
        label: 'Customer Success / Support',
        jobTitle: 'Customer Success Manager',
        summary:
          'Customer success manager who keeps accounts healthy and growing. Proactive, empathetic and comfortable turning customer feedback into product improvements.',
        skills: ['Onboarding', 'Account management', 'Renewals', 'Customer health scoring', 'Zendesk', 'Salesforce', 'Churn analysis', 'QBRs', 'Training delivery', 'Escalation handling'],
        suggestedSkills: ['Gainsight', 'Intercom', 'HubSpot', 'NPS / CSAT', 'Knowledge base writing', 'Upselling', 'Playbooks', 'Voice of customer', 'SLAs', 'Technical troubleshooting', 'Webinars', 'Stakeholder mapping'],
        projects: [],
        bullets: [
          'Managed 45 accounts worth $3.8M ARR with 96% gross retention',
          'Created an onboarding programme that reduced time-to-value from 38 to 19 days',
          'Raised CSAT from 86% to 94% by redesigning escalation handling',
        ],
        bulletIdeas: [
          'Identified at-risk accounts early using a health score, saving $600k in renewals',
          'Wrote 40 help-centre articles that deflected 20% of tickets',
          'Ran quarterly business reviews with executive sponsors',
          'Fed customer insights to product, influencing three roadmap items',
        ],
      },
    ],
  },
  {
    id: 'student',
    label: 'Student & Fresher',
    blurb: 'First job, internship or career change. Education leads.',
    icon: 'GraduationCap',
    softSkills: ['Quick learner', 'Teamwork', 'Time management', 'Communication', 'Initiative'],
    templates: [3, 1, 6, 8],
    specializations: [
      {
        id: 'fresh-graduate',
        label: 'Fresh Graduate',
        jobTitle: 'Graduate / Entry-level',
        summary:
          'Recent graduate with hands-on project experience and a record of picking things up quickly. Looking for a first role where I can contribute from week one and keep learning.',
        skills: ['Problem solving', 'Microsoft Office', 'Research', 'Presentation', 'Teamwork', 'Time management', 'Data analysis basics', 'Report writing', 'Adaptability', 'Customer service'],
        suggestedSkills: ['Excel', 'Python basics', 'SQL basics', 'Canva', 'Public speaking', 'Event organisation', 'Volunteering', 'Social media', 'Project coordination', 'Academic writing', 'Statistics', 'Leadership'],
        projects: [
          { title: 'Final-year project', description: 'Describe the problem, what you built or researched, and one measurable result.', technologies: ['Method', 'Tool'] },
        ],
        bullets: [
          'Completed a six-week internship supporting the operations team and automated a weekly report, saving 3 hours a week',
          'Led a team of 5 students in a capstone project that placed in the top 3 of 40 teams',
          'Organised a campus event with 250 attendees on a budget of $1,500',
        ],
        bulletIdeas: [
          'Volunteered 100+ hours tutoring first-year students',
          'Served as society treasurer, managing a budget of $4,000',
          'Part-time role in retail where I handled 80+ customers per shift',
          'Graduated with first-class honours',
        ],
      },
      {
        id: 'intern',
        label: 'Internship Seeker',
        jobTitle: 'Internship Candidate',
        summary:
          'Motivated student seeking an internship to apply coursework in a real team. Reliable, curious and quick to ask the right questions.',
        skills: ['Teamwork', 'Research', 'Microsoft Office', 'Communication', 'Time management', 'Quick learning', 'Presentation', 'Data entry', 'Attention to detail', 'Problem solving'],
        suggestedSkills: ['Python basics', 'Excel', 'Canva', 'Social media', 'Writing', 'Public speaking', 'Event planning', 'Customer service', 'Tutoring', 'Volunteering', 'Statistics', 'Git basics'],
        projects: [],
        bullets: [
          'Built a course project that analysed 10,000 records and presented recommendations to a panel of lecturers',
          'Active member of a student society, running three events per semester',
          'Maintained a 3.8 GPA while working 15 hours a week',
        ],
        bulletIdeas: [
          'Won a hackathon prize in a team of four',
          'Tutored classmates in statistics, improving group pass rates',
          'Contributed to an open-source documentation project',
          'Managed a student publication’s social channels',
        ],
      },
    ],
  },
];

export const getCategory = (id?: string) => ROLE_CATEGORIES.find((c) => c.id === id);

export const getPreset = (categoryId?: string, specializationId?: string) =>
  getCategory(categoryId)?.specializations.find((s) => s.id === specializationId);

/** Skill chips for the Skills step, adapted to the chosen role (or a generic set). */
export function suggestedSkillsFor(cv: CvData): { hard: string[]; soft: string[] } {
  const cat = getCategory(cv.meta?.category);
  const preset = getPreset(cv.meta?.category, cv.meta?.specialization);
  return {
    hard: preset ? [...preset.skills, ...preset.suggestedSkills] : [],
    soft: cat?.softSkills ?? ['Communication', 'Teamwork', 'Leadership', 'Time management', 'Adaptability'],
  };
}

export function bulletIdeasFor(cv: CvData): string[] {
  const preset = getPreset(cv.meta?.category, cv.meta?.specialization);
  return preset ? [...preset.bullets, ...preset.bulletIdeas] : [];
}

/** Build a complete starter CV for a role. Placeholder text only. */
export function buildPresetCv(categoryId: string, specializationId: string): CvData {
  const cat = getCategory(categoryId);
  const preset = getPreset(categoryId, specializationId);
  const base = emptyCv();
  if (!cat || !preset) return base;

  const isStudent = cat.id === 'student';

  return {
    ...base,
    profile: {
      ...base.profile,
      firstName: PLACEHOLDER_NAME.first,
      lastName: PLACEHOLDER_NAME.last,
      jobTitle: preset.jobTitle,
      about: preset.summary,
    },
    contact: {
      phone: '+1 555 010 0199',
      email: 'you@example.com',
      address: 'City, Country',
      linkedin: 'linkedin.com/in/yourname',
      github: cat.id === 'developer' ? 'github.com/yourname' : '',
      portfolio: cat.id === 'designer' ? 'yourname.design' : '',
      website: '',
    },
    hardSkills: preset.skills,
    softSkills: cat.softSkills.slice(0, 4),
    languages: [{ name: 'English', level: 'Fluent' }],
    education: [
      {
        period: '2016 – 2020',
        institution: 'Your University',
        degree: cat.id === 'developer' ? 'B.Sc. in Computer Science' : isStudent ? 'Your degree' : 'Bachelor’s degree',
      },
    ],
    experience: isStudent
      ? [{ title: 'Internship / part-time role', company: 'Company Name', period: '2023 – 2024', achievements: preset.bullets }]
      : [{ title: preset.jobTitle, company: 'Company Name', period: '2022 – Present', achievements: preset.bullets }],
    projects: preset.projects.map((p) => ({
      title: p.title,
      description: p.description,
      technologies: p.technologies,
      projectUrl: '',
      githubUrl: '',
      period: '2024',
    })),
    awards: [],
    certifications: [],
    references: [],
    meta: { category: cat.id, specialization: preset.id },
  };
}
