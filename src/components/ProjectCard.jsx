
import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project }) => {
    return (
        <div className="group relative bg-dark-card rounded-2xl overflow-hidden border border-white/5 hover:border-accent-orange/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl shadow-black/50">
            {/* Image Placeholder with Watermark */}
            <div className="h-48 bg-gradient-to-br from-gray-800 to-black relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white/5 select-none">{project.title}</span>
                </div>
                {/*  Overlay on hover */}
                <div className="absolute inset-0 bg-accent-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-accent-orange transition-colors">{project.title}</h3>
                    <span className="text-xs px-2 py-1 bg-white/10 rounded text-gray-400">{project.type}</span>
                </div>

                <p className="text-gray-400 mb-6 text-sm line-clamp-3 leading-relaxed">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, index) => (
                        <span key={index} className="text-xs px-2 py-1 bg-dark-bg border border-white/10 rounded-md text-gray-300">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex gap-4">
                    <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-4 border border-accent-orange/50 text-accent-orange rounded-lg flex items-center justify-center gap-2 hover:bg-accent-orange hover:text-white transition-all duration-300 text-sm font-medium"
                    >
                        <Github className="w-4 h-4" /> View Code
                    </a>

                    {project.liveLink ? (
                        <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2 px-4 bg-white/5 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-colors text-sm font-medium"
                        >
                            <ExternalLink className="w-4 h-4" /> View Live
                        </a>
                    ) : (
                        <div className="flex-1 py-2 px-4 bg-white/5 text-gray-400 rounded-lg flex items-center justify-center gap-2 cursor-help group/tooltip relative text-sm font-medium">
                            <span>Coming-Soon</span>
                            {/* Tooltip */}
                            <span className="absolute bottom-full mb-2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap">
                                Deployment in progress...Be-Patient
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
