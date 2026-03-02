import { Link } from 'react-router-dom';

const GameCard = ({ game }) => {
    return (
        <Link
            to={`/play/${game.gID || game._id}`}
            state={{ game }}
            className="block h-full group relative overflow-hidden rounded-xl shadow-lg border border-transparent hover:border-blue/50 transition-all duration-300"
        >
            {/* Image fills the card */}
            <div className="absolute inset-0 bg-[#0a1a3a] flex items-center justify-center">
                <img
                    src={game.thumbnail}
                    alt={game.gname}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                />
            </div>

            {/* Hover Overlay with Title */}
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/98 via-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-end">
                <h3 className="font-[Quicksand] font-bold text-white text-[12px] md:text-[13px] leading-tight text-center drop-shadow-lg">
                    {game.gname}
                </h3>
            </div>

            {/* Category Badge (optional, small) */}
            <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded-[4px] bg-black/60 backdrop-blur-sm text-[8px] font-bold text-white uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {game.category}
            </div>
        </Link>
    );
};

export default GameCard;
