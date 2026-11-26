import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
import { isSoundEnabled, setSoundEnabled, playHover, playClick } from '../services/soundFx';
import { 
  Menu, 
  X, 
  Award, 
  Search, 
  Sun, 
  Moon, 
  ArrowUpRight,
  Volume2,
  VolumeX,
  Radio
} from 'lucide-react';

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const { isDark, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Identity', href: '#about', id: 'about' },
    { name: 'JARVIS AI', href: '#jarvis-ai', id: 'jarvis-ai' },
    { name: 'Works', href: '#projects', id: 'projects' },
    { name: 'Stack', href: '#skills', id: 'skills' },
    { name: 'Certs', href: '#certifications', id: 'certifications' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll spy logic
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = () => {
    const nextState = !soundOn;
    setSoundOn(nextState);
    setSoundEnabled(nextState);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-neutral-950/80 dark:bg-neutral-950/85 light:bg-white/85 backdrop-blur-xl border-b border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 py-3 shadow-lg shadow-black/5' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Minimalist Logo with cosmic pulse */}
          <a 
            href="#" 
            onMouseEnter={playHover}
            onClick={playClick}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-700/60 dark:border-neutral-700/60 light:border-neutral-300 flex items-center justify-center font-mono text-xs font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:scale-105 group-hover:border-cyan-400 transition-all shadow-sm">
              VS
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xs font-bold tracking-wider uppercase text-neutral-100 dark:text-neutral-100 light:text-neutral-900 flex items-center gap-1.5">
                VARSHIT 
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                </span>
              </span>
              <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-500 uppercase tracking-widest">
                CSE AIML // '27
              </span>
            </div>
          </a>

          {/* Desktop Nav Links with Sliding Active Spy Pill */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full border border-neutral-800/90 dark:border-neutral-800/90 light:border-neutral-200 bg-neutral-900/60 dark:bg-neutral-900/70 light:bg-neutral-100/80 backdrop-blur-md shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className={`relative px-3.5 py-1 text-xs font-mono uppercase rounded-full transition-all duration-200 ${
                    isActive
                      ? 'text-white dark:text-white light:text-neutral-950 font-bold bg-neutral-800/90 dark:bg-neutral-800/90 light:bg-white shadow-sm border border-neutral-700/60 dark:border-neutral-700/60 light:border-neutral-300'
                      : 'text-neutral-400 dark:text-neutral-400 light:text-neutral-600 hover:text-white dark:hover:text-white light:hover:text-neutral-900 hover:bg-neutral-800/40'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Audio Atmosphere Synthesizer Toggle */}
            <button
              onClick={handleToggleSound}
              className={`p-2 rounded-lg border transition-all ${
                soundOn
                  ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                  : 'border-neutral-800 dark:border-neutral-800 light:border-neutral-300 bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 text-neutral-400 hover:text-white dark:hover:text-white light:hover:text-neutral-900'
              }`}
              title={soundOn ? "Atmosphere Audio FX: ACTIVE (Procedural SFX)" : "Atmosphere Audio FX: MUTED (Click to activate procedural acoustic feedback)"}
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 animate-pulse" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Command Palette Trigger */}
            <button
              onClick={() => {
                playClick();
                onOpenPalette();
              }}
              onMouseEnter={playHover}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 text-neutral-400 hover:text-white dark:hover:text-white light:hover:text-neutral-900 text-xs font-mono transition-all hover:scale-[1.02] active:scale-[0.98]"
              title="Open Command Palette (Ctrl+K / ⌘K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[9px] rounded bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-200 border border-neutral-700/50 dark:border-neutral-700/50 light:border-neutral-300 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => {
                playClick();
                toggleTheme();
              }}
              onMouseEnter={playHover}
              className="p-2 rounded-lg border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:scale-105 active:scale-95 transition-all"
              aria-label="Toggle Dark / Light Theme"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-neutral-900 hover:-rotate-12 transition-transform" />
              )}
            </button>

            {/* AWS Verified Badge Shortcut */}
            <a
              href={personalInfo.credlyAws}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-xs font-mono hover:border-amber-500/50 transition-all group"
            >
              <Award className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>AWS CCP</span>
              <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-amber-400 transition-colors" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => {
                playClick();
                setMobileOpen(!mobileOpen);
              }}
              className="md:hidden p-2 rounded-lg border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 bg-neutral-900/80 text-neutral-400 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-3 p-4 rounded-2xl bg-neutral-950/95 dark:bg-neutral-950/95 light:bg-white/95 backdrop-blur-xl border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  playClick();
                  setMobileOpen(false);
                }}
                className={`px-3 py-2 text-xs font-mono uppercase rounded-lg transition-colors ${
                  activeSection === link.id
                    ? 'text-white bg-neutral-800 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
