import type { Metadata } from 'next';
import Link from 'next/link';

import { caseStudies } from '@/content/case-studies';
import { otherProjects } from '@/content/projects';
import { incidentsFor } from '@/content/incidents';
import { TierBadge } from '@/components/ui/TierBadge';
import { SITE_URL, sharedOpenGraph, sharedTwitter } from '@/app/shared-metadata';

const title = 'Systems — Salman Ahmad';
const description =
  'Engineering case studies: architecture, decisions, trade-offs, incidents and measurements from systems I actually operate.';
const url = `${SITE_URL}/work/`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...sharedOpenGraph, type: 'website', url, title, description },
  twitter: { ...sharedTwitter, title, description },
};

export default function WorkIndexPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-accent hover:text-accent2 transition-colors font-mono text-sm mb-10"
        >
          <span aria-hidden>&larr;</span> Back to Portfolio
        </Link>

        <header className="mb-16">
          <div className="font-mono text-xs text-accent tracking-widest mb-3">SYSTEMS</div>
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-foreground mb-6">
            ENGINEERING
            <br />
            <span className="text-muted-soft">CASE STUDIES</span>
          </h1>
          <p className="text-lg text-muted max-w-2xl leading-relaxed">
            Architecture, the decisions behind it, what those decisions cost, and what has broken.
            Every number here came off a running machine or is labelled as theoretical.
          </p>
        </header>

        <div className="space-y-6">
          {caseStudies.map((study) => {
            const count = incidentsFor(study.slug).length;
            return (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className="group block border border-border-subtle rounded-2xl p-8 bg-surface-card/30 hover:border-accent/40 transition-colors"
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <TierBadge tier={study.tier} />
                  <span className="font-mono text-xs text-muted">{study.period}</span>
                  {count > 0 && (
                    <span className="font-mono text-xs text-muted-soft ml-auto">
                      {count} incident{count === 1 ? '' : 's'} documented
                    </span>
                  )}
                </div>

                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-3 group-hover:text-accent transition-colors">
                  {study.title.toUpperCase()}
                </h2>

                <p className="text-muted text-lg leading-relaxed mb-5">{study.summary}</p>

                <div className="flex flex-wrap gap-2">
                  {study.stack.slice(0, 6).map((s) => (
                    <span
                      key={s.name}
                      className="font-mono text-xs px-2.5 py-1 rounded border border-border-subtle text-muted-soft"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Projects that are not in Selected Works on the homepage. Listed here
            so trimming the homepage to the strongest client work hides nothing. */}
        {otherProjects.length > 0 && (
          <section className="mt-24" aria-labelledby="other-projects">
            <div className="font-mono text-xs text-accent tracking-widest mb-3">OTHER PROJECTS</div>
            <h2
              id="other-projects"
              className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-4"
            >
              Lab and side projects
            </h2>
            <p className="text-muted max-w-2xl leading-relaxed mb-8">
              Smaller projects built to learn, labelled that way. Client builds are in{' '}
              <Link
                href="/#projects"
                className="text-accent underline underline-offset-4 hover:text-accent2 transition-colors"
              >
                Selected Works
              </Link>{' '}
              on the home page.
            </p>
            <ul className="space-y-4">
              {otherProjects.map((project) => (
                <li
                  key={project.slug}
                  className="border border-border-subtle rounded-2xl p-6 md:p-8 bg-surface-card/30"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <TierBadge tier={project.tier} />
                    <span className="font-mono text-xs text-muted">{project.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-2.5 py-1 rounded border border-border-subtle text-muted-soft"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-6 font-mono text-sm">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent2 transition-colors"
                      >
                        Source <span aria-hidden>&rarr;</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent2 transition-colors"
                      >
                        Live demo <span aria-hidden>&rarr;</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
