import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Twitter, Dribbble } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-xl py-4 shadow-xl border-b border-white/5' : 'bg-transparent py-8'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <motion.a 
                    href="#home"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-semibold bg-gradient-to-r from-indigo-500 to-rose-500 bg-clip-text text-transparent tracking-tighter"
                >
                    {personalInfo.name.toUpperCase()}<span className="text-white">.</span>
                </motion.a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-10">
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            className="text-slate-400 hover:text-white transition-colors text-xs font-semibold tracking-widest uppercase"
                        >
                            {link.name}
                        </motion.a>
                    ))}
                </div>

                {/* Desktop Socials */}
                <div className="hidden md:flex items-center space-x-5">
                    {Object.entries(personalInfo.socials).slice(0, 2).map(([key, url]) => (
                        <motion.a 
                            key={key}
                            href={url} 
                            target="_blank"
                            whileHover={{ scale: 1.1, color: '#f8fafc' }}
                            className="text-slate-500 transition-colors"
                        >
                            {key === 'github' ? <Github size={18} /> : <Linkedin size={18} />}
                        </motion.a>
                    ))}
                    <motion.a 
                        href="#contact"
                        whileHover={{ scale: 1.02 }}
                        className="brand-btn !px-6 !py-2.5 !text-[10px]"
                    >
                        Hire Me
                    </motion.a>
                </div>

                {/* Mobile Menu Toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-slate-950 border-b border-white/5"
                    >
                        <div className="px-4 py-8 flex flex-col space-y-6">
                            {navLinks.map((link) => (
                                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-xl font-semibold text-white hover:text-indigo-400">
                                    {link.name.toUpperCase()}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
