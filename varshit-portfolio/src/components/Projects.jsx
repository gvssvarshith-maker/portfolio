import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import DecryptedText from './DecryptedText';
import ScrollReveal from './ScrollReveal';
import { 
  ArrowUpRight, 
  CheckCircle2, 
  Bot, 
  Eye, 
  Cpu, 
  Layers,
  Sparkles,
  X,
  Zap,
  Play,
  RotateCcw,
  Calendar,
  ShieldCheck,
  Activity,
  Sliders,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  // State for Conjunctiva Eye Scanner Demo
  const [eyeSample, setEyeSample] = useState('sample-1');
  const [isScanningEye, setIsScanningEye] = useState(false);
  const [eyeResult, setEyeResult] = useState(null);

  // State for CCTV Booking Demo
  const [cctvService, setCctvService] = useState('Full 4K IP Camera Setup');
  const [cctvTech, setCctvTech] = useState('Ramesh K. (Verified Senior Specialist - 4.9★)');
  const [cctvSlot, setCctvSlot] = useState('Tomorrow - 10:00 AM');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const runEyeScanner = (sampleId) => {
    setIsScanningEye(true);
    setEyeResult(null);

    setTimeout(() => {
      setIsScanningEye(false);
      if (sampleId === 'sample-1') {
        setEyeResult({
          sample: 'Patient Image #104 (Normal)',
          roi: 'Palpebral Conjunctiva Vascular Zone (98.4% Confidence)',
          erythemaIndex: '42.8 (Healthy Range: 38 - 50)',
          colorSpace: 'LAB a* = 14.2 | HSV H = 352°',
          prediction: 'Negative for conjunctival pallor / Normal Hemoglobin Indication',
          status: 'NORMAL'
        });
      } else if (sampleId === 'sample-2') {
        setEyeResult({
          sample: 'Patient Image #208 (Mild Pallor)',
          roi: 'Palpebral Conjunctiva Vascular Zone (96.8% Confidence)',
          erythemaIndex: '28.4 (Below Baseline 35)',
          colorSpace: 'LAB a* = 8.6 | HSV H = 345°',
          prediction: 'Mild Conjunctival Pallor Detected / Potential Anemia Risk',
          status: 'WARNING'
        });
      } else {
        setEyeResult({
          sample: 'Patient Image #312 (Vascular Erythema)',
          roi: 'Palpebral Conjunctiva Vascular Zone (99.1% Confidence)',
          erythemaIndex: '54.1 (Elevated Microvascular Dilation)',
          colorSpace: 'LAB a* = 19.8 | HSV H = 358°',
          prediction: 'Hyperemic Vascular Dilation / Local Inflammation Pattern',
          status: 'ATTENTION'
        });
      }
    }, 1200);
  };

  const openProjectModal = (project) => {
    setActiveProject(project);
    if (project.id === 'conjunctiva' && !eyeResult) {
      runEyeScanner('sample-1');
    }
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>// 03. AUDITED TECHNICAL PROJECTS &bull; OPEN TO TEST & INSPECT</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                ALL <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600">PROJECTS</span>
              </h2>
            </div>
            <div className="text-xs font-mono text-neutral-400">
              CLICK "OPEN PROJECT" ON ANY SYSTEM TO TEST LIVE INTERACTIVE DEMO
            </div>
          </div>
        </ScrollReveal>

        {/* Bento Grid Layout - All 3 Projects Open to Check */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Project 1: JARVIS Voice Assistant (Span 7) */}
          <ScrollReveal delay={100} className="lg:col-span-7 h-full">
            <SpotlightCard className="p-6 sm:p-8 h-full" borderBeam={true}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-[10px] font-mono uppercase text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                    <Bot className="w-3.5 h-3.5" />
                    FLAGSHIP 01 &bull; VOICE AI & LLM
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    LIVE ASSISTANT
                  </span>
                </div>

                <h3 className="text-2xl font-bold uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-2">
                  <DecryptedText text="JARVIS // AI-Powered Voice Assistant" speed={30} />
                </h3>
                
                <p className="text-xs font-mono text-neutral-400 mb-4">
                  Sub-second voice interaction, speech recognition, and low-latency Groq Llama 3.1 task reasoning.
                </p>

                <p className="text-xs sm:text-sm text-neutral-300 dark:text-neutral-300 light:text-neutral-700 leading-relaxed mb-6">
                  Engineered a voice-first autonomous assistant using Groq TPU acceleration for real-time natural language reasoning. Seamlessly toggles between conversational speech interaction and CLI commands.
                </p>

                <div className="space-y-2 mb-6">
                  {projects[0].highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-400">
                      <span className="font-mono text-neutral-600 dark:text-neutral-600 light:text-neutral-400">0{i+1}.</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {projects[0].tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 text-[10px] font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 flex items-center justify-between">
                  <button
                    onClick={() => openProjectModal(projects[0])}
                    className="px-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-mono text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-1.5"
                  >
                    <span>Open & Inspect Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href="#jarvis-ai"
                    className="text-xs font-mono text-neutral-400 hover:text-white dark:hover:text-white light:hover:text-neutral-900 hover:underline flex items-center gap-1"
                  >
                    <span>Test Voice Live &rarr;</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Project 2: Non-Invasive Conjunctiva Prediction (Span 5) */}
          <ScrollReveal delay={200} className="lg:col-span-5 h-full">
            <SpotlightCard className="p-6 sm:p-8 h-full">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-[10px] font-mono uppercase text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                    <Eye className="w-3.5 h-3.5" />
                    FLAGSHIP 02 &bull; COMPUTER VISION
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400 border border-neutral-800 px-2 py-0.5 rounded">
                    INTERACTIVE SCANNER
                  </span>
                </div>

                <h3 className="text-xl font-bold uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-2">
                  <DecryptedText text="Non-Invasive Conjunctiva Prediction" speed={30} />
                </h3>
                
                <p className="text-xs font-mono text-neutral-400 mb-4">
                  Biomedical image processing pipeline predicting anemia & ocular health non-invasively.
                </p>

                <p className="text-xs sm:text-sm text-neutral-300 dark:text-neutral-300 light:text-neutral-700 leading-relaxed mb-6">
                  Automated computer vision system utilizing OpenCV to extract palpebral conjunctiva regions of interest (ROI) and evaluate microvascular erythema indices without blood draws.
                </p>

                <div className="space-y-2 mb-6">
                  {projects[1].highlights.slice(0, 3).map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-400">
                      <span className="font-mono text-neutral-600 dark:text-neutral-600 light:text-neutral-400">0{i+1}.</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {projects[1].tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 text-[10px] font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 flex items-center justify-between">
                  <button
                    onClick={() => openProjectModal(projects[1])}
                    className="px-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-mono text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-1.5"
                  >
                    <span>Open & Test Scanner</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] font-mono text-neutral-500">OPENCV ROI</span>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Project 3: CCTV Technician Booking Platform (Span 12) */}
          <ScrollReveal delay={300} className="lg:col-span-12">
            <SpotlightCard className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 text-[10px] font-mono uppercase text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                      <Cpu className="w-3.5 h-3.5" />
                      FLAGSHIP 03 &bull; FULL-STACK APPLICATION
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      INTERACTIVE WORKFLOW READY
                    </span>
                  </div>

                  <h3 className="text-xl font-bold uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-2">
                    <DecryptedText text="CCTV Technician Booking Platform" speed={30} />
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-300 dark:text-neutral-300 light:text-neutral-700 leading-relaxed mb-4">
                    Full-stack service management and dispatching application. Allows clients to schedule certified CCTV installers, select equipment configurations, and manage technician allocation with zero overlap.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {projects[2].tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 text-[10px] font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="sm:border-l border-neutral-800 dark:border-neutral-800 light:border-neutral-200 sm:pl-8 flex flex-col justify-between shrink-0">
                  <div className="space-y-1 mb-4">
                    <div className="text-[10px] font-mono text-neutral-500 uppercase">Interactive Preview</div>
                    <div className="text-xs font-mono font-bold text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
                      Live Scheduling Simulation
                    </div>
                  </div>

                  <button
                    onClick={() => openProjectModal(projects[2])}
                    className="px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-mono text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    <span>Open & Test Booking Flow</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>

        {/* =========================================================================
            INTERACTIVE PROJECT VIEWER MODALS (VIEWERS OPEN & TEST ALL PROJECTS)
        ========================================================================= */}
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
            <div className="bg-neutral-950 dark:bg-neutral-950 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 rounded-2xl max-w-3xl w-full p-6 sm:p-8 max-h-[92vh] overflow-y-auto shadow-2xl relative font-sans text-xs">
              
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-900 transition-colors font-mono"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Top Metadata */}
              <div className="text-[10px] font-mono uppercase text-neutral-400 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>INTERACTIVE PROJECT INSPECTOR // {activeProject.category}</span>
              </div>

              <h3 className="text-2xl font-bold uppercase text-neutral-100 dark:text-neutral-100 light:text-neutral-950 mb-2">
                {activeProject.title}
              </h3>
              
              <p className="text-xs text-neutral-400 font-mono mb-6">
                {activeProject.tagline}
              </p>

              {/* PROJECT 1: JARVIS VOICE ASSISTANT MODAL VIEW */}
              {activeProject.id === 'jarvis' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 border border-neutral-800">
                    <h4 className="text-[11px] font-mono uppercase text-neutral-400 font-bold mb-2">
                      Live Architecture & Voice Integration
                    </h4>
                    <p className="leading-relaxed text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                      JARVIS integrates Groq's high-throughput Llama 3.1 inference engine with Python speech recognition and audio synthesis. It achieves sub-350ms turnaround latency, supporting fluid dual-mode voice and terminal execution.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/40">
                    <h4 className="text-[11px] font-mono uppercase text-neutral-400 font-bold mb-3 flex items-center justify-between">
                      <span>Audio Waveform & Latency Engine</span>
                      <span className="text-emerald-400">&lt; 280ms GROQ_TPU</span>
                    </h4>
                    <div className="flex items-center justify-center gap-1.5 h-16 py-2 bg-neutral-950 rounded-lg border border-neutral-800 mb-3">
                      {[...Array(20)].map((_, i) => (
                        <span
                          key={i}
                          className="w-1 rounded-full bg-neutral-300 dark:bg-neutral-300 light:bg-neutral-700 waveform-bar"
                          style={{ animationDuration: `${0.7 + (i % 6) * 0.15}s` }}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                      <span>VOICE INPUT: SpeechRecognition (Google API / Whisper)</span>
                      <span>AUDIO TTS: pyttsx3 / WebSpeech</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <a
                      href="#jarvis-ai"
                      onClick={() => setActiveProject(null)}
                      className="px-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-mono text-xs font-bold flex items-center gap-2"
                    >
                      <Bot className="w-4 h-4" />
                      <span>Test JARVIS Live in Simulator &rarr;</span>
                    </a>
                  </div>
                </div>
              )}

              {/* PROJECT 2: CONJUNCTIVA OPENCV DIAGNOSTIC SIMULATOR */}
              {activeProject.id === 'conjunctiva' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 border border-neutral-800">
                    <h4 className="text-[11px] font-mono uppercase text-neutral-400 font-bold mb-1">
                      Interactive Eye Image Diagnostic Simulator
                    </h4>
                    <p className="leading-relaxed text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                      Select a sample clinical eye photograph to observe how the Python & OpenCV pipeline segments the palpebral conjunctiva and computes the Erythema Index ($EI$) for non-invasive screening.
                    </p>
                  </div>

                  {/* Sample Selector */}
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-400 font-bold block mb-2">
                      Step 1: Choose Ocular Image Sample
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => {
                          setEyeSample('sample-1');
                          runEyeScanner('sample-1');
                        }}
                        className={`p-3 rounded-xl border text-left font-mono transition-all ${
                          eyeSample === 'sample-1'
                            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                            : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-xs">Patient #104</div>
                        <div className="text-[10px] opacity-75">Healthy Vascular</div>
                      </button>

                      <button
                        onClick={() => {
                          setEyeSample('sample-2');
                          runEyeScanner('sample-2');
                        }}
                        className={`p-3 rounded-xl border text-left font-mono transition-all ${
                          eyeSample === 'sample-2'
                            ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                            : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-xs">Patient #208</div>
                        <div className="text-[10px] opacity-75">Pallor Symptom</div>
                      </button>

                      <button
                        onClick={() => {
                          setEyeSample('sample-3');
                          runEyeScanner('sample-3');
                        }}
                        className={`p-3 rounded-xl border text-left font-mono transition-all ${
                          eyeSample === 'sample-3'
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-xs">Patient #312</div>
                        <div className="text-[10px] opacity-75">Erythema High</div>
                      </button>
                    </div>
                  </div>

                  {/* Simulation Output Card */}
                  <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 font-mono">
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-neutral-800 text-[10px] text-neutral-400">
                      <span>OPENCV PIPELINE EXECUTION</span>
                      <span>{isScanningEye ? 'ANALYZING PIXELS...' : 'SCAN COMPLETE'}</span>
                    </div>

                    {isScanningEye ? (
                      <div className="py-8 flex flex-col items-center justify-center gap-2 text-neutral-400">
                        <Activity className="w-5 h-5 text-emerald-400 animate-spin" />
                        <span className="text-xs">Extracting vascular ROI & converting RGB &rarr; LAB color space...</span>
                      </div>
                    ) : eyeResult ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <span className="text-[10px] text-neutral-500 block">REGION OF INTEREST</span>
                            <span className="text-neutral-200 font-semibold">{eyeResult.roi}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-neutral-500 block">ERYTHEMA INDEX ($EI$)</span>
                            <span className="text-neutral-200 font-semibold">{eyeResult.erythemaIndex}</span>
                          </div>
                        </div>

                        <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800">
                          <span className="text-[10px] text-neutral-500 block mb-1">AUTOMATED PREDICTION OUTCOME</span>
                          <span className={`text-xs font-bold ${
                            eyeResult.status === 'NORMAL' ? 'text-emerald-400' :
                            eyeResult.status === 'WARNING' ? 'text-amber-400' : 'text-cyan-400'
                          }`}>
                            {eyeResult.prediction}
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              )}

              {/* PROJECT 3: CCTV TECHNICIAN BOOKING INTERACTIVE WORKFLOW */}
              {activeProject.id === 'cctv-booking' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 border border-neutral-800">
                    <h4 className="text-[11px] font-mono uppercase text-neutral-400 font-bold mb-1">
                      Interactive Service Booking Simulation
                    </h4>
                    <p className="leading-relaxed text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                      Experience the client-side scheduling flow developed by Varshit for booking certified CCTV installers and scheduling maintenance visits.
                    </p>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div>
                      <label className="text-[10px] uppercase text-neutral-400 block mb-1">Select Security Service</label>
                      <select
                        value={cctvService}
                        onChange={(e) => setCctvService(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-neutral-200 focus:outline-none focus:border-neutral-500"
                      >
                        <option>Full 4K IP Camera Setup (8 Channel)</option>
                        <option>Annual Maintenance & Cable Calibration</option>
                        <option>DVR/NVR Storage Upgrade & Cloud Backup</option>
                        <option>Night-Vision Infrared Sensor Alignment</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase text-neutral-400 block mb-1">Assign Verified Technician</label>
                        <select
                          value={cctvTech}
                          onChange={(e) => setCctvTech(e.target.value)}
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-neutral-200 focus:outline-none focus:border-neutral-500"
                        >
                          <option>Ramesh K. (Senior Lead &bull; 4.9★)</option>
                          <option>Sunil P. (Networking Specialist &bull; 4.85★)</option>
                          <option>Aarav M. (Enterprise Technician &bull; 5.0★)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase text-neutral-400 block mb-1">Select Time Slot</label>
                        <select
                          value={cctvSlot}
                          onChange={(e) => setCctvSlot(e.target.value)}
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-neutral-200 focus:outline-none focus:border-neutral-500"
                        >
                          <option>Tomorrow - 10:00 AM</option>
                          <option>Tomorrow - 02:30 PM</option>
                          <option>Saturday - 11:00 AM</option>
                        </select>
                      </div>
                    </div>

                    <button
                      onClick={() => setBookingConfirmed(true)}
                      className="w-full py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-bold text-xs hover:scale-[1.01] active:scale-[0.99] transition-transform"
                    >
                      Confirm Dispatch & Schedule Technician
                    </button>

                    {bookingConfirmed && (
                      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 animate-in fade-in">
                        <div className="font-bold flex items-center gap-1.5 mb-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Dispatch Confirmed! Ticket #CCTV-8924</span>
                        </div>
                        <p className="text-[11px] text-neutral-300">
                          Technician <strong>{cctvTech.split('(')[0]}</strong> scheduled for <strong>{cctvService}</strong> on <strong>{cctvSlot}</strong>.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Close Button at Bottom */}
              <div className="mt-8 pt-4 border-t border-neutral-800 flex justify-end">
                <button
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-mono text-xs font-semibold transition-colors"
                >
                  Close Inspector
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
