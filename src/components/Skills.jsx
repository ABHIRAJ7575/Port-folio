
import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-dark-lighter/30 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-accent-orange">Arsenal</span></h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">The tools and technologies I use to bring ideas to life.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-dark-card p-6 rounded-2xl border border-white/5 hover:border-accent-orange/50 hover:-translate-y-2 transition-all duration-300 group shadow-lg"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-gradient-to-br from-gray-800 to-black rounded-lg group-hover:from-accent-orange group-hover:to-red-600 transition-all duration-300">
                                    <skill.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-white">{skill.category}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {skill.items.map((item, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1 bg-white/5 text-gray-300 text-sm rounded-full border border-white/5 hover:bg-white/10 transition-colors"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
