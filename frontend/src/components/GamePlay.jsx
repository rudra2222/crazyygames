import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
    ChevronLeft, Sword, Rocket, Gamepad2, Puzzle, Car,
    Crown, Brain, Crosshair, MousePointer2, Ghost, Sparkles,
    Flame, Maximize2, X
} from 'lucide-react';
import { fetchGames } from '../services/api';

import GameCard from './GameCard';
import CategoryCard from './CategoryCard';
import PromoBanner from './PromoBanner';
import thopQuizBanner from '../assets/thopquiz.png';
import puduGameBanner from '../assets/pudugame.png';

const GamePlay = ({ games = [], categories = [] }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const game = location.state?.game;

    const [isFullscreen, setIsFullscreen] = React.useState(false);
    const iframeRef = React.useRef(null);

    // Scroll to top when game changes
    useEffect(() => {
        window.scrollTo(0, 0);
        setIsFullscreen(false);
    }, [game]);

    const handleToggleFullscreen = () => {
        const container = iframeRef.current?.parentElement;
        if (!container) return;

        if (!document.fullscreenElement) {
            container.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable full-screen mode: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    if (!game) {
        return (
            <div className="pt-32 text-center text-white">
                <h2 className="text-2xl font-[Orbitron]">No Game Selected</h2>
                <button
                    onClick={() => navigate('/')}
                    className="mt-4 px-6 py-2 bg-blue rounded-full font-bold hover:scale-105 transition-transform"
                >
                    Back to Gallery
                </button>
            </div>
        );
    }

    // List ALL related games
    const sideGames = games
        .filter(g => (g._id || g.gID) !== (game._id || game.gID) && g.category === game.category);

    const bottomGames = games
        .filter(g => (g._id || g.gID) !== (game._id || game.gID));

    const displayCategories = categories.filter(c => c !== "All");

    const promoLink1 = "https://play2495.thopquiz.com/start";
    const promoLink2 = "https://play2495.pudugame.com/start";

    // Helper to chunk games for interleaving banners
    const chunkArray = (arr, size) => {
        const chunks = [];
        for (let i = 0; i < arr.length; i += size) {
            chunks.push(arr.slice(i, i + size));
        }
        return chunks;
    };

    const bottomChunks = chunkArray(bottomGames, 15); // Show 15 games per section

    return (
        <main className="min-h-screen w-full flex flex-col ml-0 md:ml-20 transition-all duration-300 bg-background relative z-[70] pt-16 md:pt-0">
            {/* Action Bar */}
            <div className={`h-14 flex items-center justify-between px-6 bg-surface/50 backdrop-blur-md border-b border-border relative md:sticky md:top-0 z-[110] transition-transform duration-300 ${isFullscreen ? '-translate-y-full px-0' : 'translate-y-0'}`}>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="p-2 hover:bg-surface rounded-full text-white transition-colors flex items-center gap-3 group"
                    >
                        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform mr-1" />
                        <span className="font-bold text-sm hidden md:inline">Exit Game</span>
                    </button>
                    <div className="h-6 w-[1px] bg-border mx-2" />
                    <h1 className="font-[Orbitron] text-white font-bold text-xs md:text-sm truncate max-w-[200px] md:max-w-none">
                        {game.gname}
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleToggleFullscreen}
                        className="flex items-center gap-2 px-4 py-1.5 bg-blue/20 hover:bg-blue/30 border border-blue/40 rounded-lg text-blue text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105"
                    >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Play Fullscreen
                    </button>
                    <span className="text-[10px] uppercase tracking-widest text-muted font-bold px-2 py-1 bg-black/40 rounded border border-border hidden sm:block">
                        {game.category}
                    </span>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-[1600px] mx-auto w-full">
                {/* Left Side: Game + Bottom Sections */}
                <div className="flex-1 flex flex-col gap-12">
                    {/* Game Canvas / Iframe */}
                    <div className={`aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-border group relative transition-all duration-500 ${isFullscreen ? 'fixed inset-0 z-[200] rounded-none border-none' : ''}`}>
                        <iframe
                            ref={iframeRef}
                            src={game.gUrl}
                            title={game.gname}
                            className="w-full h-full border-none"
                            allowFullScreen
                            allow="autoplay; gamepad; fullscreen"
                        />

                        {/* Fullscreen Exit Button Overlay */}
                        {isFullscreen && (
                            <button
                                onClick={handleToggleFullscreen}
                                className="fixed top-6 right-6 z-[210] p-3 bg-black/50 hover:bg-red-500/80 backdrop-blur-md rounded-full text-white transition-all transform hover:scale-110 border border-white/10 group/exit"
                                title="Exit Fullscreen"
                            >
                                <X className="w-6 h-6 group-hover/exit:rotate-90 transition-transform" />
                            </button>
                        )}

                        {/* Fullscreen Controls Help Overlay - Visible briefly on enter */}
                        <div className={`absolute inset-0 pointer-events-none flex items-center justify-center transition-opacity duration-1000 ${isFullscreen ? 'opacity-0' : 'opacity-0'}`}>
                            <div className="bg-black/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 text-white font-bold tracking-widest uppercase text-xs">
                                Fullscreen Mode Active
                            </div>
                        </div>
                    </div>

                    {/* Interleaved Bottom Sections */}
                    <div className="flex flex-col gap-12">
                        {bottomChunks.map((chunk, index) => (
                            <React.Fragment key={index}>
                                <section>
                                    <h2 className="text-2xl font-[Orbitron] font-bold text-white mb-6 flex items-center gap-4">
                                        <span className="text-blue mr-2">{index === 0 ? "✨" : "🎮"}</span>
                                        {index === 0 ? "More Games to Explore" : "Keep Scrolling for Fun"}
                                    </h2>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
                                        {chunk.map(g => (
                                            <div key={g._id || g.gID} className="h-40">
                                                <GameCard game={g} />
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Row Banner between chunks */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-2xl bg-surface/30 border border-border backdrop-blur-sm">
                                    <PromoBanner href={promoLink1} src={thopQuizBanner} alt="Thop Quiz" />
                                    <PromoBanner href={promoLink2} src={puduGameBanner} alt="Pudu Game" />
                                </div>
                            </React.Fragment>
                        ))}
                    </div>

                    {/* Section: Browse Categories */}
                    <section className="pb-12">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-[Orbitron] font-bold text-white flex items-center gap-4">
                                <span className="text-blue mr-2">📂</span>
                                Browse by Category
                            </h2>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
                            {displayCategories.map(cat => (
                                <CategoryCard key={cat} category={cat} />
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Side: Related Games Sidebar */}
                <aside className="lg:w-80 flex flex-col gap-8">


                    {/* Interleaved Sidebar content */}
                    <div className="flex flex-col gap-8">
                        {/* First set of side games */}
                        <div className="grid grid-cols-2 gap-3">
                            {sideGames.slice(0, 4).map(g => (
                                <div key={g._id || g.gID} className="aspect-square">
                                    <GameCard game={g} />
                                </div>
                            ))}
                        </div>

                        {/* First sidebar promo */}
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue/20 to-sky/20 border border-blue/30 backdrop-blur-sm flex flex-col gap-4">
                            <p className="text-xs font-bold text-white uppercase tracking-widest opacity-60">Sponsored</p>
                            <PromoBanner href={promoLink1} src={thopQuizBanner} alt="Thop Quiz" />
                        </div>

                        {/* Second set of side games */}
                        <div className="grid grid-cols-2 gap-3">
                            {sideGames.slice(4, 8).map(g => (
                                <div key={g._id || g.gID} className="aspect-square">
                                    <GameCard game={g} />
                                </div>
                            ))}
                        </div>

                        {/* Second sidebar promo */}
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-sky/20 to-blue/20 border border-sky/30 backdrop-blur-sm flex flex-col gap-4">
                            <p className="text-xs font-bold text-white uppercase tracking-widest opacity-60">Featured</p>
                            <PromoBanner href={promoLink2} src={puduGameBanner} alt="Pudu Game" />
                        </div>

                        {/* Remaining side games */}
                        <div className="grid grid-cols-2 gap-3">
                            {sideGames.slice(8).map(g => (
                                <div key={g._id || g.gID} className="aspect-square">
                                    <GameCard game={g} />
                                </div>
                            ))}
                        </div>

                        {/* One more final sticky promo? */}
                        <div className="sticky top-[500px]">
                            <div className="p-4 rounded-2xl bg-surface border border-border flex flex-col gap-4">
                                <PromoBanner href={promoLink1} src={thopQuizBanner} alt="Thop Quiz" />
                                <PromoBanner href={promoLink2} src={puduGameBanner} alt="Pudu Game" />
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default GamePlay;
