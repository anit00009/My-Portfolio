import React from 'react';
import { motion } from 'framer-motion';
import { 
    Code, 
    Layers, 
    Layout, 
    Terminal, 
    Database, 
    Sparkles, 
    Cpu, 
    Monitor 
} from 'lucide-react';
import { skills } from '../data/portfolioData';

const getIcon = (name) => {
    switch (name.toLowerCase()) {
        case 'react': return <Code size={24} />;
        case 'wordpress': return <Layout size={24} />;
        case 'ui/ux design': return <Monitor size={24} />;
        case 'tailwind css': return <Layers size={24} />;
        case 'javascript': return <Terminal size={24} />;
        default: return <Cpu size={24} />;
    }
};

const Skills = () => {
    return (
        <section id="skills" className="section-padding bg-slate-950 relative overflow-hidden">
            {/* Contrast Gradients */}
            <div className="absolute top-1/2 -left-32 w-96 h-96 bg-indigo-600/5 blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-1/2 -right-32 w-96 h-96 bg-rose-600/5 blur-[150px] animate-pulse delay-1000"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl md:text-8xl font-semibold text-white leading-tight uppercase tracking-tighter mb-8 text-center">
                        Technical <span className="brand-gradient">Mastery.</span>
                    </h2>
                    <p className="text-slate-300 text-sm font-semibold uppercase tracking-[0.25em] opacity-80 text-center">
                        Elite Digital Solutions Crafted with Precision.
                    </p>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="glass p-8 md:p-12 rounded-[24px] group transition-all duration-700 bg-white/2 hover:bg-white/[0.04] hover:translate-y-[-8px] hover:border-indigo-500/30 hover:shadow-[0_20px_50px_rgba(99,102,241,0.1)]"
                        >
                            <div className="flex justify-between items-start mb-12">
                                <div className="p-5 bg-white/5 border border-white/5 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-500 transition-all duration-500 shadow-xl group-hover:shadow-indigo-500/20 group-hover:scale-110">
                                    <div className="text-indigo-400 group-hover:text-white transition-colors">{getIcon(skill.name)}</div>
                                </div>
                                <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100 transition-opacity italic">Tech LVL.01</div>
                            </div>
                            
                            <h3 className="text-2xl font-semibold text-white mb-2 tracking-tight group-hover:translate-x-1 transition-transform">{skill.name}</h3>
                            <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-10 opacity-60 group-hover:text-indigo-300 transition-colors">{skill.category}</div>
                            
                            <div className="space-y-4">
                                <div className="h-0.5 w-full bg-white/5 rounded-full relative overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="absolute top-0 left-0 h-full bg-indigo-600 group-hover:bg-indigo-400 transition-colors shadow-indigo-500/20 shadow-lg"
                                    ></motion.div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[9px] uppercase font-semibold text-slate-500 tracking-widest opacity-40 group-hover:opacity-60 transition-opacity">Expertise</span>
                                    <span className="text-slate-300 text-xs font-semibold uppercase tracking-widest opacity-80 group-hover:text-white transition-colors">{skill.level}% Optimized</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
