import { profile, roles, education, certifications } from '@/content/career';
import { resumeProjects } from '@/content/projects';
import { skillDomains } from '@/content/skills';
import { caseStudies } from '@/content/case-studies';
import { incidents } from '@/content/incidents';

/*
 * /resume.txt: the same resume as /resume, as plain text.
 *
 * Built at export time from the same content model, so it cannot drift from
 * the HTML version (or carry claims the content files no longer make). It is
 * for applicant-tracking systems and paste-your-resume form fields: one
 * column, no icons, no layout for a parser to misread. Experience comes first
 * because that is where ATS parsers look for it.
 */

export const dynamic = 'force-static';

const heading = (title: string) => ['', title.toUpperCase(), '-'.repeat(title.length)];
const bare = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

export function GET() {
  const out: string[] = [
    profile.name,
    profile.headline,
    // Phone left out on purpose: whether it stays public at all is an open
    // question for the owner, and a plain-text file is the easiest page to scrape.
    [profile.location, profile.email].join(' | '),
    [profile.site, profile.github, profile.linkedin].join(' | '),
    ...heading('Summary'),
    profile.summary,
  ];

  out.push(...heading('Experience'));
  for (const role of roles) {
    out.push('', `${role.title}, ${role.company} (${role.location})`, role.period);
    out.push(...role.responsibilities.map((r) => `- ${r}`));
  }

  const flagship = caseStudies.find((c) => c.slug === 'centauri');
  if (flagship) {
    out.push(...heading('Infrastructure'));
    out.push(
      `${flagship.title}: self-hosted infrastructure lab (${flagship.period})`,
      `${profile.site}/work/${flagship.slug}`,
      `- ${flagship.summary}`,
    );
    for (const d of flagship.decisions?.slice(0, 2) ?? []) {
      out.push(`- ${d.chose}. ${d.reasoning.split('. ')[0]}.`);
    }
    for (const inc of incidents.filter((i) => i.system === flagship.slug)) {
      out.push(`- ${inc.rootCause.split('.')[0]}. ${inc.lesson.split('. ')[0]}.`);
    }
    for (const m of flagship.performance?.slice(0, 2) ?? []) {
      out.push(`- ${m.metric}: ${m.value}.`);
    }
  }

  out.push(...heading('Projects'));
  for (const project of resumeProjects) {
    out.push(
      '',
      project.demo ? `${project.title} (${bare(project.demo)})` : project.title,
      `Tech: ${project.tech.join(', ')}`,
    );
    out.push(...(project.resumeBullets ?? [project.description]).map((b) => `- ${b}`));
  }

  out.push(...heading('Education'));
  for (const study of education) {
    out.push('', `${study.credential}, ${study.institution}`, study.period);
  }

  out.push(...heading('Skills'));
  for (const domain of skillDomains) {
    const solid = domain.skills.filter((s) => s.tier !== 'learning');
    if (solid.length > 0) out.push(`${domain.label}: ${solid.map((s) => s.name).join(', ')}`);
  }
  const learning = skillDomains.flatMap((d) => d.skills).filter((s) => s.tier === 'learning');
  if (learning.length > 0) out.push(`Currently learning: ${learning.map((s) => s.name).join(', ')}`);

  out.push(...heading('Certifications'));
  out.push(...certifications.map((c) => `- ${[c.name, c.issuer, c.status].filter(Boolean).join(', ')}`));

  return new Response(`${out.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
