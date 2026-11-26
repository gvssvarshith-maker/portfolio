import React, { useState, useEffect, useRef } from 'react';
import { processJarvisQuery } from '../services/jarvisBrain';
import ScrollReveal from './ScrollReveal';
import { playHover, playClick, playSuccess } from '../services/soundFx';
import { 
  Bot, 
  Send, 
  Volume2, 
  VolumeX, 
  RotateCcw,
  Cpu, 
  Sparkles, 
  Terminal, 
  Activity, 
  KeyRound, 
  ExternalLink,
  Mail,
  CloudSun,
  X,
  Radio,
  Zap,
  Layers,
  ChevronRight
} from 'lucide-react';

export default function JarvisSimulator() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'jarvis',
      text: "ONLINE // JARVIS voice assistant ready. I am equipped to answer ANY query—including live weather updates, launching emails, answering general science and coding questions, or detailing Varshit's engineering background. How may I assist you today, sir?",
      timestamp: 'SYSTEM_READY'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceSpeechEnabled, setVoiceSpeechEnabled] = useState(false);
  const [latency, setLatency] = useState(180);
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Optional Live Groq API Key
  const [groqKey, setGroqKey] = useState(() => localStorage.getItem('varshit-groq-key') || '');
  const [isLiveApi, setIsLiveApi] = useState(() => Boolean(localStorage.getItem('varshit-groq-key')));
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState('');
  
  const chatBottomRef = useRef(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const speakText = (text) => {
    if (!voiceSpeechEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    // Clean text of markdown code blocks for TTS
    const cleanSpeech = text
      .replace(/```[\s\S]*?```/g, 'Code block output.')
      .replace(/[*_#`]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .slice(0, 320);

    const utterance = new SpeechSynthesisUtterance(cleanSpeech);
    utterance.rate = 1.05;
    utterance.pitch = 0.95;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async (e) => {
    e?.preventDefault();
    const query = input.trim();
    if (!query || isTyping) return;

    playClick();
    const userMsgId = 'u-' + Date.now();
    setMessages((prev) => [
      ...prev,
      {
        id: userMsgId,
        sender: 'user',
        text: query,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    setInput('');
    setIsTyping(true);
    const startT = performance.now();

    try {
      const response = await processJarvisQuery(query, groqKey);
      const elapsed = Math.round(performance.now() - startT);
      setLatency(elapsed);

      setMessages((prev) => [
        ...prev,
        {
          id: 'j-' + Date.now(),
          sender: 'jarvis',
          text: response.text,
          action: response.action,
          timestamp: `${elapsed}ms`
        }
      ]);

      playSuccess();
      speakText(response.text);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: 'j-err-' + Date.now(),
          sender: 'jarvis',
          text: "ERROR: Exception in inference subsystem. Fallback active.",
          timestamp: 'ERR'
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleReset = () => {
    playClick();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'jarvis',
        text: "MEMORY_BUFFER_RESET // Online and ready to answer any questions, check weather telemetry, open email, or converse freely.",
        timestamp: 'READY'
      }
    ]);
  };

  const saveApiKey = (e) => {
    e.preventDefault();
    playClick();
    const clean = tempKey.trim();
    if (clean) {
      localStorage.setItem('varshit-groq-key', clean);
      setGroqKey(clean);
      setIsLiveApi(true);
    } else {
      localStorage.removeItem('varshit-groq-key');
      setGroqKey('');
      setIsLiveApi(false);
    }
    setShowKeyModal(false);
  };

  const presetCategories = {
    all: [
      "Weather in Vijayawada",
      "Open email client",
      "Why should we hire Varshit?",
      "What is RAG in AI?",
      "What time is it now?",
      "Explain Conjunctiva AI",
      "What are your AWS certifications?"
    ],
    weather: [
      "Weather in Vijayawada",
      "Weather in Hyderabad",
      "Weather in Bengaluru",
      "Weather in New York",
      "Weather in London"
    ],
    actions: [
      "Open email client",
      "Open LinkedIn profile",
      "Open GitHub projects",
      "Open AWS Credly badge",
      "Calculate 144 * 12"
    ],
    tech: [
      "Explain JARVIS Voice Architecture",
      "What is Palpebral Conjunctiva ROI?",
      "Explain CCTV Technician matching",
      "Tell me about Groq Llama 3.1"
    ]
  };

  return (
    <section id="jarvis-ai" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>// 02. AUTONOMOUS ASSISTANT &bull; WEATHER, EMAIL & UNIVERSAL QA</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                JARVIS // <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600">ACTION AGENT</span>
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Live API Mode Toggle Button */}
              <button
                onClick={() => {
                  playClick();
                  setTempKey(groqKey);
                  setShowKeyModal(true);
                }}
                onMouseEnter={playHover}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                  isLiveApi 
                    ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400' 
                    : 'border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-neutral-400 hover:text-white dark:hover:text-white light:hover:text-neutral-900 bg-neutral-900/40'
                }`}
                title="Connect free Groq API key for live Llama 3.3 70B inference"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>{isLiveApi ? 'Groq 70B Active' : 'Connect Groq Key'}</span>
              </button>

              <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 text-[11px] font-mono text-neutral-400">
                <Cpu className="w-3.5 h-3.5 text-neutral-300 dark:text-neutral-300 light:text-neutral-700" />
                <span className="text-emerald-400 font-bold">{latency}ms</span>
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Master AI HUD Terminal with Integrated Arc Reactor Visualizer */}
        <ScrollReveal delay={150}>
          <div className="rounded-2xl border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 bg-neutral-950 dark:bg-neutral-950 light:bg-white shadow-2xl overflow-hidden relative">
            {/* Subtle HUD Laser Scanline */}
            <div className="absolute left-0 right-0 h-px bg-cyan-400/25 animate-hud-scan pointer-events-none z-10" />

            {/* Terminal Header Bar */}
            <div className="px-4 py-3 bg-neutral-900/90 dark:bg-neutral-900/90 light:bg-neutral-100 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 font-mono text-xs">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 inline-block" />
                </div>
                <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 ml-1">
                  jarvis@{isLiveApi ? 'groq-live-llama70b' : 'autonomous-assistant'}:~$
                </span>
              </div>

              {/* Live Controls */}
              <div className="flex items-center gap-3">
                {/* Dynamic Oscilloscope */}
                <div className="flex items-center gap-1 h-6 px-2.5 py-0.5 rounded-lg bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-200 border border-neutral-800">
                  <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
                  {[...Array(8)].map((_, i) => (
                    <span
                      key={i}
                      className={`w-0.5 rounded-full transition-all duration-150 ${
                        isSpeaking || isTyping 
                          ? 'bg-cyan-400 waveform-bar' 
                          : 'h-1.5 bg-neutral-600'
                      }`}
                    />
                  ))}
                </div>

                {/* Speech Readout Toggle */}
                <button
                  onClick={() => {
                    playClick();
                    setVoiceSpeechEnabled(!voiceSpeechEnabled);
                  }}
                  onMouseEnter={playHover}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 border transition-all ${
                    voiceSpeechEnabled 
                      ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400' 
                      : 'border-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                  title={voiceSpeechEnabled ? 'Mute Audio Voice' : 'Enable JARVIS TTS Voice'}
                >
                  {voiceSpeechEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline text-[10px]">TTS VOICE</span>
                </button>

                <button
                  onClick={handleReset}
                  onMouseEnter={playHover}
                  className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-200 hover:bg-neutral-800 transition-colors"
                  title="Reset session memory"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Split Screen: Left Arc Reactor Status, Right Chat Stream */}
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
              {/* Left Column: Arc Reactor AI Core HUD (3 cols on desktop) */}
              <div className="hidden md:flex md:col-span-4 border-r border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 p-6 flex-col justify-between bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-50/50">
                <div>
                  <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
                    <span>NEURAL ARC REACTOR HUD</span>
                  </div>

                  {/* Arc Reactor Visualizer Graphic */}
                  <div className="flex flex-col items-center justify-center py-6">
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      {/* Outer Rotating Calibration Ring */}
                      <div 
                        className={`absolute inset-0 rounded-full border border-dashed border-cyan-400/40 transition-transform duration-1000 ${
                          isTyping ? 'animate-spin' : isSpeaking ? 'animate-pulse' : 'animate-orbit'
                        }`} 
                      />
                      
                      {/* Middle Segmented Conduit */}
                      <div className="absolute inset-3 rounded-full border-2 border-violet-500/30 border-t-cyan-400/80 animate-spin" style={{ animationDuration: '6s' }} />

                      {/* Inner Glowing Reactor Core */}
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                        isTyping 
                          ? 'bg-cyan-400/20 shadow-cyan-500/50 scale-110' 
                          : isSpeaking 
                          ? 'bg-emerald-400/20 shadow-emerald-500/50 scale-110' 
                          : 'bg-neutral-900 shadow-cyan-500/10'
                      }`}>
                        <Bot className={`w-8 h-8 transition-colors ${
                          isTyping ? 'text-cyan-400 animate-bounce' : isSpeaking ? 'text-emerald-400' : 'text-neutral-300'
                        }`} />
                      </div>
                    </div>

                    <div className="mt-3 text-center">
                      <span className="text-[11px] font-mono font-bold uppercase text-neutral-200 dark:text-neutral-200 light:text-neutral-800 block">
                        {isTyping ? 'INFERENCE COMPUTING...' : isSpeaking ? 'SPEECH SYNTHESIS' : 'STANDBY // READY'}
                      </span>
                      <span className="text-[9px] font-mono text-neutral-500">
                        {isLiveApi ? 'GROQ TPU 70B ONLINE' : 'LOCAL NEURAL ENGINE ACTIVE'}
                      </span>
                    </div>
                  </div>

                  {/* Real-time Hardware Telemetry */}
                  <div className="space-y-2 font-mono text-[10px]">
                    <div className="p-2 rounded bg-neutral-900/60 border border-neutral-800 flex justify-between">
                      <span className="text-neutral-500">ENGINE</span>
                      <span className="text-cyan-400 font-bold">{isLiveApi ? 'LLAMA 3.3 70B' : 'LOCAL NLP MESH'}</span>
                    </div>
                    <div className="p-2 rounded bg-neutral-900/60 border border-neutral-800 flex justify-between">
                      <span className="text-neutral-500">WEATHER SAT</span>
                      <span className="text-emerald-400">OPEN-METEO 100%</span>
                    </div>
                    <div className="p-2 rounded bg-neutral-900/60 border border-neutral-800 flex justify-between">
                      <span className="text-neutral-500">ACTION DISPATCH</span>
                      <span className="text-amber-400">MAILTO & WEB API</span>
                    </div>
                  </div>
                </div>

                <div className="text-[9px] font-mono text-neutral-500 text-center pt-4 border-t border-neutral-800/60">
                  CLICK PRESETS BELOW TO EXECUTE DIRECTLY
                </div>
              </div>

              {/* Right Column: Chat Output Stream (8 cols on desktop) */}
              <div className="md:col-span-8 flex flex-col justify-between">
                <div className="p-4 sm:p-6 min-h-[340px] max-h-[460px] overflow-y-auto space-y-4 font-mono text-xs">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.sender === 'jarvis' && (
                        <div className="w-6 h-6 rounded-lg bg-neutral-800 border border-neutral-700 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                          JV
                        </div>
                      )}

                      <div
                        className={`p-3.5 rounded-xl max-w-[85%] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-200 text-neutral-100 dark:text-neutral-100 light:text-neutral-900 border border-neutral-700/60 dark:border-neutral-700/60 light:border-neutral-300'
                            : 'bg-neutral-900/90 dark:bg-neutral-900/90 light:bg-neutral-100 text-neutral-200 dark:text-neutral-200 light:text-neutral-800 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 text-[9px] text-neutral-500 mb-1 border-b border-neutral-800/40 pb-1">
                          <span className="uppercase font-bold tracking-wider">
                            {msg.sender === 'user' ? 'YOU' : 'JARVIS_CORE'}
                          </span>
                          <span>{msg.timestamp}</span>
                        </div>

                        <div className="whitespace-pre-wrap">{msg.text}</div>

                        {/* Action execution chip */}
                        {msg.action && (
                          <div className="mt-2.5 pt-2 border-t border-neutral-800/60 flex items-center gap-2">
                            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                              <Zap className="w-3 h-3 text-amber-400 animate-pulse" />
                              ACTION EXECUTED:
                            </span>
                            <span className="text-[10px] text-neutral-300 bg-neutral-800 px-2 py-0.5 rounded border border-neutral-700">
                              {msg.action.type.toUpperCase()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-3 justify-start">
                      <div className="w-6 h-6 rounded-lg bg-neutral-800 text-cyan-400 flex items-center justify-center shrink-0 font-bold text-[10px] animate-pulse">
                        JV
                      </div>
                      <div className="p-3 rounded-xl bg-neutral-900/90 border border-neutral-800 text-neutral-400 text-xs font-mono flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        <span>Querying Neural Inference Subsystem...</span>
                      </div>
                    </div>
                  )}

                  <div ref={chatBottomRef} />
                </div>

                {/* Preset Chips Bar */}
                <div className="px-4 py-2 bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 border-t border-neutral-800 dark:border-neutral-800 light:border-neutral-200 overflow-x-auto flex items-center gap-1.5 no-scrollbar">
                  <div className="flex gap-1 mr-2 shrink-0">
                    {['all', 'weather', 'actions', 'tech'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          playClick();
                          setActiveCategory(cat);
                        }}
                        className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full transition-all ${
                          activeCategory === cat
                            ? 'bg-neutral-200 dark:bg-neutral-200 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-bold'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {presetCategories[activeCategory].map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        playClick();
                        setInput(p);
                      }}
                      onMouseEnter={playHover}
                      className="px-2.5 py-1 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-200 border border-neutral-800 text-[10px] font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-800 hover:border-cyan-400/50 hover:text-cyan-400 transition-all shrink-0"
                    >
                      {p}
                    </button>
                  ))}
                </div>

                {/* Input Prompt Form */}
                <form
                  onSubmit={handleSend}
                  className="p-3 bg-neutral-950 dark:bg-neutral-950 light:bg-white border-t border-neutral-800 dark:border-neutral-800 light:border-neutral-200 flex gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask JARVIS anything: 'Weather in Tokyo', 'Open email', 'Explain ML stack'..."
                    className="flex-1 bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 rounded-xl px-4 py-2.5 text-xs font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                  <button
                    type="submit"
                    disabled={isTyping}
                    onMouseEnter={playHover}
                    className="px-5 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-mono text-xs font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 shadow-md disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">EXEC</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Optional Live Groq API Key Modal */}
        {showKeyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
            <div className="bg-neutral-950 dark:bg-neutral-950 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
              <button
                onClick={() => {
                  playClick();
                  setShowKeyModal(false);
                }}
                className="absolute top-4 right-4 p-1 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-emerald-400">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold uppercase text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                    Connect Live Groq AI
                  </h3>
                  <span className="text-[10px] font-mono text-neutral-400">FREE TIER READY &bull; LLAMA 3.3 70B</span>
                </div>
              </div>

              <p className="text-xs text-neutral-300 dark:text-neutral-300 light:text-neutral-700 leading-relaxed mb-4">
                Enter an optional free Groq API Key from{' '}
                <a 
                  href="https://console.groq.com/keys" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-emerald-400 underline font-mono"
                >
                  console.groq.com/keys
                </a>{' '}
                to stream 100% genuine live Llama 3.3 70B model tokens directly. Stored strictly in your browser.
              </p>

              <form onSubmit={saveApiKey} className="space-y-4">
                <div>
                  <input
                    type="password"
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    placeholder="gsk_..."
                    className="w-full bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 rounded-xl px-3.5 py-2 text-xs font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  {groqKey && (
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setTempKey('');
                        localStorage.removeItem('varshit-groq-key');
                        setGroqKey('');
                        setIsLiveApi(false);
                        setShowKeyModal(false);
                      }}
                      className="text-xs font-mono text-rose-400 hover:underline"
                    >
                      Clear Key
                    </button>
                  )}
                  <div className="flex gap-2 ml-auto">
                    <button
                      type="button"
                      onClick={() => setShowKeyModal(false)}
                      className="px-3 py-1.5 rounded-lg border border-neutral-800 text-xs font-mono text-neutral-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-mono text-xs font-bold"
                    >
                      Save & Activate
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
