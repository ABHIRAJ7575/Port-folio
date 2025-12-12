
import React from 'react';
import { ArrowUp } from 'lucide-react';
import { animateScroll as scroll } from 'react-scroll';

const Footer = () => {
    return (
        <footer className="bg-dark-card py-8 border-t border-white/5">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-center md:text-left">
                    <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Abhiraj Dixit. All rights reserved.</p>
                    <p className="text-gray-600 text-xs mt-1">Built with React + Tailwind + ❤️</p>
                </div>

                <button
                    onClick={() => scroll.scrollToTop()}
                    className="p-3 bg-white/5 rounded-full hover:bg-accent-orange hover:text-white transition-all duration-300 group"
                    aria-label="Back to top"
                >
                    <ArrowUp className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </button>
            </div>
        </footer>
    );
};

export default Footer;
