
import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { contactInfo } from '../config/contact';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <h2 className="text-xl md:text-2xl text-accent-orange font-medium">Hello, I'm</h2>
                    <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                        Abhiraj Dixit
                    </h1>

                    <div className="text-2xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 h-[60px]">
                        <TypeAnimation
                            sequence={[
                                'AI Full Stack Developer',
                                1000,
                                'Building Intelligent Web Apps',
                                1000,
                                'MERN Stack Enthusiast',
                                1000,
                                'Problem Solver',
                                1000
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                        />
                    </div>

                    <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
                        Computer Science Engineer passionate about leveraging AI to build innovative web applications. Currently building production-ready applications with AI-assisted workflows.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-accent-orange to-red-600 text-white rounded-full font-medium hover:scale-105 transition-transform shadow-lg shadow-orange-500/25 flex items-center gap-2">
                            View My Work <ArrowRight className="w-5 h-5" />
                        </a>
                        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3 border border-accent-orange text-accent-orange rounded-full font-medium hover:bg-accent-orange hover:text-white transition-all duration-300">
                            Download Resume
                        </a>
                        <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a href={`mailto:${contactInfo.email}`} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
                            <Mail className="w-6 h-6" />
                        </a>
                    </div>
                </motion.div>

                {/* Right Content - Image Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center relative"
                >
                    <div className="relative w-72 h-72 md:w-96 md:h-96">
                        {/* Animated Border */}
                        <div className="absolute inset-0 rounded-full border-4 border-dashed border-accent-orange/30 animate-[spin_10s_linear_infinite]"></div>
                        <div className="absolute inset-2 rounded-full border-4 border-dashed border-primary-blue/30 animate-[spin_15s_linear_infinite_reverse]"></div>

                        {/* Image Container */}
                        <div className="absolute inset-4 rounded-full overflow-hidden bg-gradient-to-br from-dark-lighter to-dark-card shadow-2xl flex items-center justify-center group border-4 border-dark-card">
                            {/* NOTE: User needs to put image in public/profile-photo/me.jpg or similar */}
                            <img
                                src="/profile-photo/me.jpg"
                                alt="Abhiraj Dixit"
                                className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-500"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://ui-avatars.com/api/?name=Abhiraj+Dixit&background=0A0E27&color=fff&size=500";
                                }}
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-accent-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>

                        {/* Floating Badges */}
                        <div className="absolute top-10 -right-4 bg-dark-card/80 backdrop-blur-md p-3 rounded-xl border border-white/10 shadow-xl animate-bounce delay-1000">
                            <span className="text-2xl">🤖</span>
                        </div>
                        <div className="absolute bottom-10 -left-4 bg-dark-card/80 backdrop-blur-md p-3 rounded-xl border border-white/10 shadow-xl animate-bounce delay-[2000ms]">
                            <span className="text-2xl">💻</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
