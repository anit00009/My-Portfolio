import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Eye, Terminal, Code, Layout, Layers, Sparkle } from 'lucide-react';
import { projects, personalInfo } from '../data/portfolioData';

const Projects = () => {
    const [filter, setFilter] = useState('All');
    const categories = ['All', 'React', 'WordPress', 'Design'];

    const filteredProjects = filter === 'All' 
        ? projects 
        : projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="section-padding bg-slate-950 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl md:text-8xl font-semibold text-white leading-[0.85] uppercase tracking-tighter mb-10">
                        The <span className="brand-gradient">Gallery.</span>
                    </h2>
                    <p className="text-slate-300 text-sm font-semibold uppercase tracking-[0.25em] opacity-80">
                        Elite Digital Solutions Crafted with Precision.
                    </p>

                    {/* Elite Filter Navigation */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-16">
                        {categories.map((cat) => (
                            <motion.button
                                key={cat}
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setFilter(cat)}
                                className={filter === cat ? 'brand-btn !px-10 md:!px-12 !py-3.5 md:!py-4' : 'secondary-btn !px-10 md:!px-12 !py-3.5 md:!py-4 !text-[10px]'}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <motion.div 
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="group relative"
                            >
                                {/* Elite Card Body with Animation */}
                                <div className="absolute -inset-4 border border-indigo-500/20 rounded-[24px] animate-rotate-slow pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="absolute inset-0 overflow-hidden rounded-[20px] border border-white/5 shadow-2xl transition-all duration-700 bg-slate-900 group-hover:border-indigo-500/20">
                                    <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        className="w-full h-full object-cover grayscale-[30%] transition-all duration-1000 group-hover:scale-[1.05] group-hover:grayscale-0 opacity-80"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                                </div>

                                {/* Floating Detail Panel */}
                                <div className="relative mt-[350px] mx-4 md:mx-10 p-8 md:p-10 glass rounded-[16px] border-white/5 hover:border-white/10 transition-all duration-500 shadow-2xl shadow-black/50 group-hover:-translate-y-6">
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.tech.map(t => (
                                            <span key={t} className="px-4 md:px-5 py-1.5 bg-indigo-600/10 border border-indigo-600/20 rounded-full text-[9px] font-semibold text-indigo-300 uppercase tracking-widest">{t}</span>
                                        ))}
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4 tracking-tighter uppercase">{project.title}</h3>
                                    <p className="text-slate-300 text-xs mb-10 line-clamp-2 leading-relaxed opacity-80 font-medium uppercase tracking-[0.05em]">{project.description}</p>
                                    
                                    <div className="flex items-center space-x-8 md:space-x-12 pt-6 border-t border-white/5">
                                        <motion.a 
                                            whileHover={{ y: -3 }}
                                            href={project.link} 
                                            className="brand-btn !px-6 md:!px-8 !py-3 !md:py-3.5 !text-[10px]"
                                        >
                                            <Eye size={16} />
                                            <span>LIVE PREVIEW</span>
                                        </motion.a>
                                        <motion.a 
                                            whileHover={{ y: -3, color: '#6366f1' }}
                                            href={project.github || personalInfo.socials.github} 
                                            target="_blank"
                                            className="secondary-btn !border-transparent !px-0 !py-0 !text-[10px]"
                                        >
                                            <Github size={18} />
                                            <span>SOURCE CODE</span>
                                        </motion.a>
                                    </div>
                                </div>

                                {/* Tag Indicator */}
                                <div className="absolute top-8 right-8 px-5 py-1.5 rounded-full glass border border-white/10 text-[9px] font-semibold tracking-widest uppercase text-indigo-300 opacity-60">Architectural Solution</div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
