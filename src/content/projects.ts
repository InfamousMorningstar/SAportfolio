import type { Tier } from './types';
import { AHMXD_SITE } from './career';

/*
 * Project data, lifted out of the Projects component so the resume can read it
 * too. Add a project here and it appears in the horizontal pan on the homepage
 * *and* in the generated resume, with the same tier label in both places.
 *
 * Order matters: it is the order of the homepage cards and of the resume.
 * Paid client builds lead, then the practice, then lab work.
 *
 * `resumeBullets` exist because a card and a resume entry want different
 * things: the card sells, the bullets state what was built. Where they are
 * absent the resume falls back to the description.
 */

export interface Project {
  id: number;
  slug: string;
  title: string;
  shot: string;
  category: string;
  tier: Tier;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  /** Internal link to a full case study, when one exists. */
  caseStudy: string;
  /** Tailwind gradient pair, used for card theming. */
  gradient: string;
  /** Included in the generated resume when present. */
  resumeBullets?: string[];
  /** Excluded from the resume when false. */
  onResume: boolean;
  /**
   * Shown in Selected Works on the homepage. Everything else is listed under
   * "Other projects" on /work, so nothing is hidden, only ordered.
   */
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 2,
    slug: 'inter-freight',
    title: 'Inter-Freight Auto',
    shot: '/works/interfreight.webp',
    category: 'Dealership Platform',
    tier: 'client',
    description:
      'A paid engagement for an automotive business. I built a mockup, took it through client sign-off, then delivered the whole platform solo — inventory management, inquiry tracking, CARFAX integration and a secure admin dashboard.',
    tech: ['Next.js 15', 'Supabase', 'PostgreSQL', 'Zod'],
    github: '',
    demo: 'https://interfreightautosales.ca',
    caseStudy: '',
    gradient: 'from-orange-500 to-red-600',
    resumeBullets: [
      'Paid client engagement. Scoped the build with the owner, produced a mockup for sign-off, then delivered the platform end to end as sole developer.',
      'Built on Next.js 15 and Supabase with a secure internal dashboard for inventory management and Zod for runtime schema validation.',
      'Replaced a manual inquiry process with structured lead tracking and CARFAX report integration, giving the business one place to manage listings and enquiries.',
    ],
    onResume: true,
    featured: true,
  },
  {
    id: 6,
    slug: 'pearls-haven',
    title: "Pearl's Haven",
    shot: '/works/pearlshaven.webp',
    category: 'Licensed Dayhome',
    tier: 'client',
    description:
      'A paid build for a licensed home dayhome. Mockup, client sign-off, then the whole site solo — a single-page tour of the space with a photo gallery, daily rhythm and a booking form. Plus a round of changes after sign-off, which is how client work actually goes.',
    tech: ['Next.js 16', 'React 19', 'Tailwind v4', 'Framer Motion'],
    github: 'https://github.com/InfamousMorningstar/Pearl-s-Haven',
    demo: 'https://pearlshaven.ca',
    caseStudy: '',
    gradient: 'from-rose-400 to-amber-400',
    resumeBullets: [
      'Paid client engagement. Produced a mockup, took it through sign-off with the owner, then built and shipped the site solo — including a further round of changes requested after sign-off.',
      'Single-page marketing site for a licensed childcare provider: programmes, daily schedule, photo gallery with lightbox, and an enquiry form.',
      'Built with accessibility in mind — skip-to-content link, descriptive alt text across the gallery, and properly labelled form fields.',
    ],
    onResume: true,
    featured: true,
  },
  {
    id: 3,
    slug: 'cdn-dayz',
    title: 'CDN DayZ',
    shot: '/works/cdndayz.webp',
    category: 'Community Platform',
    tier: 'client',
    description:
      'Production DayZ community platform with live server status, launcher-verified mod inventories, news ingestion, and a searchable diagnostics hub for error codes. CDN_Captain is the support bot built for the same community.',
    tech: ['Next.js 15', 'TypeScript', 'Tailwind', 'GameDig'],
    github: '',
    demo: 'https://cdndayz.com',
    caseStudy: '/work/cdn-captain',
    gradient: 'from-emerald-500 to-teal-500',
    resumeBullets: [
      'Paid client engagement. Community platform with live server status via GameDig, launcher-verified mod inventories, news ingestion and a searchable error-code diagnostics hub.',
      'Also built and self-host CDN_Captain, the retrieval-first support bot serving the same community.',
    ],
    onResume: true,
    featured: true,
  },
  {
    id: 7,
    slug: 'ahmxd',
    title: 'AHMXD Technologies',
    shot: '/works/ahmxd.webp',
    category: 'Independent Practice',
    tier: 'production',
    description:
      'My own web and IT practice, and the site that fronts it. Services, pricing and a six-stage engagement model are all stated up front rather than hidden behind a contact form — scope, mockup, sign-off, build, launch, support.',
    tech: ['Next.js 16', 'TypeScript', 'Tailwind', 'Vercel'],
    github: '',
    demo: AHMXD_SITE,
    caseStudy: '',
    gradient: 'from-violet-500 to-indigo-600',
    resumeBullets: [
      'Founded an independent web and IT practice in Calgary — defined the services, pricing and a six-stage engagement model, and do the engineering myself.',
      'Designed and shipped its public site: transparent pricing, a stated process, and an offering spanning sites, web applications, hosting and office IT.',
    ],
    onResume: true,
    featured: true,
  },
  {
    id: 5,
    slug: 'runornope',
    title: 'VOIDLENS (formerly RunOrNope)',
    shot: '/works/runornope.webp',
    category: 'Security Tooling · In progress',
    tier: 'lab',
    description:
      'Work in progress: a Windows static analyzer that explains what an untrusted executable appears capable of, without ever running or uploading it. Fail-closed isolation core and PE/CLR analysis that cites exact imports, strings, and IL as evidence.',
    tech: ['C#', '.NET', 'Static Analysis', 'Windows'],
    github: 'https://github.com/InfamousMorningstar/VOIDLENS',
    demo: '',
    caseStudy: '',
    gradient: 'from-zinc-400 to-red-600',
    resumeBullets: [
      'In progress: Windows static analyzer that reports what an untrusted executable appears capable of without executing or uploading it.',
      'PE/CLR parsing that cites exact imports, strings and IL as evidence, behind a fail-closed isolation core.',
    ],
    onResume: true,
    featured: false,
  },
  {
    id: 1,
    slug: 'starlight',
    title: 'Starlight Tours',
    shot: '/works/starlight.webp',
    category: 'Interactive Education',
    tier: 'lab',
    description:
      'An immersive educational platform documenting cases of systemic racism, built around archival research. Features WebGL animation and interactive timelines.',
    tech: ['React 19', 'Three.js', 'WebGL', 'Vite'],
    github: 'https://github.com/InfamousMorningstar/starlight',
    demo: 'https://starlight-eight-ruby.vercel.app/',
    caseStudy: '',
    gradient: 'from-blue-600 to-cyan-500',
    resumeBullets: [
      'Built an interactive 3D educational experience with Three.js and React Three Fiber.',
      'Optimised WebGL rendering of particle systems and timelines for consumer hardware.',
    ],
    onResume: true,
    featured: false,
  },
  {
    id: 4,
    slug: 'nitor',
    title: 'Nitor',
    shot: '/works/nitor.webp',
    category: 'Product Design',
    tier: 'lab',
    description:
      'A desktop-first habit tracker with a forgiving streak model — no streak anxiety — and insights that explain why you succeed, not just whether. Supabase auth, row-level-secured persistence, and a GSAP scroll story.',
    tech: ['Next.js 16', 'Supabase', 'GSAP', 'Zustand'],
    github: 'https://github.com/InfamousMorningstar/Nitor',
    demo: 'https://nitor-peach.vercel.app',
    caseStudy: '',
    gradient: 'from-amber-400 to-yellow-600',
    onResume: false,
    featured: false,
  },
];

export const resumeProjects = projects.filter((p) => p.onResume);
export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
