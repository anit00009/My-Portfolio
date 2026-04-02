import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Send, Phone, MapPin, CheckCircle, RefreshCcw } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
    const [status, setStatus] = useState('idle'); // idle, sending, success, error
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        // Note: You need to replace "YOUR_ACCESS_KEY_HERE" with a real key from https://web3forms.com/
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                access_key: "YOUR_ACCESS_KEY_HERE", // Replace this!
                name: formData.name,
                email: formData.email,
                subject: formData.subject || "Portfolio Inquiry",
                message: formData.message,
                from_name: "Portfolio Visitor",
            }),
        });

        const result = await response.json();
        if (result.success) {
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } else {
            console.log(result);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <section id="contact" className="section-padding bg-slate-950 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-5xl md:text-8xl font-semibold text-white leading-[0.85] uppercase tracking-tighter mb-10 text-center">
                        Establish <span className="brand-gradient">Contact.</span>
                    </h2>
                    <p className="text-slate-300 text-sm font-semibold uppercase tracking-[0.25em] opacity-80 text-center">
                        Ready to Architect Your Next Masterpiece.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-start">
                    <div className="space-y-12 md:space-y-16">
                        {[
                          { icon: <Mail size={22} />, title: 'EMAIL', value: personalInfo.email },
                          { icon: <Phone size={22} />, title: 'CONTACT', value: personalInfo.phone },
                          { icon: <MapPin size={22} />, title: 'LOCATION', value: personalInfo.location }
                        ].map((item, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.8 }}
                                className="flex items-center space-x-8 md:space-x-10 group"
                            >
                                <div className="w-14 h-14 md:w-16 md:h-16 glass rounded-2xl flex items-center justify-center shrink-0 border-white/5 bg-white/5 transition-all duration-300 group-hover:bg-indigo-600 group-hover:border-indigo-500 group-hover:scale-110">
                                    <div className="text-indigo-400 group-hover:text-white transition-colors">{item.icon}</div>
                                </div>
                                <div>
                                    <h3 className="text-[9px] font-semibold text-slate-500 uppercase tracking-[0.25em] mb-1.5 opacity-50 group-hover:opacity-100 transition-opacity">{item.title}</h3>
                                    <p className="text-lg md:text-xl font-semibold text-slate-200 tracking-tighter hover:text-white transition-colors">{item.value}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <form onSubmit={handleSubmit} className="p-8 md:p-12 glass-card space-y-12 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-32 bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none group-hover:opacity-100 opacity-50 transition-opacity"></div>
                            
                            <AnimatePresence>
                                {status === 'success' && (
                                    <motion.div 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-slate-950/98 flex flex-col items-center justify-center z-30 p-12 text-center"
                                    >
                                        <div className="w-20 h-20 md:w-24 md:h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-10 border border-green-500/20 shadow-2xl shadow-green-500/10 scale-110">
                                            <CheckCircle className="text-green-400" size={48} />
                                        </div>
                                        <h3 className="text-3xl md:text-4xl font-semibold text-white mb-6 tracking-tighter uppercase">Transmission Success.</h3>
                                        <p className="text-slate-300 text-[10px] font-semibold uppercase tracking-[0.2em] leading-relaxed opacity-60">System confirmed receipt. Anticipate response.</p>
                                        <motion.button
                                            whileHover={{ y: -2 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => setStatus('idle')}
                                            className="mt-12 px-10 py-4 bg-white/5 border border-white/5 rounded-lg text-[9px] font-bold text-slate-400 hover:text-white hover:bg-white/10 transition-all uppercase tracking-widest"
                                        >
                                           SEND ANOTHER
                                        </motion.button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="grid md:grid-cols-2 gap-10">
                                <div className="flex flex-col gap-4">
                                    <label className="text-[10px] uppercase font-semibold text-slate-500 tracking-[0.25em] px-1 opacity-50 group-focus-within:opacity-100 transition-opacity">Visitor Identity.</label>
                                    <input 
                                        required placeholder="Full Name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="brand-input"
                                    />
                                </div>
                                <div className="flex flex-col gap-4">
                                    <label className="text-[10px] uppercase font-semibold text-slate-500 tracking-[0.25em] px-1 opacity-50 group-focus-within:opacity-100 transition-opacity">Hash Email.</label>
                                    <input 
                                        type="email" required placeholder="name@domain.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="brand-input"
                                    />
                                </div>
                            </div>
                            
                            <div className="flex flex-col gap-4">
                                <label className="text-[10px] uppercase font-semibold text-slate-500 tracking-[0.25em] px-1 opacity-50 group-focus-within:opacity-100 transition-opacity">Message Content.</label>
                                <textarea 
                                    rows="6" required placeholder="Outline your project vision..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="brand-input resize-none"
                                ></textarea>
                            </div>

                            <div className="flex justify-start">
                                <motion.button 
                                    disabled={status === 'sending'}
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`brand-btn !px-12 md:!px-16 !py-4 md:!py-5 shadow-2xl shadow-indigo-600/10 ${status === 'sending' ? 'opacity-50 !cursor-not-allowed' : ''}`}
                                >
                                    {status === 'sending' && <RefreshCcw className="animate-spin" size={18} />}
                                    <span>{status === 'sending' ? 'SYNCING...' : 'ESTABLISH LINK'}</span>
                                    {status === 'idle' && <Send size={18} />}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
