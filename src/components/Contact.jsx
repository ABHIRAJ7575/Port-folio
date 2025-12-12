
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin } from 'lucide-react';
import { contactInfo } from '../config/contact';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-dark-lighter/30 relative">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's <span className="text-accent-orange">Connect</span></h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg">
                        Have a project in mind or want to discuss the future of AI? I'm always open to new opportunities and interesting conversations.
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">

                    {/* Email Card */}
                    <motion.a
                        href={`mailto:${contactInfo.email}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="flex-1 min-w-[300px] bg-dark-card p-8 rounded-2xl border border-white/5 hover:border-accent-orange/50 hover:-translate-y-2 transition-all duration-300 group shadow-lg"
                    >
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent-orange/10 transition-colors">
                            <Mail className="w-8 h-8 text-white group-hover:text-accent-orange transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Email Me</h3>
                        <p className="text-gray-400 group-hover:text-accent-orange transition-colors">{contactInfo.email}</p>
                    </motion.a>

                    {/* LinkedIn Card */}
                    <motion.a
                        href={contactInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="flex-1 min-w-[300px] bg-dark-card p-8 rounded-2xl border border-white/5 hover:border-accent-orange/50 hover:-translate-y-2 transition-all duration-300 group shadow-lg"
                    >
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent-orange/10 transition-colors">
                            <Linkedin className="w-8 h-8 text-white group-hover:text-accent-orange transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">LinkedIn</h3>
                        <p className="text-gray-400 group-hover:text-accent-orange transition-colors">Connect professionally</p>
                    </motion.a>

                    {/* GitHub Card */}
                    <motion.a
                        href={contactInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="flex-1 min-w-[300px] bg-dark-card p-8 rounded-2xl border border-white/5 hover:border-accent-orange/50 hover:-translate-y-2 transition-all duration-300 group shadow-lg"
                    >
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent-orange/10 transition-colors">
                            <Github className="w-8 h-8 text-white group-hover:text-accent-orange transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">GitHub</h3>
                        <p className="text-gray-400 group-hover:text-accent-orange transition-colors">Check out my code</p>
                    </motion.a>
                </div>

                <div className="mt-12 flex items-center justify-center gap-2 text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span>{contactInfo.location}</span>
                </div>
            </div>
        </section>
    );
};

export default Contact;
