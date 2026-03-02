import { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import GameCard from './components/GameCard';
import BackgroundElements from './components/BackgroundElements';
import GamePlay from './components/GamePlay';
import AuthSection from './components/AuthSection';
import Footer from './components/Footer';
import CategoryCard from './components/CategoryCard';
import PromoBanner from './components/PromoBanner';
import SupportPage from './components/SupportPage';
import BlogPage from './components/BlogPage';
import BlogsList from './components/BlogsList';
import AdminPanel from './components/AdminPanel';
import { Menu, X } from 'lucide-react';
import { fetchGames } from './services/api';
import thopQuizBanner from './assets/thopquiz.png';
import onlyLogo from './assets/onlyLogo.png';
import logo from './assets/crazyy_game_blue_black_trans_1.png';
import puduGameBanner from './assets/pudugame.png';

function AppContent() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [view, setView] = useState('home'); // 'home' or 'auth'
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const loadGames = async () => {
      try {
        const data = await fetchGames();
        setGames(data);
      } catch (error) {
        console.error("Failed to load games", error);
      } finally {
        setLoading(false);
      }
    };
    loadGames();
  }, []);

  // Return to home when location changes (except when clicking login)
  useEffect(() => {
    if (view === 'auth' && location.pathname !== '/') {
      setView('home');
    }
  }, [location.pathname]);

  const categories = ["All", ...new Set(games.map((game) => game.category)
    .filter(cat => cat && cat !== "Racing" && cat !== "Shooting" && cat !== "Shooter"))];

  const filteredGames = selectedCategory === "All"
    ? games
    : games.filter((game) => game.category === selectedCategory);

  const featuredGame = games.length > 0 ? games[0] : null;

  const handleAuthClick = (mode) => {
    setAuthMode(mode);
    setView('auth');
    setIsSidebarOpen(false);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setView('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setView('home');
  };

  const sections = useMemo(() => {
    if (games.length === 0) return [];

    const shuffle = (array) => {
      const newArr = [...array];
      for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
      }
      return newArr;
    };

    const getFilledSection = (startIndex, count) => {
      if (games.length === 0) return [];
      const pool = games.length < 50 ? [...games, ...games, ...games, ...games] : games;
      const result = [];
      for (let i = 0; i < count; i++) {
        result.push(pool[(startIndex + i) % pool.length]);
      }
      return result;
    };

    return [
      { title: "Trending Now", emoji: "🔥", games: getFilledSection(0, 24) },
      { title: "Editor's Choice", emoji: "⭐", games: shuffle(getFilledSection(24, 24)) },
      { title: "New Releases", emoji: "✨", games: shuffle(getFilledSection(48, 24)) },
      { title: "Popular Games", emoji: "🌟", games: shuffle(getFilledSection(72, 24)) },
      { title: "Action Zone", emoji: "💥", games: shuffle(getFilledSection(96, 24)) },
      { title: "Adventure Time", emoji: "🗺️", games: shuffle(getFilledSection(120, 24)) },
      { title: "Puzzle & Skill", emoji: "🧩", games: shuffle(getFilledSection(144, 24)) },
      { title: "Recommended for You", emoji: "🎯", games: shuffle([...games]).slice(0, 50) },
    ];
  }, [games]);

  const renderGameGrid = (gameList, title, emoji) => (
    <section key={title} className="mb-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-[Orbitron] font-bold text-white flex items-center gap-4">
          <span className="text-blue mr-2 group-hover:scale-110 transition-transform duration-300">{emoji}</span>
          <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">{title}</span>
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-9 gap-3 md:gap-4 auto-rows-[110px] md:auto-rows-[140px]">
        {gameList.map((game, index) => {
          let spanClass = "col-span-1";
          // Exactly 4 Big Squares (2x2) per section
          const bigIndices = [0, 4, 14, 20];
          if (bigIndices.includes(index) && index + 4 < gameList.length) {
            spanClass = "col-span-2 row-span-2";
          }

          return (
            <div
              key={`${title}-${game.gID || game._id}-${index}`}
              className={`relative group ${spanClass}`}
            >
              <GameCard game={game} />
            </div>
          );
        })}
      </div>
    </section>
  );

  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  return (
    <div className={`min-h-screen text-text font-[Quicksand] selection:bg-blue selection:text-white ${!isTouchDevice ? 'cursor-none' : ''}`}>
      <BackgroundElements />
      <Sidebar
        isOpen={isSidebarOpen}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          setView('home');
          setIsSidebarOpen(false);
          navigate('/');
        }}
        onAuthClick={handleAuthClick}
        user={user}
        onLogout={handleLogout}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Mobile Top Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[rgba(0,8,20,0.95)] backdrop-blur-md border-b border-white/5 z-[80] flex items-center px-4">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 hover:bg-white/5 rounded-xl transition-colors mr-2"
        >
          <Menu className="w-6 h-6 text-white" />
        </button>
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Logo" className="h-20 w-auto brightness-110" />
        </Link>
      </div>

      <Routes>
        <Route path="/" element={
          <main className="pt-24 pb-12 px-4 md:px-8 ml-0 md:ml-20 transition-all duration-300 min-h-screen">
            <div className="max-w-7xl mx-auto">
              {view === 'auth' ? (
                <AuthSection
                  initialMode={authMode}
                  onClose={() => setView('home')}
                  onAuthSuccess={handleAuthSuccess}
                />
              ) : (
                <>
                  {loading ? (
                    <div className="h-96 flex items-center justify-center text-gray-500">Loading Crazyy Games...</div>
                  ) : (
                    <>
                      {selectedCategory === "All" ? (
                        <>
                          <Hero />

                          {/* Sections 1-2 */}
                          {sections.slice(0, 2).map(s => renderGameGrid(s.games, s.title, s.emoji))}

                          {/* Banner Slot 1 */}
                          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                            <PromoBanner href="https://play2495.thopquiz.com/start" src={thopQuizBanner} alt="ThopQuiz" />
                            <PromoBanner href="https://play2495.pudugame.com/start" src={puduGameBanner} alt="PuduGame" />
                          </div>

                          {/* Sections 3-4 */}
                          {sections.slice(2, 4).map(s => renderGameGrid(s.games, s.title, s.emoji))}

                          {/* Categories Section */}
                          <section className="mb-20">
                            <h2 className="text-3xl font-[Orbitron] font-bold text-white mb-10 flex items-center gap-4">
                              <Sparkles className="text-blue" />
                              Browse by Category
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                              {categories.filter(c => c !== "All").map(cat => (
                                <CategoryCard key={cat} category={cat} onClick={setSelectedCategory} />
                              ))}
                            </div>
                          </section>

                          {/* Banner Slot 2 */}
                          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                            <PromoBanner href="https://play2495.thopquiz.com/start" src={thopQuizBanner} alt="ThopQuiz" />
                            <PromoBanner href="https://play2495.pudugame.com/start" src={puduGameBanner} alt="PuduGame" />
                          </div>

                          {/* Sections 5-6 */}
                          {sections.slice(4, 6).map(s => renderGameGrid(s.games, s.title, s.emoji))}

                          {/* Banner Slot 3 */}
                          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                            <PromoBanner href="https://play2495.thopquiz.com/start" src={thopQuizBanner} alt="ThopQuiz" />
                            <PromoBanner href="https://play2495.pudugame.com/start" src={puduGameBanner} alt="PuduGame" />
                          </div>

                          {/* Sections 7-8 */}
                          {sections.slice(6).map(s => renderGameGrid(s.games, s.title, s.emoji))}

                          {/* Banner Slot 4 */}
                          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                            <PromoBanner href="https://play2495.thopquiz.com/start" src={thopQuizBanner} alt="ThopQuiz" />
                            <PromoBanner href="https://play2495.pudugame.com/start" src={puduGameBanner} alt="PuduGame" />
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col gap-16">
                          {renderGameGrid(filteredGames, `${selectedCategory} Games`, "🎮")}
                          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                            <PromoBanner href="https://play2495.thopquiz.com/start" src={thopQuizBanner} alt="ThopQuiz" />
                            <PromoBanner href="https://play2495.pudugame.com/start" src={puduGameBanner} alt="PuduGame" />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </main>
        } />
        <Route path="/play/:id" element={<GamePlay games={games} categories={categories} />} />
        <Route path="/support/:type" element={<SupportPage />} />
        <Route path="/blogs" element={<BlogsList />} />
        <Route path="/blog/:id" element={<BlogPage />} />
        <Route path="/admin/blogs" element={<AdminPanel user={user} />} />
      </Routes>
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          navigate('/');
        }}
        categories={categories}
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;