
import React from 'react';
import { Github, ExternalLink, Sparkles } from 'lucide-react';

const AIProjectCard = ({ project }) => {
    return (
        <div className="group relative rounded-2xl p-[3px] overflow-hidden hover:-translate-y-2 transition-transform duration-300">
            {/* Animated Border Gradient */}
            <div className="absolute inset-0 animate-border-rotate bg-[length:400%_400%]"
                style={{
                    background: 'linear-gradient(90deg, #006400, #00008B, #008000, #000080)',
                    backgroundSize: '200% 200%',
                    animation: 'border-rotate 4s linear infinite' // Custom keyframe defined in config
                }}
            ></div>

            {/* Glowing Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-900/50 to-blue-900/50 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Content Container */}
            <div className="relative h-full bg-dark-card rounded-xl overflow-hidden md:flex">
                {/* Visual Side */}
                <div className="md:w-2/5 bg-gradient-to-br from-gray-900 to-black flex items-center justify-center relative p-8 group-hover:scale-105 transition-transform duration-500 origin-left">
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-green-600 to-blue-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
                        <Sparkles className="w-3 h-3" /> AI POWERED
                    </div>
                    <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500 select-none">AI</span>
                </div>

                {/* Details Side */}
                <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-400">
                        {project.title}
                    </h3>

                    <p className="text-gray-300 mb-6 leading-relaxed">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                        {project.techStack.map((tech, index) => (
                            <span key={index} className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-md text-green-300/80">
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="flex gap-4">
                        <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-2 border border-green-500/50 text-green-400 rounded-lg flex items-center gap-2 hover:bg-green-500/10 transition-all duration-300 font-medium"
                        >
                            <Github className="w-4 h-4" /> View Code
                        </a>

                        <div className="px-6 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg flex items-center gap-2 opacity-80 cursor-not-allowed">
                            <span>🤖 AI Processing...</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIProjectCard;
