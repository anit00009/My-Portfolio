import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import { personalInfo } from './data/portfolioData';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-indigo-600 z-[100] origin-left"
      style={{ scaleX }}
    />
  );
};

const Footer = () => (
  <footer className="py-12 bg-slate-950 border-t border-white/5 text-center relative z-10">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-2xl font-semibold bg-gradient-to-r from-indigo-500 to-rose-500 bg-clip-text text-transparent mb-6 tracking-tighter">
        {personalInfo.name.toUpperCase()}<span className="text-white">.Studio</span>
      </div>
      <div className="flex justify-center flex-wrap gap-8 mb-8 text-slate-400">
         {Object.entries(personalInfo.socials).map(([key, url]) => (
            <a key={key} href={url} target="_blank" className="hover:text-indigo-400 transition-colors uppercase text-[9px] font-semibold tracking-widest">{key}</a>
         ))}
      </div>
      <p className="text-slate-400 text-[9px] uppercase font-semibold tracking-widest">
        © {new Date().getFullYear()} Handcrafted by {personalInfo.name}.
      </p>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500/30 selection:text-white">
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CustomCursor/>
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;