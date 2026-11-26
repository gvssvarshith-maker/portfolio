import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
import { 
  Search, 
  Terminal, 
  Sun, 
  Moon, 
  Bot, 
  Code2, 
  Award, 
  Mail, 
  ExternalLink, 
  Copy, 
  Check, 
  X,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function CommandPalette({ isOpen, setIsOpen }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsOpen]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'jarvis',
      icon: <Bot className="w-4 h-4 text-emerald-400" />,
      title: 'Launch JARVIS AI Simulator',
      category: 'Flagship AI',
      perform: () => {
        window.location.hash = '#jarvis-ai';
        setIsOpen(false);
      }
    },
    {
      id: 'window-anim',
      icon: <Terminal className="w-4 h-4 text-cyan-400" />,
      title: 'Replay Window Opening Animation',
      category: 'Animation',
      perform: () => {
        window.location.reload();
      }
    },
    {
      id: 'projects',
      icon: <Code2 className="w-4 h-4" />,
      title: 'Browse Featured Projects (CV, Voice, Web)',
      category: 'Navigation',
      perform: () => {
        window.location.hash = '#projects';
        setIsOpen(false);
      }
    },
    {
      id: 'skills',
      icon: <Terminal className="w-4 h-4" />,
      title: 'Inspect Technical Skills Matrix',
      category: 'Navigation',
      perform: () => {
        window.location.hash = '#skills';
        setIsOpen(false);
      }
    },
    {
      id: 'credly',
      icon: <Award className="w-4 h-4 text-amber-400" />,
      title: 'Verify AWS Certified Cloud Practitioner Badge',
      category: 'Certification',
      perform: () => {
        window.open(personalInfo.credlyAws, '_blank');
        setIsOpen(false);
      }
    },
    {
      id: 'theme',
      icon: isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-400" />,
      title: `Toggle Theme (Switch to ${isDark ? 'Light Mode' : 'Dark Mode'})`,
      category: 'System',
      perform: () => {
        toggleTheme();
        setIsOpen(false);
      }
    },
    {
      id: 'email',
      icon: copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />,
      title: `Copy Email: ${personalInfo.email}`,
      category: 'Contact',
      perform: () => {
        navigator.clipboard.writeText(personalInfo.email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          setIsOpen(false);
        }, 1200);
      }
    },
    {
      id: 'contact',
      icon: <Mail className="w-4 h-4" />,
      title: 'Send a Direct Message / Hire Inquiry',
      category: 'Contact',
      perform: () => {
        window.location.hash = '#contact';
        setIsOpen(false);
      }
    }
  ];

  const filtered = actions.filter((act) =>
    act.title.toLowerCase().includes(query.toLowerCase()) ||
    act.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
      <div 
        className="w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border transition-all 
                   bg-[#0d0d12] border-neutral-800 text-neutral-100 
                   dark:bg-[#0d0d12] dark:border-neutral-800 dark:text-neutral-100
                   light:bg-white light:border-neutral-200 light:text-neutral-900"
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
          <Search className="w-4 h-4 text-neutral-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, section, or action... (e.g. jarvis, aws, theme)"
            className="flex-1 bg-transparent border-none text-sm focus:outline-none placeholder-neutral-500 font-mono"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono rounded bg-neutral-800 text-neutral-400">
            ESC
          </kbd>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action Results */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-neutral-500 font-mono">
              No matching actions found for "{query}"
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={item.perform}
                className="w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition-all
                           hover:bg-neutral-800/80 dark:hover:bg-neutral-800/80 light:hover:bg-neutral-100 group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-neutral-800/60 border border-neutral-700/40 text-neutral-300">
                    {item.icon}
                  </div>
                  <div>
                    <span className="font-medium text-neutral-200 dark:text-neutral-200 light:text-neutral-900 group-hover:text-white transition-colors">
                      {item.title}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                    {item.category}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-neutral-800/60 flex items-center justify-between text-[11px] font-mono text-neutral-500 bg-neutral-950/40">
          <span>Navigation Quick Menu</span>
          <span>Press ⌘K anytime to open</span>
        </div>
      </div>
    </div>
  );
}
