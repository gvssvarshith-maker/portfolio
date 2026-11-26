import React from 'react';
import { certifications } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';
import { 
  Award, 
  ExternalLink, 
  Cloud, 
  ShieldCheck, 
  FileCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>// 05. OFFICIAL ACCREDITATIONS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                INDUSTRY <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600">CERTIFICATIONS</span>
              </h2>
            </div>
            <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>THIRD-PARTY CREDENTIAL VERIFICATION</span>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, idx) => (
            <ScrollReveal key={idx} delay={idx * 150} direction="up">
              <div
                className="bento-card p-6 sm:p-8 flex flex-col justify-between h-full relative group hover:border-neutral-600 transition-all duration-300"
              >
                {/* Holographic Verification Badge Corner */}
                <div className="absolute top-3 right-3 text-[9px] font-mono text-neutral-600 group-hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <span>[ VERIFIED_ID ]</span>
                </div>

                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-md">
                      {idx === 0 ? (
                        <Cloud className="w-6 h-6 text-amber-400 animate-pulse" />
                      ) : (
                        <FileCheck className="w-6 h-6 text-neutral-300 dark:text-neutral-300 light:text-neutral-800" />
                      )}
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 flex items-center gap-1.5 mr-16">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      VERIFIED // {cert.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold uppercase text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-1 group-hover:text-amber-400 dark:group-hover:text-amber-300 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-xs font-mono text-neutral-400 mb-4">{cert.issuer}</p>

                  <p className="text-xs text-neutral-300 dark:text-neutral-300 light:text-neutral-700 leading-relaxed mb-6">
                    {cert.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] font-mono uppercase text-neutral-500 font-bold block">
                      Assessed Competencies:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {cert.skillsCovered.map((skill, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2 text-xs text-neutral-400 group-hover:text-neutral-300 transition-colors">
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-500 group-hover:text-emerald-400 transition-colors shrink-0" />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-neutral-500">
                    {idx === 0 ? 'CREDLY BADGE ID: f0e32d95' : 'ACADEMIC REPOSITORY'}
                  </span>

                  <a
                    href={cert.credlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-3.5 py-2 rounded-lg bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 hover:scale-[1.03] active:scale-[0.98] transition-all shadow-md group/btn"
                  >
                    <span>Verify Authenticity</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
