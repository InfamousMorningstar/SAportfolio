/*
 * Employment and education — single source of truth.
 *
 * Both the homepage sections and /resume read from here. Previously the resume
 * hand-repeated all of this in its own JSX, which is exactly how the two
 * drifted apart: the site said Circle K ended in 2023 while the resume said
 * 2024, and the resume claimed a Kubernetes cluster that does not exist.
 *
 * Adding a job or a project should update the resume automatically. That is
 * the whole point of this file.
 */

export interface Role {
  id: string;
  title: string;
  company: string;
  /** Employer site(s). Each label must appear verbatim in `company` to be linked. */
  companyLinks?: { label: string; href: string }[];
  location: string;
  /** Display string. */
  period: string;
  /** ISO-ish sort key: latest start first. */
  startedAt: string;
  type: string;
  /** Terminal-style short code used by the site's HUD vocabulary. */
  roleCode: string;
  /** One paragraph, used on the site. */
  description: string;
  /** Short factual attributes. No invented metrics. */
  glance: Record<string, string>;
  /** Bullets, used on both the site and the resume. */
  responsibilities: string[];
  /** Methods and equipment rather than "technologies" for non-software roles. */
  stack: string[];
}

/**
 * The practice's public site. The only place this URL is written down, so the
 * hero, the about narrative, the work card, the resume and the JSON-LD all
 * move together.
 */
export const AHMXD_SITE = 'https://ahmxdtechnologies.ca';

/** ABM College and Edison College — two colleges under the same management — plus Alivio Care. */
export const ABM_SITE = 'https://www.abmcollege.com';
export const EDISON_SITE = 'https://edisoncollege.ca';
export const ALIVIO_SITE = 'https://aliviocare.com';

export const roles: Role[] = [
  {
    id: 'EXP-01',
    title: 'SEO, GEO & Web Developer',
    company: 'ABM, Edison College & Alivio Care',
    companyLinks: [
      { label: 'ABM', href: ABM_SITE },
      { label: 'Edison College', href: EDISON_SITE },
      { label: 'Alivio Care', href: ALIVIO_SITE },
    ],
    location: 'Calgary, AB',
    period: 'Nov 2026 – Present',
    startedAt: '2026-11',
    type: 'Full-Time',
    roleCode: 'SEO-GEO',
    description:
      'SEO, GEO and web development for ABM College and Edison College, two private career colleges under the same management, and for Alivio Care, a Calgary home care agency. I joined in admissions in October 2026, moved to SEO in November, and now also build and maintain the websites: on-page and off-page SEO, including backlink building, keyword research, search reporting and site work across all three. I also work on GEO (generative engine optimization): keeping the sites clean and well-structured so AI search tools and LLMs can read, understand and cite them accurately. Alongside SEO I handle Zoho CRM administration and build automations that take repetitive work off the team. Held alongside running AHMXD Technologies.',
    glance: {
      scope: 'SEO · GEO · CRM',
      tools: 'GA · Zoho',
      overlap: 'Held with AHMXD',
    },
    responsibilities: [
      'On-page SEO: optimize site content for search — page titles, meta descriptions, headings, URLs and image alt text',
      'Run keyword and competitor research to shape website content and blog topics',
      'Optimize the sites for AI search (GEO) — clean semantic markup, structured data and clear, citable content so LLM-based search tools pick them up accurately',
      'Track rankings and traffic in Google Analytics and Search Console, and report on SEO performance',
      'Off-page SEO: build backlinks and keep Google Business Profile up to date to grow each site’s authority',
      'Audit the sites for technical SEO issues and broken links',
      'Administer Zoho CRM — fields, layouts, workflows and data upkeep for the teams that rely on it',
      'Build automations that replace repetitive manual steps in marketing and admissions processes',
      'Started at ABM as an Admissions Advisor (Oct – Nov 2026), guiding prospective students from first inquiry to enrolment',
    ],
    stack: ['On-page SEO', 'Off-page SEO', 'Link Building', 'GEO / AI Search', 'Structured Data', 'Google Analytics', 'Search Console', 'Zoho CRM', 'Automation'],
  },
  {
    id: 'EXP-02',
    title: 'Founder & Principal Engineer',
    company: 'AHMXD Technologies',
    companyLinks: [{ label: 'AHMXD Technologies', href: AHMXD_SITE }],
    location: 'Calgary, AB',
    period: 'Sep 2026 – Present',
    startedAt: '2026-09',
    type: 'Independent',
    roleCode: 'ENG-Principal',
    description:
      'An independent web and IT practice in Calgary. I set the offering, the pricing and the engagement model, then do the engineering myself — sites, web applications, and the infrastructure and support that keep them running.',
    glance: {
      model: 'Solo',
      scope: 'Web · IT',
      support: 'Ongoing',
    },
    responsibilities: [
      'Defined the practice end to end — services, pricing and a six-stage engagement model: scope, mockup, sign-off, build, launch, support',
      'Build business sites and web applications — inventory, bookings and admin dashboards behind authenticated access',
      'Run hosting and care as an ongoing service: domains, SSL, deploys, updates and analytics',
      'Provide the infrastructure side under the same roof — storage, backups, remote access and office IT setup',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Docker', 'Vercel'],
  },
  {
    id: 'EXP-03',
    title: 'Assembler',
    company: 'DIRTT Environmental Solutions',
    location: 'Calgary, AB',
    period: 'Sep 2023 – Aug 2024',
    startedAt: '2023-09',
    type: 'Full-Time',
    roleCode: 'ASM-Lvl1',
    description:
      'Precision assembly and CNC machining of modular architectural components in a lean manufacturing environment. The metalwork skills from this role are what built the JBOD enclosure that houses my home lab array.',
    glance: {
      duration: '11 months',
      equipment: 'Haas CNC',
      discipline: 'Fabrication',
    },
    responsibilities: [
      'Operated Haas CNC and saw equipment producing aluminum components to spec',
      'Held tight tolerances on precision assembly of modular architectural panels',
      'Mentored new team members on assembly procedures and safety protocols',
      'Fabricated the steel drive enclosure still in service in my home infrastructure',
    ],
    stack: ['CNC Machining', 'Precision Assembly', 'Fabrication', 'Lean Mfg'],
  },
  {
    id: 'EXP-04',
    title: 'IT Analyst',
    company: 'Suncor Energy',
    location: 'Fort McMurray, AB',
    period: 'Mar 2023 – Aug 2023',
    startedAt: '2023-03',
    type: 'Contract',
    roleCode: 'IT-Analyst',
    description:
      'A six-month IT analyst contract on site at Suncor in Fort McMurray. General IT support for site staff, plus ownership of the loaner laptop pool: tracking which devices were issued to whom, getting them back, and keeping them ready for the next person.',
    glance: {
      duration: '6 months',
      scope: 'IT support · Assets',
      type: 'Contract',
    },
    responsibilities: [
      'Provided day-to-day IT support to site employees: troubleshooting hardware, software and account issues',
      'Tracked the loaner laptop pool, recording each device issued to an employee and following up on returns',
      'Prepared returned loaners for reissue so devices were ready when the next request came in',
    ],
    stack: ['IT Support', 'Asset Tracking', 'Hardware', 'Windows'],
  },
  {
    id: 'EXP-05',
    title: 'Customer Service Rep',
    company: 'Circle K',
    location: 'Calgary, AB',
    period: 'Jul 2017 – Dec 2024',
    startedAt: '2017-07',
    type: 'Full-Time',
    roleCode: 'CSR-Lead',
    description:
      'Daily retail operations including inventory management, financial reconciliation and team support in a high-volume environment. Held concurrently with full-time work at DIRTT and full-time studies.',
    glance: {
      duration: '7+ years',
      scope: 'Retail ops',
      overlap: 'Held with DIRTT',
    },
    responsibilities: [
      'Managed customer transactions and resolved complex service issues',
      'Maintained inventory systems and coordinated stock replenishment',
      'Trained and supervised new employees on company procedures',
      'Held this role concurrently with full-time work at DIRTT and full-time studies',
    ],
    stack: ['Inventory Mgmt', 'Leadership', 'Conflict Resolution', 'Financial Rec.'],
  },
];

export interface Study {
  id: string;
  institution: string;
  /** Short form for the resume. */
  credential: string;
  /** Longer form used on the site. */
  degree: string;
  period: string;
  status: 'in-progress' | 'paused' | 'completed';
  description: string;
  focus: string;
  courses: string[];
  stats: Record<string, string>;
}

export const education: Study[] = [
  {
    id: 'EDU-MRU',
    institution: 'Mount Royal University',
    credential: 'Bachelor of Computer Information Systems (BCIS)',
    degree: 'Bachelor of Computer Information Systems (BCIS)',
    period: '2024 – 2026 · paused',
    status: 'paused',
    description:
      'Computer Information Systems — the intersection of business systems and software engineering. Paused in 2026 to work full-time.',
    focus: 'Software development, databases, networking and security',
    courses: [
      'Data Structures & Algorithms',
      'Database Systems',
      'Software Engineering',
      'Network Security',
      'System Analysis',
      'Web Development',
    ],
    stats: { status: 'Paused for work', level: 'Undergrad' },
  },
  {
    id: 'EDU-SAIT',
    institution: 'SAIT',
    credential: 'Diploma, IT Software Development',
    degree: 'IT Software Development (Diploma)',
    period: '2020 – 2023',
    status: 'completed',
    description:
      'Polytechnic training in full-stack development, database architecture and application deployment.',
    focus: 'Java, relational databases, Agile',
    courses: [
      'Java Programming',
      'Full Stack Web',
      'Database (MySQL)',
      'Software QA',
      'Mobile App Dev',
      'Project Mgmt',
    ],
    stats: { gpa: '3.7', credits: 'Diploma', level: 'Honors' },
  },
];

export interface Certification {
  name: string;
  issuer?: string;
  status?: string;
}

export const certifications: Certification[] = [
  { name: 'AWS Certified Cloud Practitioner' },
  { name: 'Linux Essentials', issuer: 'LPI', status: 'In Progress' },
  { name: 'Docker for Beginners', issuer: 'Coursera', status: 'Course' },
  { name: 'CI/CD Pipelines with Jenkins', issuer: 'LinkedIn Learning', status: 'Course' },
  { name: 'First Aid Certification', status: '2023' },
];

export const profile = {
  name: 'Salman Ahmad',
  headline: 'Founder & Principal Engineer · Software Developer',
  subhead: 'Linux · ZFS · Docker · Networking · Python · TypeScript',
  location: 'Calgary, AB',
  email: 's.ahmad0147@gmail.com',
  phone: '+1-587-500-1477',
  site: 'portfolio.ahmxd.net',
  github: 'github.com/InfamousMorningstar',
  linkedin: 'linkedin.com/in/salman-ahmad-6788811b6',
  summary:
    'Founder and principal engineer of AHMXD Technologies, an independent web and IT practice in Calgary, currently also handling SEO, GEO (AI search optimization), Zoho CRM administration and workflow automation at ABM and Edison College. IT Software Development diploma (SAIT, 2023), completing a Bachelor of Computer Information Systems (BCIS) at Mount Royal University, with two paid client platforms delivered end to end as sole developer. Self-taught across the infrastructure side: I run a 38-container self-hosted environment on ~109 TiB of dual-parity ZFS (including the drive enclosure, which I fabricated myself) and document its architecture, trade-offs and failures rather than only its successes. Looking for a junior software developer, junior systems administrator or technical SEO/GEO role.',
};
