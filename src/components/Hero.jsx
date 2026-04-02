import React from 'react';
import { motion } from 'framer-motion';
import { Download, Rocket, Sparkles, Code, Layout } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-40 pb-20 flex items-center relative overflow-hidden bg-slate-950">
      {/* Subtle Aura Lights */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-indigo-600/10 blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-rose-600/10 blur-[120px] animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16 md:gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="md:w-1/2"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-full border border-white/5 text-indigo-300 mb-10"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">{personalInfo.availability}</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-semibold text-white leading-[0.85] mb-10 tracking-tighter">
                Digital <br />
                <span className="brand-gradient">Architect.</span>
            </h1>

            <p className="text-xl text-slate-300 mb-12 max-w-xl leading-relaxed opacity-90">
                Hi, I'm <span className="text-white font-semibold">{personalInfo.name}</span>. {personalInfo.bio}
            </p>

            <div className="flex flex-wrap gap-6">
                <motion.a 
                href="#projects"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="brand-btn"
                >
                <Rocket size={18} />
                <span>EXPLORE STUDIO</span>
                </motion.a>
                <motion.a 
                href={personalInfo.resumeUrl}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="secondary-btn"
                >
                <Download size={18} />
                <span>PORTFOLIO.PDF</span>
                </motion.a>
            </div>

            {/* Exp Statistics */}
            <div className="mt-20 flex items-center space-x-12 md:space-x-16">
                <div className="flex flex-col">
                    <span className="text-5xl font-semibold text-white">{personalInfo.experience}</span>
                    <span className="text-[9px] uppercase font-semibold text-slate-400 tracking-[0.2em] mt-2 opacity-50">Year EXP</span>
                </div>
                <div className="w-px h-12 bg-white/5"></div>
                <div className="flex flex-col">
                    <span className="text-5xl font-semibold text-white">{personalInfo.completedJobs}</span>
                    <span className="text-[9px] uppercase font-semibold text-slate-400 tracking-[0.2em] mt-2 opacity-50">Single Job</span>
                </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:w-5/12 relative group"
          >
            {/* Architectural Frame Effect */}
            <div className="absolute -inset-6 border border-indigo-500/30 rounded-[20px] animate-rotate-slow pointer-events-none"></div>
            
            <div className="relative w-full aspect-[4/5] bg-slate-900 rounded-[20px] overflow-hidden border border-white/5 shadow-2xl transition-all duration-700 hover:border-indigo-500/20 group-hover:scale-[1.01]">
                <img 
                    src="/elite_developer_setup.png" 
                    alt="Elite Developer Workspace" 
                    className="w-full h-full object-cover transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-40"></div>
                
                <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8 glass p-5 md:p-6 rounded-2xl flex items-center justify-between border-white/5 shadow-2xl shadow-black/50">
                    <div>
                        <div className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5 opacity-60 italic">Elite Expertise</div>
                        <div className="text-white font-semibold text-base tracking-tight">Front-end Developer</div>
                    </div>
                    <div className="flex -space-x-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-600 border-4 border-slate-900 flex items-center justify-center shadow-lg"><Code size={16} /></div>
                        <div className="w-10 h-10 rounded-full bg-rose-500 border-4 border-slate-900 flex items-center justify-center shadow-lg"><Layout size={16} /></div>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
