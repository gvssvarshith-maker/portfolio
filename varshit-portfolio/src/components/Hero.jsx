import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import DecryptedText from './DecryptedText';
import AnimatedCounter from './AnimatedCounter';
import CosmicCoreVisual from './CosmicCoreVisual';
import { playHover, playClick } from '../services/soundFx';
import { 
  Terminal, 
  ArrowRight, 
  Bot, 
  Award, 
  Copy, 
  Check, 
  ExternalLink,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Activity,
  Radio,
  Clock,
  Navigation
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero({ onOpenPalette }) {
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { 
        timeZone: 'Asia/Kolkata', 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      }) + ' IST');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = () => {
    playClick();
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Minimalist Ticker with Live GPS Telemetry and Clock */}
        <div className="animate-drop-1 flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 text-[11px] font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-600">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-3 h-3">
              <span className="animate-radar-1 absolute w-full h-full rounded-full bg-emerald-400/40" />
              <span className="animate-radar-2 absolute w-full h-full rounded-full bg-emerald-400/30" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 relative z-10" />
            </div>
            <span className="uppercase text-neutral-200 dark:text-neutral-200 light:text-neutral-800 font-semibold tracking-wider flex items-center gap-2">
              <span>Status: Available For AI/ML & SWE Opportunities</span>
              <span className="hidden sm:inline-block px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 text-[9px] border border-emerald-500/20 font-mono">
                TELEMETRY ACTIVE
              </span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-neutral-300 dark:text-neutral-300 light:text-neutral-800">
              <Clock className="w-3 h-3 text-cyan-400 animate-pulse" />
              <span>{currentTime || '19:30:00 IST'}</span>
            </span>
            <span className="hidden md:inline hover:text-neutral-200 transition-colors">
              [GPS: 16.5062° N, 80.6480° E &bull; VIJAYAWADA]
            </span>
            <span className="hidden sm:inline hover:text-amber-400 transition-colors">
              [AWS: CERTIFIED_CCP]
            </span>
          </div>
        </div>

        {/* Hero Banner Grid: Left Typography + Right 3D Cosmic Core Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          {/* Left Column: Big Brutalist Typography */}
          <div className="lg:col-span-8 animate-drop-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 text-[11px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <DecryptedText text="COMPUTER SCIENCE // ARTIFICIAL INTELLIGENCE // MACHINE LEARNING" speed={25} />
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.95] text-neutral-100 dark:text-neutral-100 light:text-neutral-950">
              <DecryptedText text="VARSHIT" speed={45} className="mr-3" />
              <br className="hidden sm:inline" />
              <DecryptedText 
                text="GOPISETTY" 
                speed={45} 
                className="text-neutral-400 dark:text-neutral-400 light:text-neutral-500 hover:text-white dark:hover:text-white transition-colors" 
              />
            </h1>
            <p className="mt-3 text-xs sm:text-sm font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-600 tracking-wider">
              {personalInfo.name} &bull; Kalasalingam University ('27)
            </p>
          </div>

          {/* Right Column: 3D Holographic AI Singularity Core */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end animate-drop-2">
            <CosmicCoreVisual />
          </div>
        </div>

        {/* Bento Grid with 3D Magnetic Spotlight Hover & Drop-in animations */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Core Value Statement (7 cols) */}
          <div className="md:col-span-7 animate-drop-3">
            <SpotlightCard className="p-6 sm:p-8 h-full" borderBeam={true}>
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono uppercase text-neutral-400 tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    // 01. SPECIALIZATION
                  </span>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-neutral-800/80 dark:bg-neutral-800/80 light:bg-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 border border-neutral-700/50">
                    REAL-TIME AI & MLOPS
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold leading-snug tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-4">
                  Engineering <span className="underline decoration-neutral-600 underline-offset-4">sub-second voice agents</span> with Groq & Llama 3.1, plus non-invasive <span className="underline decoration-neutral-600 underline-offset-4">biomedical computer vision</span>.
                </h2>

                <p className="text-xs sm:text-sm text-neutral-400 dark:text-neutral-400 light:text-neutral-600 leading-relaxed max-w-xl">
                  Computer Science undergraduate at Kalasalingam University ('27) combining practical software engineering (Python, Java, React) with rapid prototyping and AWS cloud fundamentals.
                </p>
              </div>

              {/* Quick Action Buttons with Animated Shimmer Effects */}
              <div className="pt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#jarvis-ai"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="relative overflow-hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-mono text-xs font-bold hover:scale-[1.03] active:scale-[0.98] transition-all shadow-md group"
                >
                  {/* Subtle Shimmer Sweep */}
                  <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-shimmer-slide pointer-events-none" />
                  <Bot className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  <span>Launch JARVIS Simulator</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href="#projects"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-700 dark:border-neutral-700 light:border-neutral-300 hover:border-neutral-500 font-mono text-xs font-medium text-neutral-200 dark:text-neutral-200 light:text-neutral-800 hover:scale-[1.02] active:scale-[0.98] transition-all bg-neutral-900/30"
                >
                  <Code2 className="w-4 h-4" />
                  <span>Inspect Projects</span>
                </a>

                <button
                  onClick={handleCopy}
                  onMouseEnter={playHover}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 text-neutral-400 hover:text-white dark:hover:text-white light:hover:text-neutral-900 font-mono text-xs transition-colors hover:scale-[1.02]"
                  title="Copy direct email"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>
            </SpotlightCard>
          </div>

          {/* Card 2: Interactive Audio Waveform & Flagship Teaser (5 cols) */}
          <div className="md:col-span-5 animate-drop-3">
            <SpotlightCard className="p-6 sm:p-8 h-full relative overflow-hidden">
              {/* Subtle Cosmic Ambient Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase text-neutral-400 tracking-wider">
                    // 02. VOICE ARCHITECTURE
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ONLINE &bull; 99.8% ACC
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 mb-4 group/box relative overflow-hidden">
                  {/* Subtle HUD scanline */}
                  <div className="absolute left-0 right-0 h-px bg-cyan-400/30 animate-hud-scan pointer-events-none" />

                  <div className="flex items-center justify-center gap-1.5 h-14 mb-2">
                    {[...Array(14)].map((_, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-gradient-to-t from-neutral-500 to-neutral-200 dark:from-neutral-400 dark:to-white light:bg-neutral-800 waveform-bar"
                        style={{ animationDuration: `${0.75 + (i % 5) * 0.18}s` }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
                    <span className="flex items-center gap-1">
                      <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
                      GROQ_LLAMA_3.1
                    </span>
                    <span className="text-emerald-400 font-bold">
                      LATENCY: &lt; <AnimatedCounter target={280} duration={1200} />ms
                    </span>
                  </div>
                </div>

                <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 leading-relaxed font-mono">
                  JARVIS Voice Assistant runs sub-second speech recognition coupled with high-throughput Llama 3.1 70B/8B inference.
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200 text-xs font-mono">
                <span className="text-neutral-500">Audio Mode: Optional TTS</span>
                <a 
                  href="#jarvis-ai" 
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="text-neutral-200 dark:text-neutral-200 light:text-neutral-900 font-bold hover:underline flex items-center gap-1 group"
                >
                  <span>Test Voice</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </SpotlightCard>
          </div>

          {/* Card 3: Minimalist Architecture Code Card (5 cols) */}
          <div className="md:col-span-5 animate-drop-4">
            <SpotlightCard className="p-6 h-full relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xs font-mono uppercase text-neutral-400 tracking-wider">
                    // 03. SYSTEM_MANIFEST.PY
                  </div>
                  <span className="text-[9px] font-mono text-neutral-500 px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800">
                    UTF-8 // RUNNING
                  </span>
                </div>
                <pre className="p-3.5 rounded-xl bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300 overflow-x-auto leading-relaxed relative group">
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-60" />
{`varshit = Engineer(
  role="AI/ML & Software Dev",
  core_stack=[
    "Groq / Llama 3.1",
    "OpenCV Computer Vision",
    "Python, Java, React",
    "AWS Certified (CCP)"
  ],
  education="Kalasalingam Univ '27"
)
varshit.deploy_impact()`}
                </pre>
              </div>
              <div className="text-[10px] font-mono text-neutral-500 pt-3 flex items-center justify-between">
                <span>PYTHON &bull; JAVA &bull; REACT</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  BUILD: VERIFIED
                </span>
              </div>
            </SpotlightCard>
          </div>

          {/* Card 4: Stats & Verification Bento (7 cols) - Clean without CGPA */}
          <div className="md:col-span-7 animate-drop-4">
            <SpotlightCard className="p-6 h-full">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase text-neutral-400 tracking-wider">
                  // 04. VERIFIED METRICS
                </span>
                <span className="text-[10px] font-mono text-neutral-500">
                  AUDITED ACADEMIC & INDUSTRY DATA
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 hover:border-neutral-600 transition-all hover:scale-[1.02]">
                  <div className="text-[10px] font-mono text-neutral-500 uppercase">Degree</div>
                  <div className="text-xl font-bold font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                    <DecryptedText text="B.Tech" speed={30} />
                  </div>
                  <div className="text-[10px] text-neutral-400">CSE (AIML)</div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 hover:border-amber-500/50 transition-all hover:scale-[1.02]">
                  <div className="text-[10px] font-mono text-neutral-500 uppercase">AWS Cloud</div>
                  <div className="text-xl font-bold font-mono text-amber-400">
                    <DecryptedText text="CCP" speed={30} />
                  </div>
                  <div className="text-[10px] text-neutral-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Credly Verified
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 hover:border-cyan-500/50 transition-all hover:scale-[1.02]">
                  <div className="text-[10px] font-mono text-neutral-500 uppercase">Groq AI</div>
                  <div className="text-xl font-bold font-mono text-cyan-400">
                    &lt;<AnimatedCounter target={280} duration={1400} suffix="ms" />
                  </div>
                  <div className="text-[10px] text-neutral-400">Voice Latency</div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 hover:border-neutral-600 transition-all hover:scale-[1.02]">
                  <div className="text-[10px] font-mono text-neutral-500 uppercase">Leadership</div>
                  <div className="text-xl font-bold font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                    <DecryptedText text="CSI" speed={30} />
                  </div>
                  <div className="text-[10px] text-neutral-400">Coordinator</div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="text-neutral-400 hover:text-white dark:hover:text-white light:hover:text-neutral-950 transition-colors p-1 hover:scale-110 active:scale-95"
                    title="LinkedIn"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="text-neutral-400 hover:text-white dark:hover:text-white light:hover:text-neutral-950 transition-colors p-1 hover:scale-110 active:scale-95"
                    title="GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.credlyAws}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="text-neutral-400 hover:text-amber-400 transition-colors p-1 hover:scale-110 active:scale-95"
                    title="AWS Credly Verification"
                  >
                    <Award className="w-4 h-4" />
                  </a>
                </div>

                <span className="text-[11px] font-mono text-neutral-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Vijayawada, AP &bull; India
                </span>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
