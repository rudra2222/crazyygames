import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import logo from '../assets/crazyy_game_blue_black_trans_1.png';
import onlyLogo from '../assets/onlyLogo.png';
import {
    Home, Gamepad2, Sword, Puzzle, Car, Zap, Brain,
    Trophy, MousePointer2, Ghost, Crosshair, Crown,
    Sparkles, Flame, Rocket, LogIn, UserPlus, LogOut,
    Newspaper, ShieldAlert, X as CloseIcon
} from 'lucide-react';

const Sidebar = ({ isOpen, categories = [], selectedCategory, onSelectCategory, onAuthClick, user, onLogout, onClose }) => {
    const handleLogout = () => {
        onLogout();
    };

    // Map categories to specific icons and colors
    const getCategoryConfig = (cat) => {
        const lower = cat.toLowerCase();
        switch (lower) {
            case 'all': return { icon: Home, color: 'text-cyan', bg: 'group-hover:bg-cyan/10' };
            case 'action': return { icon: Sword, color: 'text-red-500', bg: 'group-hover:bg-red-500/10' };
            case 'adventure': return { icon: Rocket, color: 'text-orange-500', bg: 'group-hover:bg-orange-500/10' };
            case 'arcade': return { icon: Gamepad2, color: 'text-purple-500', bg: 'group-hover:bg-purple-500/10' };
            case 'puzzle': return { icon: Puzzle, color: 'text-pink-500', bg: 'group-hover:bg-pink-500/10' };
            case 'racing': return { icon: Car, color: 'text-yellow-400', bg: 'group-hover:bg-yellow-400/10' };
            case 'rpg': return { icon: Crown, color: 'text-amber-500', bg: 'group-hover:bg-amber-500/10' };
            case 'strategy': return { icon: Brain, color: 'text-blue-500', bg: 'group-hover:bg-blue-500/10' };
            case 'shooter': return { icon: Crosshair, color: 'text-green-500', bg: 'group-hover:bg-green-500/10' };
            case 'casual': return { icon: MousePointer2, color: 'text-teal-400', bg: 'group-hover:bg-teal-400/10' };
            case 'horror': return { icon: Ghost, color: 'text-gray-400', bg: 'group-hover:bg-gray-400/10' };
            default: return { icon: Sparkles, color: 'text-blue', bg: 'group-hover:bg-blue/10' };
        }
    };

    return (
        <>
            {/* Mobile Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] md:hidden"
                    />
                )}
            </AnimatePresence>

            <div
                className={`fixed left-0 top-0 h-screen bg-[rgba(0,8,20,0.95)] border-r border-border backdrop-blur-md z-[100] transition-all duration-300 ease-in-out group/sidebar overflow-hidden flex flex-col
                    ${isOpen ? 'w-64 translate-x-0' : 'w-20 -translate-x-full md:translate-x-0 hover:w-64'}
                `}
            >
                {/* Logo Section */}
                <div className="h-24 flex items-center justify-between px-4 border-b border-border mb-2 overflow-hidden flex-shrink-0">
                    <Link to="/" className="flex items-center justify-center cursor-none relative h-16 flex-1">
                        {/* Compact Logo - Visible by default, fades out on sidebar hover or when open */}
                        <img
                            src={onlyLogo}
                            alt="Crazyy Games"
                            className={`h-12 w-auto absolute transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'group-hover/sidebar:opacity-0'}`}
                        />
                        {/* Full Logo - Hidden by default, fades in on sidebar hover or when open */}
                        <img
                            src={logo}
                            alt="Crazyy Games"
                            className={`h-35 w-35 absolute content-center transition-opacity duration-300 brightness-110 ${isOpen ? 'opacity-100' : 'opacity-0 group-hover/sidebar:opacity-100'}`}
                        />
                    </Link>
                    {/* Mobile Close Button */}
                    <button
                        onClick={onClose}
                        className="md:hidden p-2 hover:bg-white/5 rounded-xl transition-colors ml-auto"
                    >
                        <CloseIcon className="w-6 h-6 text-white" />
                    </button>
                </div>

                {/* Auth Buttons */}
                <div className="px-3 py-4 border-b border-border space-y-2 flex-shrink-0">
                    {!user ? (
                        <>
                            <button
                                onClick={() => onAuthClick('signup')}
                                className="w-full h-12 flex items-center px-3 rounded-xl bg-surface hover:bg-white/10 transition-colors group/btn overflow-hidden"
                            >
                                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                                    <UserPlus className="w-5 h-5 text-sky" />
                                </div>
                                <span className={`ml-3 font-[Quicksand] font-700 text-[13px] text-white whitespace-nowrap transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 group-hover/sidebar:opacity-100'}`}>
                                    Join Now
                                </span>
                            </button>
                            <button
                                onClick={() => onAuthClick('login')}
                                className="w-full h-12 flex items-center px-3 rounded-xl border border-blue/30 hover:bg-blue/10 transition-colors group/btn overflow-hidden"
                            >
                                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                                    <LogIn className="w-5 h-5 text-blue" />
                                </div>
                                <span className={`ml-3 font-[Quicksand] font-700 text-[13px] text-white whitespace-nowrap transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 group-hover/sidebar:opacity-100'}`}>
                                    Sign In
                                </span>
                            </button>
                        </>
                    ) : (
                        <div className="space-y-2">
                            <div className="flex items-center px-3 h-12 rounded-xl bg-blue/10 border border-blue/20 overflow-hidden">
                                <div className="w-8 h-8 flex items-center justify-center bg-blue rounded-lg flex-shrink-0 font-bold text-white uppercase">
                                    {user.username.charAt(0)}
                                </div>
                                <div className={`ml-3 flex flex-col transition-opacity overflow-hidden ${isOpen ? 'opacity-100' : 'opacity-0 group-hover/sidebar:opacity-100'}`}>
                                    <span className="text-white font-[Quicksand] font-bold text-xs truncate uppercase tracking-wider">{user.username}</span>
                                    <span className="text-[10px] text-blue font-bold uppercase tracking-widest">{user.role}</span>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full h-10 flex items-center px-3 rounded-xl hover:bg-red-500/10 text-muted hover:text-red-400 transition-colors group/btn overflow-hidden"
                            >
                                <LogOut className="w-4 h-4 flex-shrink-0" />
                                <span className={`ml-4 text-[12px] font-bold whitespace-nowrap transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 group-hover/sidebar:opacity-100'}`}>
                                    Logout
                                </span>
                            </button>
                        </div>
                    )}
                </div>

                <div className="px-3 py-4 border-b border-border space-y-2 flex-shrink-0">
                    <Link
                        to="/blogs"
                        className="w-full h-12 flex items-center px-3 rounded-xl hover:bg-white/5 transition-colors group/btn overflow-hidden"
                    >
                        <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                            <Newspaper className="w-5 h-5 text-gray-400 group-hover/btn:text-blue transition-colors" />
                        </div>
                        <span className={`ml-3 font-[Quicksand] font-700 text-[13px] text-white whitespace-nowrap transition-opacity uppercase tracking-widest ${isOpen ? 'opacity-100' : 'opacity-0 group-hover/sidebar:opacity-100'}`}>
                            News & Blogs
                        </span>
                    </Link>

                    {user?.role === 'admin' && (
                        <Link
                            to="/admin/blogs"
                            className="w-full h-12 flex items-center px-3 rounded-xl bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all group/btn overflow-hidden"
                        >
                            <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                                <span className="material-symbols-outlined text-amber-500 text-xl">shield_person</span>
                            </div>
                            <span className={`ml-3 font-[Quicksand] font-700 text-[13px] text-white whitespace-nowrap transition-opacity uppercase tracking-widest font-black ${isOpen ? 'opacity-100' : 'opacity-0 group-hover/sidebar:opacity-100'}`}>
                                Admin Panel
                            </span>
                        </Link>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto py-4 scrollbar-hide">
                    {categories.map((category) => {
                        const { icon: Icon, color, bg } = getCategoryConfig(category);
                        const isActive = selectedCategory === category;

                        return (
                            <button
                                key={category}
                                onClick={() => onSelectCategory(category)}
                                className={`w-full flex items-center h-14 px-6 relative group transition-colors duration-200
                                    ${isActive ? 'bg-surface' : 'hover:bg-surface'}
                                `}
                            >
                                {/* Active/Hover Indicator Line */}
                                <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-200
                                    ${isActive ? 'bg-blue' : 'bg-transparent group-hover:bg-sky'}
                                `} />

                                {/* Icon */}
                                <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-300 mr-2 ${isActive ? 'bg-surface shadow-[0_0_10px_rgba(0,89,255,0.2)]' : ''}`}>
                                    <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? color : `text-muted group-hover:${color}`}`} />
                                </div>

                                {/* Label - Hidden by default, visible on hover */}
                                <span
                                    className={`ml-4 font-[Quicksand] font-bold text-[14px] whitespace-nowrap transition-all duration-300 transform 
                                        ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 group-hover/sidebar:opacity-100 group-hover/sidebar:translate-x-0'}
                                        ${isActive ? 'text-white' : 'text-muted group-hover:text-text'}
                                    `}
                                >
                                    {category}
                                </span>

                                {/* Hot/New Badge logic similar to first pic if needed, usually passed in props but we'll mock for 'All' */}
                                {category === 'All' && (
                                    <FlamingIcon className={`ml-auto w-4 h-4 text-orange-500 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 group-hover/sidebar:opacity-100'}`} />
                                )}
                            </button>
                        );
                    })}
                </div>

            </div>
        </>
    );
};

// Helper for the flaming icon
const FlamingIcon = ({ className }) => <Flame className={className} />;

export default Sidebar;
