import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import JarvisSimulator from './components/JarvisSimulator';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import ExperienceEducation from './components/ExperienceEducation';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import InteractiveCanvas from './components/InteractiveCanvas';
import WindowOpeningAnimation from './components/WindowOpeningAnimation';
import CustomCursor from './components/CustomCursor';

function MainLayout() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showIntroWindow, setShowIntroWindow] = useState(true);

  return (
    <div className="min-h-screen bg-[#070709] dark:bg-[#070709] light:bg-[#fafafa] text-neutral-100 dark:text-neutral-100 light:text-neutral-900 flex flex-col selection:bg-neutral-700 selection:text-white transition-colors duration-200 relative">
      {/* Custom Cosmic Stardust Cursor */}
      <CustomCursor />

      {/* Opening Window Animation Sequence on Mount */}
      {showIntroWindow && (
        <WindowOpeningAnimation onComplete={() => setShowIntroWindow(false)} />
      )}

      {/* Ambient Cosmic Starfield Background */}
      <InteractiveCanvas />

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette isOpen={paletteOpen} setIsOpen={setPaletteOpen} />
      
      <main className="flex-1 relative z-10 transition-all duration-700">
        <Hero onOpenPalette={() => setPaletteOpen(true)} />
        <div className="cosmic-horizon-line max-w-7xl mx-auto opacity-40 my-2" />
        <JarvisSimulator />
        <div className="cosmic-horizon-line max-w-7xl mx-auto opacity-40 my-2" />
        <Projects />
        <div className="cosmic-horizon-line max-w-7xl mx-auto opacity-40 my-2" />
        <Skills />
        <div className="cosmic-horizon-line max-w-7xl mx-auto opacity-40 my-2" />
        <Certifications />
        <div className="cosmic-horizon-line max-w-7xl mx-auto opacity-40 my-2" />
        <ExperienceEducation />
        <div className="cosmic-horizon-line max-w-7xl mx-auto opacity-40 my-2" />
        <Contact />
      </main>
      
      <Footer 
        onOpenPalette={() => setPaletteOpen(true)} 
        onReplayIntro={() => setShowIntroWindow(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainLayout />
    </ThemeProvider>
  );
}
