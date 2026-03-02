import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div className="relative w-full py-20 mb-4 flex flex-col items-center text-center">
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-cyan text-[11px] font-bold tracking-[8px] uppercase mb-6 opacity-60"
            >
                CRAZYY GAMES
            </motion.p>

            <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="font-[Orbitron] text-2xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 px-4"
            >
                <span className="bg-gradient-to-r from-white via-white to-white/30 bg-clip-text text-transparent block md:inline">
                    UNLEASH YOUR
                </span>
                <span className="text-blue md:ml-4 drop-shadow-[0_0_20px_rgba(0,89,255,0.4)] block md:inline mt-2 md:mt-0">
                    INNER GAMER
                </span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-[16px] text-muted/50 max-w-[600px] leading-relaxed font-medium italic"
            >
                "Where every match is a new adventure in the wildest corner of the galaxy."
            </motion.p>
        </div>
    );
};

export default Hero;
