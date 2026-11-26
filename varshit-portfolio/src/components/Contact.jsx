import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Copy, 
  Check, 
  Send,
  MessageSquare,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleCopy = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Varshit,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>// 07. DIRECT COMMUNICATION CHANNEL</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                DISPATCH &bull; <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600">CONNECT</span>
              </h2>
            </div>
            <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>OPEN TO FULL-TIME &bull; INTERNSHIP &bull; COLLABORATION</span>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Contact Details Card */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={100} direction="up" className="h-full">
              <div className="bento-card p-6 sm:p-8 flex flex-col justify-between h-full group hover:border-neutral-600 transition-all duration-300">
                <div>
                  <h3 className="text-lg font-bold uppercase text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    <span>Direct Channels</span>
                  </h3>
                  <p className="text-xs text-neutral-400 mb-6 font-mono">
                    Available for software developer and AI/ML engineering positions.
                  </p>

                  <div className="space-y-3 font-mono text-xs">
                    {/* Email */}
                    <div className="p-3.5 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 border border-neutral-800 flex items-center justify-between group/email hover:border-neutral-600 transition-colors">
                      <div className="truncate">
                        <span className="text-[10px] text-neutral-500 uppercase block">Email Address</span>
                        <a href={`mailto:${personalInfo.email}`} className="text-neutral-200 dark:text-neutral-200 light:text-neutral-900 hover:text-cyan-400 transition-colors truncate block">
                          {personalInfo.email}
                        </a>
                      </div>
                      <button
                        onClick={handleCopy}
                        className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 ml-2 shrink-0 transition-all hover:scale-105 active:scale-95"
                        title="Copy Email"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {/* Phone */}
                    <div className="p-3.5 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 border border-neutral-800 hover:border-neutral-600 transition-colors">
                      <span className="text-[10px] text-neutral-500 uppercase block">Telephone</span>
                      <a href={`tel:${personalInfo.phone}`} className="text-neutral-200 dark:text-neutral-200 light:text-neutral-900 hover:text-cyan-400 transition-colors">
                        {personalInfo.phone}
                      </a>
                    </div>

                    {/* Location */}
                    <div className="p-3.5 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 border border-neutral-800 hover:border-neutral-600 transition-colors flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase block">Current Location</span>
                        <span className="text-neutral-200 dark:text-neutral-200 light:text-neutral-900">
                          {personalInfo.location}
                        </span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-6 mt-6 border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 flex gap-3">
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 hover:border-neutral-500 font-mono text-xs text-neutral-200 dark:text-neutral-200 light:text-neutral-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 hover:border-neutral-500 font-mono text-xs text-neutral-200 dark:text-neutral-200 light:text-neutral-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Quick Mail Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={200} direction="up">
              <div className="bento-card p-6 sm:p-8 hover:border-neutral-600 transition-all duration-300">
                <h3 className="text-lg font-bold uppercase text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>Transmit Note</span>
                </h3>
                <p className="text-xs font-mono text-neutral-400 mb-6">
                  Compose a message to immediately open a pre-filled email transmission to Varshit.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Hiring Manager"
                        className="w-full bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 rounded-xl px-3.5 py-2 text-xs font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. name@company.com"
                        className="w-full bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 rounded-xl px-3.5 py-2 text-xs font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. AI/ML Engineering Role / Collaboration"
                      className="w-full bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 rounded-xl px-3.5 py-2 text-xs font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">
                      Message Content
                    </label>
                    <textarea
                      rows="4"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your note or question here..."
                      className="w-full bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 rounded-xl px-3.5 py-2 text-xs font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 transition-all"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="relative overflow-hidden w-full py-3 rounded-xl bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 text-neutral-950 dark:text-neutral-950 light:text-neutral-100 font-mono text-xs font-bold flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.98] transition-all shadow-md group"
                  >
                    <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-shimmer-slide pointer-events-none" />
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    <span>Transmit Email to Varshit</span>
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
