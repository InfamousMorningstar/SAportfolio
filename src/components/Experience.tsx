'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBriefcase, FaTerminal, FaExternalLinkAlt } from 'react-icons/fa';
import { roles, type Role } from '@/content/career';

// Rendered from the shared career data so the site and /resume cannot drift.
const experiences = roles;

/** Turns each `companyLinks` label found in the company name into a link. */
function linkCompany(company: string, links: Role['companyLinks']) {
  if (!links?.length) return company;
  const pattern = new RegExp(`(${links.map((l) => l.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`);
  return company.split(pattern).map((part, i) => {
    const link = links.find((l) => l.label === part);
    if (!link) return part;
    return (
      <a
        key={i}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 underline decoration-accent/40 underline-offset-4 hover:text-accent2 hover:decoration-accent2 transition-colors"
      >
        {part}
        <FaExternalLinkAlt className="text-[10px]" aria-hidden />
      </a>
    );
  });
}


// ----------------------------------------------------------------------
// COMPONENTS
// ----------------------------------------------------------------------

/** "SEO · GEO · CRM" -> ["SEO", "GEO", "CRM"]; a plain phrase stays whole. */
const splitValue = (value: string) => value.split(/\s*·\s*/).filter(Boolean);
const labelFor = (key: string) => {
  const s = key.replace(/_/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/**
 * The role's quick facts and toolset as one instrument-style readout.
 *
 * Glance values are short phrases, not numbers, so they read as label/value
 * rows rather than oversized stat tiles (which wrapped "Held with AHMXD" onto
 * two lines). The one piece of motion is the slow edge light, which the global
 * reduced-motion rule stops.
 */
function RoleReadout({ role }: { role: Role }) {
  const current = role.period.endsWith('Present');
  return (
    <div className="readout-edge rounded-2xl p-px self-start md:sticky md:top-28">
      <div className="rounded-[calc(1rem-1px)] bg-surface-card/90 backdrop-blur-xl overflow-hidden">
        {/* Signal line: the role code from the HUD vocabulary, plus status. */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-border-subtle bg-surface-strong/50">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
            <span
              aria-hidden
              className={`h-1.5 w-1.5 rounded-full ${current ? 'bg-accent2 shadow-[0_0_8px_rgb(var(--accent2))]' : 'bg-muted'}`}
            />
            {role.roleCode}
          </span>
          <span className="font-mono text-[11px] text-muted">{current ? 'Active' : 'Archived'}</span>
        </div>

        <h4 className="sr-only">At a glance</h4>
        <dl className="divide-y divide-border-subtle">
          {Object.entries(role.glance).map(([key, value], i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-[4.25rem_1fr] sm:grid-cols-[5.5rem_1fr] items-baseline gap-3 sm:gap-4 px-5 py-3.5"
            >
              <dt className="text-xs text-muted">{labelFor(key)}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[15px] font-semibold text-foreground leading-snug">
                {/* The slash trails its item so a wrapped line never starts with one. */}
                {splitValue(value).map((part, j, parts) => (
                  <span key={part} className="inline-flex items-baseline gap-2 whitespace-nowrap">
                    {part}
                    {j < parts.length - 1 && <span aria-hidden className="text-accent/60 font-normal">/</span>}
                  </span>
                ))}
              </dd>
            </motion.div>
          ))}
        </dl>

        <div className="border-t border-border-subtle px-5 pt-4 pb-5">
          <h4 className="text-xs text-muted mb-3">Tools &amp; methods</h4>
          <ul className="flex flex-wrap gap-2">
            {role.stack.map((tech) => (
              <li
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-strong/60 px-3 py-1 text-xs font-medium text-text-soft transition-colors hover:border-accent/50 hover:text-foreground"
              >
                <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const [selectedId, setSelectedId] = useState(experiences[0].id);
  const containerRef = useRef(null);
  
  const selectedExp = experiences.find(e => e.id === selectedId) || experiences[0];

  return (
    <section id="experience" ref={containerRef} className="py-32 relative overflow-clip transition-colors duration-500">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] text-9xl font-black text-foreground opacity-5 select-none">
          EXP
        </div>
        <div className="absolute bottom-[10%] right-[5%] text-[10rem] font-black text-foreground opacity-5 select-none">
          LOGS
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-border-strong pb-8">
          <div>
            <h2 className="text-4xl md:text-8xl font-black tracking-tighter text-foreground mb-8">
              EXPERIENCE
            </h2>
            <div className="flex items-center gap-3 text-accent font-mono text-sm">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              CAREER_DB
              <span className="text-muted-foreground">{'// Calgary, AB'}</span>
            </div>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-xs text-muted-foreground font-mono mb-1">RECORDS</div>
            <div className="text-2xl font-bold font-mono text-accent">{experiences.length.toString().padStart(2, '0')}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: SELECTION LIST */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {experiences.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                aria-pressed={selectedId === exp.id}
                className={`relative group w-full text-left p-6 transition-all duration-300 border-l-2 ${
                  selectedId === exp.id 
                    ? 'bg-surface-strong border-accent' 
                    : 'bg-transparent border-border-subtle hover:bg-surface-strong hover:border-text-muted'
                }`}
              >
                {/* Active Indicator */}
                {selectedId === exp.id && (
                  <motion.div 
                    layoutId="active-glow"
                    className="absolute inset-0 bg-accent/5 z-0"
                    transition={{ duration: 0.3 }}
                  />
                )}

                {/* DOM order is company, title, then dates, so anything that reads the
                    page as text (ATS parsers, screen readers, search snippets, AI
                    summaries) attaches each date to its own role. With the dates first,
                    flattened text put every date after the previous job's title.
                    `order-first` keeps the date badge on top visually. */}
                <div className="relative z-10 flex flex-col">
                  <h3 className={`text-xl font-bold mb-1 transition-colors ${
                    selectedId === exp.id ? 'text-foreground' : 'text-muted group-hover:text-foreground'
                  }`}>
                    {exp.company}
                  </h3>
                  <p className="text-sm text-muted font-mono">{exp.title}</p>
                  <div className="order-first flex justify-between items-start mb-2">
                    <span className={`font-mono text-xs px-2 py-1 rounded border ${
                       selectedId === exp.id 
                       ? 'text-accent border-accent/30 bg-accent/10' 
                       : 'text-muted border-border-subtle'
                    }`}>
                      {exp.period}
                    </span>
                    <FaTerminal aria-hidden className={`text-xs ${selectedId === exp.id ? 'text-accent' : 'text-muted'}`} />
                  </div>
                </div>
              </button>
            ))}

            {/* Decor box */}
            <div className="mt-8 p-6 border border-dashed border-border-subtle rounded-lg bg-surface-strong font-mono text-xs text-muted">
              <p className="mb-2">{`> SCANNING_HISTORY...`}</p>
              <p>{`> FOUND ${experiences.length} RECORDS`}</p>
            </div>
          </div>

          {/* RIGHT COLUMN: DETAILS PANE */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-surface-card/30 backdrop-blur-xl border border-border-subtle p-6 md:p-10 rounded-xl relative overflow-clip shadow-lg"
              >
                 {/* ID Watermark */}
                 <div className="absolute -top-6 -right-6 text-9xl font-black text-foreground/[0.04] select-none pointer-events-none">
                  {selectedExp.id}
                 </div>

                 <div className="relative z-10">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                      <div>
                        <h3 className="text-3xl font-bold text-foreground mb-2">{selectedExp.title}</h3>
                        <div className="flex items-center gap-2 text-accent text-lg">
                          <FaBriefcase />
                          <span>{linkCompany(selectedExp.company, selectedExp.companyLinks)}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                         <span className="font-mono text-sm text-foreground">{selectedExp.period}</span>
                         <span className="font-mono text-sm text-muted">{selectedExp.location}</span>
                         {/* Only a current role gets the live, pulsing badge. */}
                         {selectedExp.period.endsWith('Present') ? (
                           <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" aria-hidden />
                              {selectedExp.type.toUpperCase()}
                           </span>
                         ) : (
                           <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-strong text-muted text-xs font-bold border border-border-subtle">
                              {selectedExp.type.toUpperCase()} · ENDED
                           </span>
                         )}
                      </div>
                    </div>

                    <div className="h-px w-full bg-gradient-to-r from-accent/50 to-transparent mb-8" />

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-8">
                        <div>
                          <h4 className="text-sm font-bold text-muted mb-4 uppercase tracking-wider flex items-center gap-2">
                             <span className="w-4 h-px bg-accent" /> Mission Brief
                          </h4>
                          <p className="text-text-soft leading-relaxed mb-6">
                            {selectedExp.description}
                          </p>
                          
                          <div className="space-y-4">
                            {selectedExp.responsibilities.map((item, i) => (
                              <div key={i} className="flex gap-3 text-sm text-text-muted">
                                <span className="text-accent mt-1">▹</span>
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Stats / Metrics Side */}
                        <RoleReadout role={selectedExp} />
                    </div>
                 </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
