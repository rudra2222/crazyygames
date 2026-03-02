import React from 'react';
import { Link } from 'react-router-dom';
import {
    Twitter, Youtube, Send, Github,
    ShieldCheck, HelpCircle, Mail, Globe,
    Gamepad2, Sparkles, ChevronRight
} from 'lucide-react';
import logo from '../assets/crazyy_game_blue_black_trans_1.png';
import BlogSection from './BlogSection';

const Footer = ({ onSelectCategory, categories = [] }) => {
    const currentYear = new Date().getFullYear();

    const handleCategoryClick = (cat) => {
        if (onSelectCategory) {
            onSelectCategory(cat);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Filter out "All" and take top 8 categories for the footer
    const footerCategories = categories.filter(cat => cat !== "All").slice(0, 8);

    return (
        <footer className="relative mt-20 border-t border-white/5 bg-[rgba(2,6,23,0.8)] backdrop-blur-xl pt-20 pb-10 overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue/5 rounded-full blur-[100px] -z-10" />
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky/5 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-8 mb-20">
                    {/* Brand Section */}
                    <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
                        <Link to="/" className="flex items-center space-x-3 group w-fit">
                            <img src={logo} alt="Crazyy Games" className="h-20 md:h-25 w-auto brightness-110 group-hover:scale-105 transition-transform duration-300" />
                        </Link>
                        <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-xs font-[Quicksand]">
                            The ultimate destination for discovery through play. Experience thousands of free, instant-play games from our elite collection.
                        </p>
                    </div>

                    {/* Quick Explore */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h4 className="text-white font-[Orbitron] font-black tracking-widest text-xs uppercase mb-8 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-blue" />
                            Explore
                        </h4>
                        <ul className="space-y-4 font-[Quicksand] w-full">
                            {footerCategories.map((item) => (
                                <li key={item}>
                                    <button
                                        onClick={() => handleCategoryClick(item)}
                                        className="text-gray-400 hover:text-blue text-sm transition-all duration-300 flex items-center justify-center md:justify-start group w-full hover:translate-x-1"
                                    >
                                        <ChevronRight className="w-3 h-3 scale-0 group-hover:scale-100 group-hover:mr-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                                        {item}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support & Legal */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h4 className="text-white font-[Orbitron] font-black tracking-widest text-xs uppercase mb-8 flex items-center gap-2">
                            <HelpCircle className="w-4 h-4 text-sky" />
                            Support
                        </h4>
                        <ul className="space-y-4 font-[Quicksand] w-full">
                            {[
                                { label: 'About Us', path: '/support/about' },
                                { label: 'Contact Center', path: '/support/contact' },
                                { label: 'Privacy Policy', path: '/support/privacy' }
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link to={item.path} className="text-gray-400 hover:text-sky text-sm transition-all duration-300 flex items-center justify-center md:justify-start group hover:translate-x-1">
                                        <ChevronRight className="w-3 h-3 scale-0 group-hover:scale-100 group-hover:mr-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Blog Section */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <BlogSection />
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-xs font-bold font-[Quicksand] tracking-widest uppercase">
                        © {currentYear} CRAZYY GAMES. ALL RIGHTS RESERVED.
                    </p>

                    <div className="flex items-center gap-6 text-[10px] font-bold text-gray-500 font-[Quicksand] tracking-[0.2em] uppercase">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-500" />
                            <span>100% Safe & Secure</span>
                        </div>
                        <div className="hidden lg:flex items-center gap-2">
                            <Globe className="w-4 h-4" />
                            <span>EN / IN</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
