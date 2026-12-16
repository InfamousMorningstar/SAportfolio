'use client';

import { motion } from 'framer-motion';
import { FaCode, FaUniversity, FaMapMarkerAlt } from 'react-icons/fa';
import { AHMXD_SITE, ABM_SITE, EDISON_SITE, ALIVIO_SITE } from '@/content/career';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 relative transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-8xl font-black mb-8 text-foreground tracking-tighter">
            ABOUT <span className="text-muted-soft">ME</span>
          </h2>
          <div className="h-[1px] w-full bg-divider" />
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-[minmax(390px,auto)_minmax(390px,auto)] gap-6">
          
          {/* 1. Main Bio (Large, Top Left) */}
          <motion.div 
            className="md:col-span-2 row-span-1 bg-surface-card/30 backdrop-blur-xl border border-border-subtle rounded-3xl p-6 md:p-12 relative overflow-hidden group shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
             <div className="absolute top-0 right-0 p-32 bg-accent/5 blur-[100px] rounded-full pointer-events-none" />
             
             <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                The Narrative
             </h3>
             <div className="space-y-6 text-lg xl:text-xl text-muted leading-relaxed font-light">
                <p>
                  I’m the founder and principal engineer of <a href={AHMXD_SITE} target="_blank" rel="noopener noreferrer" className="text-accent font-medium hover:text-accent2 transition-colors">AHMXD Technologies</a>, an independent web and IT practice based in Calgary. I hold an <span className="text-accent font-medium">IT Software Development diploma from SAIT</span> and have pursued further studies in <span className="text-accent2 font-medium">Computer Information Systems</span> at Mount Royal University.
                </p>
                <p>
                  At <a href={ABM_SITE} target="_blank" rel="noopener noreferrer" className="text-foreground font-medium underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors">ABM College</a>, <a href={EDISON_SITE} target="_blank" rel="noopener noreferrer" className="text-foreground font-medium underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors">Edison College</a> and <a href={ALIVIO_SITE} target="_blank" rel="noopener noreferrer" className="text-foreground font-medium underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors">Alivio Care</a>, I work across <span className="text-accent font-medium">web development</span>, technical SEO, answer engine optimization (AEO) and generative engine optimization (GEO). I build and maintain websites, improve search visibility and help organizations adapt to how people discover information through AI.
                </p>
                <p>
                  Outside of work, I run my own <span className="text-accent2 font-medium">self-hosted infrastructure</span>, experiment with automation and build software that solves practical problems. My background in IT support, manufacturing and customer service shapes how I approach engineering, with an emphasis on reliability, usability and solving real-world problems.
                </p>
             </div>
          </motion.div>

          {/* 2. Profile / Visual (Top Right) */}
          <motion.div 
            className="min-h-[500px] md:min-h-0 md:col-span-1 row-span-2 relative rounded-3xl overflow-hidden border border-border-subtle group"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
             {/* A real <img> rather than a CSS background, so the photo has
                 alt text and is indexable as an image of Salman Ahmad. */}
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img
               src="/images/profile-photo-1600.avif"
               alt="Portrait of Salman Ahmad"
               loading="lazy"
               decoding="async"
               className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
             
             <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-2 mb-2 text-accent text-sm font-mono uppercase tracking-wider">
                  <FaMapMarkerAlt /> Calgary, AB
                </div>
                <h3 className="text-3xl font-bold text-foreground leading-none">
                  Salman Ahmad
                </h3>
                <p className="text-muted mt-2">Founder &amp; Principal Engineer</p>
             </div>
          </motion.div>

          {/* 3. Stats / Quick Info (Bottom Left) */}
          <motion.div 
            className="md:col-span-1 row-span-1 bg-surface-card/30 backdrop-blur-xl border border-border-subtle rounded-3xl p-6 md:p-8 flex flex-col justify-between group overflow-hidden shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
             <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] group-hover:bg-secondary/20 transition-colors" />
             
             <h3 className="text-xl font-bold text-foreground mb-8 flex items-center gap-2">
               <FaUniversity className="text-secondary" />
               Education
             </h3>
             
             <div className="space-y-6">
                <div>
                   <div className="text-base font-bold text-foreground">Southern Alberta Institute of Technology (SAIT)</div>
                   <div className="text-sm text-muted">IT Software Development (Diploma)</div>
                </div>
                <div>
                   <div className="text-xl font-bold text-foreground">Mount Royal University</div>
                   <div className="text-sm text-muted">BCIS (Paused for work)</div>
                </div>
             </div>
          </motion.div>

          {/* 4. Tech Stack Glitch (Bottom Middle) */}
          <motion.div 
             className="md:col-span-1 row-span-1 bg-surface-strong/30 backdrop-blur-xl border border-border-subtle rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-inner"
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.3 }}
          >
             <div className="absolute inset-0 grid grid-cols-6 gap-2 opacity-10 transform -rotate-12 scale-150 pointer-events-none">
                {Array.from({ length: 24 }).map((_, i) => (
                   <div key={i} className="bg-foreground/20 w-full h-8 rounded-full" />
                ))}
             </div>

             <h3 className="text-xl font-bold text-foreground mb-6 relative z-10 flex items-center gap-2">
                <FaCode className="text-accent" />
                Capabilities
             </h3>

             {/* A quick scan of what I do. Each has an entry — with provenance
                 and a link to the work that proves it — in the Capabilities
                 section, which "See the evidence" points to. */}
             <div className="relative z-10 flex flex-wrap gap-2 mb-6">
                {[
                   'Linux & ZFS',
                   'Docker',
                   'Networking',
                   'Full-stack web',
                   'Python & TypeScript',
                   'Incident response',
                   'Backup & recovery',
                   'WordPress',
                   'Technical SEO',
                   'AEO & GEO',
                   'Zoho CRM',
                   'Automation',
                ].map((capability) => (
                   <span key={capability} className="px-3 py-1.5 text-xs font-medium text-foreground bg-background border border-border-subtle rounded-lg shadow-sm">
                      {capability}
                   </span>
                ))}
            </div>

            <a href="#skills" className="relative z-10 font-mono text-xs text-accent hover:text-accent2 transition-colors">
               See the evidence &rarr;
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
