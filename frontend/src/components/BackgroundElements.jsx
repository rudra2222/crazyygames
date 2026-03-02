import React, { useEffect, useState, useRef } from 'react';
import { MousePointer2 } from 'lucide-react';

export const Cursor = () => {
    const cursorRef = useRef(null);
    const ringRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);

    // Use refs for coordinates to persist across effect re-runs (e.g., when isHovering changes)
    const pos = useRef({ x: -50, y: -50 });
    const ringPos = useRef({ x: -50, y: -50 });

    useEffect(() => {
        const move = (e) => {
            pos.current = { x: e.clientX, y: e.clientY };
            // Update main cursor immediately for zero latency
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) ${isHovering ? 'scale(1.5)' : 'scale(1)'}`;
            }
        };

        const checkHover = (e) => {
            const target = e.target;
            if (target.closest('a, button, .game-card, .sidebar-icon')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', move);
        window.addEventListener('mouseover', checkHover);
        window.addEventListener('mouseout', checkHover);

        let rafId;
        const loop = () => {
            // Smooth follow for ring
            // Lerp factor 0.15
            ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.05;
            ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.05;

            if (ringRef.current) {
                ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) ${isHovering ? 'scale(1.3)' : 'scale(1)'}`;
                ringRef.current.style.borderColor = isHovering ? '#00d4ff' : '#0059ff';
            }
            rafId = requestAnimationFrame(loop);
        }
        loop();

        return () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mouseover', checkHover);
            window.removeEventListener('mouseout', checkHover);
            cancelAnimationFrame(rafId);
        };
    }, [isHovering]);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-100 ease-out -ml-3 -mt-3 drop-shadow-[0_0_10px_#0059ff]"
            >
                <MousePointer2 className="w-6 h-6 text-blue fill-blue/20 rotate-[-15deg]" />
            </div>
            <div
                ref={ringRef}
                className="fixed top-0 left-0 w-9 h-9 border-[1.5px] border-sky rounded-full pointer-events-none z-[9998] transition-all duration-100 ease-out -ml-[18px] -mt-[18px]"
            />
        </>
    );
};

export const Stars = () => {
    // Generate static stars once
    const stars = Array.from({ length: 80 }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        delay: Math.random() * 5,
        duration: Math.random() * 3 + 2,
    }));

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {stars.map(s => (
                <div
                    key={s.id}
                    className="absolute bg-white rounded-full animate-twinkle"
                    style={{
                        top: `${s.top}%`,
                        left: `${s.left}%`,
                        width: `${s.size}px`,
                        height: `${s.size}px`,
                        '--d': `${s.duration}s`,
                        animationDelay: `${s.delay}s`,
                        opacity: Math.random() * 0.5 + 0.1
                    }}
                />
            ))}
        </div>
    );
};

export const Blobs = () => {
    return (
        <>
            <div className="fixed rounded-full filter blur-[80px] pointer-events-none z-0 animate-blob w-[400px] h-[400px] bg-blue/20 top-[-100px] left-[-100px]" />
            <div className="fixed rounded-full filter blur-[80px] pointer-events-none z-0 animate-blob w-[300px] h-[300px] bg-sky/15 bottom-[-50px] right-[-50px] animation-delay-[-4s]" />
            <div className="fixed rounded-full filter blur-[80px] pointer-events-none z-0 animate-blob w-[250px] h-[250px] bg-cyan/10 top-[40%] left-[50%] animation-delay-[-2s]" />
        </>
    );
};

const BackgroundElements = () => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    return (
        <>
            {!isTouchDevice && <Cursor />}
            <Stars />
            <Blobs />
            <div className="fixed inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.05)_2px,rgba(0,0,0,0.05)_4px)] pointer-events-none z-10" />
        </>
    );
};

export default BackgroundElements;