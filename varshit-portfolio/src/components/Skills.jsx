import React from 'react';
import { skillCategories } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';
import { 
  Terminal, 
  Cpu, 
  Code2, 
  Cloud, 
  Brain, 
  Zap, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function Skills() {
  const getIcon = (name) => {
    switch (name) {
      case 'Brain':
        return <Brain className="w-4 h-4" />;
      case 'Code2':
        return <Code2 className="w-4 h-4" />;
      case 'Cloud':
        return <Cloud className="w-4 h-4" />;
      default:
        return <Cpu className="w-4 h-4" />;
    }
  };

  const getSkillPercent = (skillName, level) => {
    if (skillName.includes('Python') || skillName.includes('Groq') || skillName.includes('Computer Vision')) return 94;
    if (skillName.includes('AWS') || skillName.includes('Cloud')) return 90;
    if (skillName.includes('Java') || skillName.includes('React') || skillName.includes('FastAPI')) return 88;
    if (level && level.toLowerCase().includes('adv')) return 92;
    return 85;
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with ScrollReveal */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>// 04. CAPABILITY MATRIX</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                TECHNICAL <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600">PROFICIENCY</span>
              </h2>
            </div>
            <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>RAPID PROTOTYPING &bull; VIBE CODING &bull; CLOUD VERIFIED</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Rapid Prototyping Minimalist Strip with Glow Sweep */}
        <ScrollReveal delay={100}>
          <div className="mb-8 p-4 rounded-xl border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative overflow-hidden group">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-200 border border-neutral-700/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold uppercase text-neutral-200 dark:text-neutral-200 light:text-neutral-800 flex items-center gap-1.5">
                  Execution Methodology: Rapid Prototyping & Vibe Coding
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                </span>
                <p className="text-[11px] text-neutral-400 dark:text-neutral-400 light:text-neutral-600">
                  Fast agile iteration cycles from idea to working production-grade full-stack systems.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 dark:bg-neutral-900 light:bg-white px-2.5 py-1 rounded border border-neutral-800 shrink-0 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              FAST TTM // SPRINT-READY
            </span>
          </div>
        </ScrollReveal>

        {/* 4-Column Minimalist Grid with Animated Proficiency Bars & Staggered Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((cat, idx) => (
            <ScrollReveal key={idx} delay={idx * 120} direction="up">
              <div
                className="bento-card p-6 flex flex-col justify-between h-full relative group hover:border-neutral-600 transition-all duration-300"
              >
                {/* Corner reticle */}
                <span className="absolute top-2.5 right-2.5 text-[9px] font-mono text-neutral-600 group-hover:text-cyan-400 transition-colors">
                  [ 0{idx + 1} ]
                </span>

                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 text-neutral-300 dark:text-neutral-300 light:text-neutral-800 group-hover:rotate-6 transition-transform">
                        {getIcon(cat.icon)}
                      </span>
                      <h3 className="font-mono text-xs font-bold uppercase text-neutral-200 dark:text-neutral-200 light:text-neutral-900">
                        {cat.category}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {cat.skills.map((skill, sIdx) => {
                      const percent = getSkillPercent(skill.name, skill.level);
                      return (
                        <div
                          key={sIdx}
                          className="p-3 rounded-lg bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-50 border border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200 hover:border-neutral-600 transition-all group/item"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-semibold text-neutral-200 dark:text-neutral-200 light:text-neutral-900 group-hover/item:text-cyan-400 transition-colors flex items-center gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-neutral-500 group-hover/item:bg-cyan-400 transition-colors" />
                              {skill.name}
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                              {skill.level}
                            </span>
                          </div>

                          {/* Animated Progress Bar */}
                          <div className="w-full h-1.5 rounded-full bg-neutral-800/80 dark:bg-neutral-800/80 light:bg-neutral-200 overflow-hidden mb-1.5 relative">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-neutral-400 to-neutral-100 dark:from-neutral-500 dark:to-cyan-300 group-hover/item:from-cyan-400 group-hover/item:to-white transition-all duration-500 relative"
                              style={{ width: `${percent}%` }}
                            >
                              {/* Shimmer sweep inside bar */}
                              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer-slide" />
                            </div>
                          </div>

                          <p className="text-[10px] text-neutral-400 dark:text-neutral-400 light:text-neutral-600 leading-tight">
                            {skill.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-neutral-800/60 text-[10px] font-mono text-neutral-500 flex justify-between">
                  <span>0{idx+1} CATEGORY</span>
                  <span className="group-hover:text-neutral-300 transition-colors">{cat.skills.length} ITEMS // VERIFIED</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
