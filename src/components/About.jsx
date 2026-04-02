import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const About = () => {
    return (
        <section id="about" className="section-padding bg-slate-950 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-32">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:w-1/2"
                    >
                        <h2 className="text-5xl md:text-7xl font-semibold text-white mb-10 tracking-tighter uppercase leading-[0.85]">
                            Visionary <br /> 
                            <span className="brand-gradient">Craftsman.</span>
                        </h2>
                        <div className="space-y-10 text-slate-300 text-lg font-medium leading-relaxed opacity-90">
                            <p>
                                I am <span className="text-white font-semibold">{personalInfo.fullName.toUpperCase()}</span>, a digital craftsman focused on combining code with aesthetic perfection. My journey is fueled by a relentless drive to push boundaries in <span className="text-indigo-400 font-semibold underline decoration-2 underline-offset-8 decoration-indigo-500/20">React</span> development and professional <span className="text-rose-400 font-semibold underline decoration-2 underline-offset-8 decoration-rose-500/20">WordPress</span> design.
                            </p>
                            <p>
                                Today, I focus on building high-performance, accessible, and visually stunning web applications. Every pixel and interaction is an opportunity to tell a brand's story with precision and impact.
                            </p>
                            <div className="flex flex-wrap gap-12 md:gap-16 pt-10 border-t border-white/5">
                                <div>
                                    <h4 className="text-white font-semibold text-5xl md:text-6xl mb-3 tracking-tighter">{personalInfo.experience}</h4>
                                    <p className="text-[10px] uppercase tracking-[0.25em] font-semibold text-slate-400 mb-1">Year Experience</p>
                                </div>
                                <div className="hidden md:block w-px h-16 bg-white/10 opacity-50"></div>
                                <div>
                                    <h4 className="text-white font-semibold text-5xl md:text-6xl mb-3 tracking-tighter">{personalInfo.completedJobs}</h4>
                                    <p className="text-[10px] uppercase tracking-[0.25em] font-semibold text-slate-400 mb-1">Single Job</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:w-1/2 relative group"
                    >
                        {/* Elite Identity Card */}
                        <div className="p-8 md:p-12 glass-card relative overflow-hidden group-hover:border-indigo-500/10 transition-all duration-700">
                             <div className="absolute top-0 right-0 p-32 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none group-hover:opacity-100 opacity-50 transition-opacity"></div>
                             <h3 className="text-2xl font-semibold text-white mb-12 tracking-widest uppercase opacity-80">Core Strategy.</h3>
                             <ul className="space-y-12">
                                {[
                                    { title: 'Clean Architecture', desc: 'Maintainable, scalable, and efficient codebases.', icon: '⚛️' },
                                    { title: 'Aesthetic Impact', desc: 'Interfaces built for humans, styled for perfection.', icon: '💎' },
                                    { title: 'Speed & Performance', desc: 'Clocking high scores with optimized bundles.', icon: '⚡' }
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-8 group/item transition-all duration-300 hover:translate-x-4">
                                        <div className="w-14 h-14 glass rounded-xl flex items-center justify-center shrink-0 text-xl border-white/5 shadow-2xl group-hover/item:border-indigo-500/20 transition-all">{item.icon}</div>
                                        <div>
                                            <h5 className="text-white font-semibold text-xl tracking-tight mb-2">{item.title}</h5>
                                            <p className="text-sm text-slate-400 leading-relaxed max-w-sm opacity-80">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                             </ul>
                        </div>
                        
                        {/* Background Decorative Element */}
                        <div className="absolute -inset-10 bg-indigo-500/5 blur-[100px] rounded-full -z-10 animate-pulse"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
