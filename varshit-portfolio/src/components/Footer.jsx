import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { playHover, playClick } from '../services/soundFx';
import { ArrowUp, Terminal, RotateCcw, Heart, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer({ onOpenPalette, onReplayIntro }) {
  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 py-12 px-4 sm:px-6 lg:px-8 text-xs font-mono text-neutral-400 relative z-20 bg-neutral-950/70 dark:bg-neutral-950/70 light:bg-white/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand identity */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-200 border border-neutral-700/80 flex items-center justify-center font-bold text-xs text-neutral-100 dark:text-neutral-100 light:text-neutral-900 shadow-sm">
            VS
          </div>
          <div>
            <div className="font-bold text-neutral-200 dark:text-neutral-200 light:text-neutral-900 flex items-center gap-1.5">
              <span>{personalInfo.shortName}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </div>
            <div className="text-[10px] text-neutral-500">
              KALASALINGAM UNIV &bull; B.TECH CSE ('27) &bull; INDIA
            </div>
          </div>
        </div>

        {/* Command shortcut & Replay Window Button */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-neutral-500">
          <button
            onClick={() => {
              playClick();
              onReplayIntro();
            }}
            onMouseEnter={playHover}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-200 border border-neutral-800 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-white dark:hover:text-white light:hover:text-neutral-900 hover:border-neutral-600 transition-all hover:scale-[1.02] active:scale-[0.98]"
            title="Replay Cosmic Hacker Window Opening Animation"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Replay Window Animation</span>
          </button>

          <button
            onClick={() => {
              playClick();
              onOpenPalette();
            }}
            onMouseEnter={playHover}
            className="px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-200 border border-neutral-800 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-white dark:hover:text-white light:hover:text-neutral-900 hover:border-neutral-600 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Press ⌘K / Ctrl+K
          </button>
        </div>

        {/* Links & Scroll to top */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className="p-2 rounded-lg hover:text-white hover:bg-neutral-900 transition-all hover:scale-110"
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
            className="p-2 rounded-lg hover:text-white hover:bg-neutral-900 transition-all hover:scale-110"
            title="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            onMouseEnter={playHover}
            className="p-2 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 hover:border-neutral-500 text-neutral-300 transition-all hover:scale-105 active:scale-95 ml-2"
            title="Scroll to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

