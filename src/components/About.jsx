
import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, Code, Zap } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="text-accent-orange">About</span> Me</h2>
                    <div className="w-20 h-1 bg-accent-orange mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="space-y-6 text-gray-300 leading-relaxed text-lg"
                    >
                        <p>
                            My journey in Computer Science Engineering started with curiosity but quickly turned into a passion. Before discovering the power of AI-assisted development, I was just learning the basics.
                        </p>
                        <p>
                            Everything changed when I integrated tools like <span className="text-white font-semibold">Gemini and Claude</span> into my workflow. They became my mentors, helping me bridge the gap between concept and reality.
                        </p>
                        <p>
                            Today, I specialize in <span className="text-accent-orange font-semibold">AI Full Stack Development</span>. I believe in working smarter, leveraging AI to handle the heavy lifting while I focus on architecture, creativity, and user experience.
                        </p>

                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <div className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-accent-orange/50 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-1">10+</h3>
                                <p className="text-sm text-gray-400">Projects Built</p>
                            </div>
                            <div className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-accent-orange/50 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-1">5+</h3>
                                <p className="text-sm text-gray-400">AI Tools Mastered</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 gap-6"
                    >
                        {[
                            { icon: User, title: "Collaborative", desc: "Human + AI synergy" },
                            { icon: Award, title: "Quality", desc: "Production-ready code" },
                            { icon: Code, title: "Clean Code", desc: "Maintainable & Scalable" },
                            { icon: Zap, title: "Fast", desc: "Rapid Development Cycle" }
                        ].map((item, index) => (
                            <div key={index} className="flex items-start gap-4 p-6 bg-dark-card rounded-xl border border-white/5 hover:border-accent-orange/30 hover:bg-white/5 transition-all duration-300 group">
                                <div className="p-3 bg-accent-orange/10 rounded-lg group-hover:bg-accent-orange/20 transition-colors">
                                    <item.icon className="w-6 h-6 text-accent-orange" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                                    <p className="text-gray-400 text-sm">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
