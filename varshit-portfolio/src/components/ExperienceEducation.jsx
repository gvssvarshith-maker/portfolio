import React from 'react';
import { educationList, leadershipAndActivities } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';
import { 
  GraduationCap, 
  Users, 
  MapPin, 
  Calendar, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function ExperienceEducation() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>// 06. ACADEMICS & LEADERSHIP</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                TIMELINE & <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600">COMMUNITY</span>
              </h2>
            </div>
            <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>KALASALINGAM UNIVERSITY &bull; CSI CLUB</span>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Column */}
          <div className="space-y-4">
            <ScrollReveal delay={100}>
              <div className="text-xs font-mono uppercase text-neutral-400 tracking-wider mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                <span>Academic Progression</span>
              </div>
            </ScrollReveal>

            {educationList.map((edu, idx) => (
              <ScrollReveal key={idx} delay={idx * 140} direction="up">
                <div
                  className="bento-card p-6 relative group hover:border-neutral-600 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="text-sm font-bold uppercase text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:text-cyan-400 transition-colors">
                      {edu.degree}
                    </h3>
                    <span className="text-xs font-mono font-bold text-neutral-200 dark:text-neutral-200 light:text-neutral-800 px-2 py-0.5 rounded bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-200 border border-neutral-800 w-fit">
                      {edu.score}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-300 dark:text-neutral-300 light:text-neutral-700 font-medium mb-2">
                    {edu.institution}
                  </p>

                  <div className="flex items-center gap-4 text-[10px] font-mono text-neutral-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-neutral-500" />
                      {edu.duration}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-neutral-500" />
                      {edu.location}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {edu.highlights}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Leadership & Activities */}
          <div className="space-y-4">
            <ScrollReveal delay={150}>
              <div className="text-xs font-mono uppercase text-neutral-400 tracking-wider mb-2 flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <span>Extracurricular & Leadership</span>
              </div>
            </ScrollReveal>

            {leadershipAndActivities.map((act, idx) => (
              <ScrollReveal key={idx} delay={idx * 140 + 100} direction="up">
                <div
                  className="bento-card p-6 relative group hover:border-neutral-600 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-bold uppercase text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:text-emerald-400 transition-colors">
                      {act.role}
                    </h3>
                    <span className="text-[10px] font-mono text-neutral-400">
                      {act.period}
                    </span>
                  </div>

                  <p className="text-xs font-mono text-neutral-400 mb-3">
                    {act.organization}
                  </p>

                  <p className="text-xs text-neutral-300 dark:text-neutral-300 light:text-neutral-700 leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}

            {/* Core Collaborative Qualities */}
            <ScrollReveal delay={300}>
              <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 text-xs text-neutral-400 grid grid-cols-2 gap-2 font-mono">
                <div className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Team Coordination</span>
                </div>
                <div className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Hackathon Sprints</span>
                </div>
                <div className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Agile Problem Solving</span>
                </div>
                <div className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Sports Teamwork</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
