
import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Code2 } from 'lucide-react';
import clsx from 'clsx';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Projects', to: 'projects' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className={clsx(
            "fixed w-full z-50 transition-all duration-300",
            scrolled ? "bg-dark-bg/80 backdrop-blur-md border-b border-white/10 py-4 shadow-lg" : "bg-transparent py-6"
        )}>
            <div className="container mx-auto px-6 flex justify-between items-center">

                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer group">
                    <Code2 className="text-accent-orange w-8 h-8 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        ABHIRAJ
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            spy={true}
                            smooth={true}
                            offset={-100}
                            duration={500}
                            className="text-gray-300 hover:text-accent-orange cursor-pointer font-medium transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-orange transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}
                    <a
                        href="/resume.pdf"
                        className="px-6 py-2 border border-accent-orange text-accent-orange rounded-full hover:bg-accent-orange hover:text-white transition-all duration-300 font-medium"
                    >
                        Resume
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={clsx(
                "md:hidden fixed inset-y-0 right-0 w-64 bg-dark-card/95 backdrop-blur-xl transform transition-transform duration-300 ease-in-out z-40 flex flex-col justify-center items-center gap-8 border-l border-white/10",
                isOpen ? "translate-x-0" : "translate-x-full"
            )}>
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        to={link.to}
                        spy={true}
                        smooth={true}
                        offset={-70}
                        duration={500}
                        onClick={() => setIsOpen(false)}
                        className="text-xl text-gray-300 hover:text-accent-orange font-medium cursor-pointer"
                    >
                        {link.name}
                    </Link>
                ))}
                <a
                    href="/resume.pdf"
                    className="px-8 py-3 border border-accent-orange text-accent-orange rounded-full hover:bg-accent-orange hover:text-white transition-all duration-300 font-medium"
                >
                    Resume
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
