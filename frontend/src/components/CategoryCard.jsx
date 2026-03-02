import React from 'react';
import { Link } from 'react-router-dom';
import {
    Sword, Rocket, Gamepad2, Puzzle, Car,
    Crown, Brain, Crosshair, MousePointer2, Ghost, Sparkles
} from 'lucide-react';

const CategoryCard = ({ category, onClick }) => {
    const getCategoryConfig = (cat) => {
        const lower = cat.toLowerCase();
        switch (lower) {
            case 'action': return { icon: Sword, color: 'text-red-500', from: 'from-red-500/20', to: 'to-red-600/5', border: 'border-red-500/30' };
            case 'adventure': return { icon: Rocket, color: 'text-orange-500', from: 'from-orange-500/20', to: 'to-orange-600/5', border: 'border-orange-500/30' };
            case 'arcade': return { icon: Gamepad2, color: 'text-purple-500', from: 'from-purple-500/20', to: 'to-purple-600/5', border: 'border-purple-500/30' };
            case 'puzzle': return { icon: Puzzle, color: 'text-pink-500', from: 'from-pink-500/20', to: 'to-pink-600/5', border: 'border-pink-500/30' };
            case 'racing': return { icon: Car, color: 'text-yellow-400', from: 'from-yellow-400/20', to: 'to-yellow-500/5', border: 'border-yellow-400/30' };
            case 'rpg': return { icon: Crown, color: 'text-amber-500', from: 'from-amber-500/20', to: 'to-amber-600/5', border: 'border-amber-500/30' };
            case 'strategy': return { icon: Brain, color: 'text-blue-500', from: 'from-blue-500/20', to: 'to-blue-600/5', border: 'border-blue-500/30' };
            case 'shooter': return { icon: Crosshair, color: 'text-green-500', from: 'from-green-500/20', to: 'to-green-600/5', border: 'border-green-500/30' };
            case 'casual': return { icon: MousePointer2, color: 'text-teal-400', from: 'from-teal-400/20', to: 'to-teal-500/5', border: 'border-teal-400/30' };
            case 'horror': return { icon: Ghost, color: 'text-gray-400', from: 'from-gray-400/20', to: 'to-gray-500/5', border: 'border-gray-400/30' };
            default: return { icon: Sparkles, color: 'text-blue', from: 'from-blue/20', to: 'to-sky/5', border: 'border-blue/30' };
        }
    };

    const config = getCategoryConfig(category);
    const Icon = config.icon;

    const Content = (
        <>
            <div className={`p-4 rounded-full bg-black/40 mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className={`w-8 h-8 ${config.color}`} />
            </div>
            <span className="font-[Orbitron] text-xs font-bold text-white tracking-widest uppercase text-center">
                {category}
            </span>
        </>
    );

    const className = `flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br ${config.from} ${config.to} border ${config.border} hover:scale-105 hover:shadow-lg hover:shadow-blue/10 transition-all duration-300 group`;

    if (onClick) {
        return (
            <button onClick={() => onClick(category)} className={className}>
                {Content}
            </button>
        );
    }

    return (
        <Link to="/" state={{ category }} className={className}>
            {Content}
        </Link>
    );
};

export default CategoryCard;
