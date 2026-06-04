import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MovieSlider from './components/MovieSlider';
import MovieGrid from './components/MovieGrid';
import TrailerModal from './components/TrailerModal';
import LoginModal from './components/LoginModal';
import SubscriptionPage from './components/SubscriptionPage';
import MovieDetailsPage from './components/MovieDetailsPage';
import Footer from './components/Footer';
import { moviesData } from './data/movies';
import { AlertCircle } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null); // Full viewport trailer modal
  const [selectedMovieDetail, setSelectedMovieDetail] = useState(null); // Separated movie detail page view
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Read theme from localStorage, default to dark
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      return next;
    });
  };

  // Sync theme with html root class for background transitions
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  // Scroll to top when selectedMovieDetail changes (movie clicked or backed to browse)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedMovieDetail]);

  // Filter movies based on active navigation tab (type = movie, tv, trending, etc.)
  const currentMedia = useMemo(() => {
    if (activeTab === 'home') return moviesData;
    if (activeTab === 'trending') return moviesData.filter((m) => m.category === 'trending');
    return moviesData.filter((m) => m.type === activeTab);
  }, [activeTab]);

  // Featured movie in Hero Banner
  const featuredMovie = useMemo(() => {
    if (activeTab === 'home') {
      return moviesData.find((m) => m.id === 'dune-2') || moviesData[0];
    } else if (activeTab === 'movies') {
      return moviesData.find((m) => m.id === 'dark-knight') || moviesData[0];
    } else if (activeTab === 'tv') {
      return moviesData.find((m) => m.id === 'stranger-things') || moviesData[0];
    } else {
      // Trending
      return moviesData.find((m) => m.category === 'trending') || moviesData[0];
    }
  }, [activeTab]);

  // Search filter
  const searchResults = useMemo(() => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();
    return moviesData.filter(
      (m) =>
        m.title.toLowerCase().includes(query) ||
        m.overview.toLowerCase().includes(query) ||
        m.genres.some((g) => g.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  // Categorized movie splits for rendering
  const trendingList = useMemo(() => {
    return currentMedia.filter((m) => m.category === 'trending');
  }, [currentMedia]);

  const popularList = useMemo(() => {
    return currentMedia.filter((m) => m.category === 'popular');
  }, [currentMedia]);

  const topRatedList = useMemo(() => {
    return currentMedia.filter((m) => m.category === 'top-rated');
  }, [currentMedia]);

  const upcomingList = useMemo(() => {
    const list = currentMedia.filter((m) => m.category === 'upcoming');
    if (list.length === 0) {
      return moviesData.filter((m) => m.category === 'upcoming');
    }
    return list;
  }, [currentMedia]);

  const handleLogout = () => {
    setUser(null);
  };

  const handleSubscribeSuccess = (planName) => {
    setUser((prev) => {
      if (!prev) {
        return { name: 'VIP Subscriber', email: 'subscriber@moviehub.com', isSubscribed: true, plan: planName };
      }
      return { ...prev, isSubscribed: true, plan: planName };
    });
  };

  // Route back to browse from details page
  const handleBackToBrowse = () => {
    setSelectedMovieDetail(null);
  };

  return (
    <div className="app flex flex-col min-h-screen bg-background text-text-main transition-colors duration-300">
      {/* Navbar Section */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onLoginClick={() => setIsLoginOpen(true)}
        user={user}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
        setSelectedMovieDetail={setSelectedMovieDetail}
      />

      <main className="flex-grow">
        {selectedMovieDetail ? (
          /* Sub-route: Render Separate Movie Details Page */
          <MovieDetailsPage
            movie={selectedMovieDetail}
            onBack={handleBackToBrowse}
            onPlayNow={setSelectedMovie} // Triggers full screen YouTube iframe Modal
          />
        ) : searchQuery ? (
          /* Search Results Overlay */
          <div className="pt-28 min-h-[60vh] flex flex-col">
            {searchResults.length > 0 ? (
              <MovieGrid
                title={`Search Results for "${searchQuery}"`}
                movies={searchResults}
                onMovieClick={setSelectedMovieDetail}
                id="search-results-grid"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-20 px-8 text-text-muted container mx-auto">
                <AlertCircle size={48} className="text-text-dim mb-4" />
                <h3 className="text-xl font-bold text-text-main mb-2 font-display">No Results Found</h3>
                <p className="text-sm font-body">We couldn't find any movies or TV shows matching "{searchQuery}".</p>
                <button 
                  className="mt-6 bg-text-main/5 border border-text-main/10 px-6 py-2 rounded-full text-text-main hover:bg-primary hover:border-primary hover:text-white transition-colors cursor-pointer text-sm font-semibold"
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        ) : activeTab === 'subscription' ? (
          /* Subscription Pricing View */
          <SubscriptionPage
            user={user}
            onSubscribeSuccess={handleSubscribeSuccess}
          />
        ) : (
          /* Standard Browsing Flow */
          <>
            {/* Hero Presentation */}
            <HeroBanner 
              movie={featuredMovie} 
              onWatchTrailer={setSelectedMovieDetail}
            />

            {/* If looking at all trending, render a single grid instead of sliders/rows */}
            {activeTab === 'trending' ? (
              <MovieGrid
                title="All Trending Hits"
                movies={trendingList}
                onMovieClick={setSelectedMovieDetail}
                id="grid-trending"
              />
            ) : (
              <>
                {/* Horizontal row slider for trending items */}
                <MovieSlider
                  title={`Trending ${activeTab === 'home' ? 'Titles' : activeTab === 'movies' ? 'Movies' : 'TV Shows'}`}
                  movies={trendingList}
                  onMovieClick={setSelectedMovieDetail}
                />

                {/* Popular Grid */}
                <MovieGrid
                  title={`Popular ${activeTab === 'home' ? 'Titles' : activeTab === 'movies' ? 'Movies' : 'TV Shows'}`}
                  movies={popularList}
                  onMovieClick={setSelectedMovieDetail}
                  id="grid-popular"
                />

                {/* Top Rated Grid */}
                <MovieGrid
                  title={`Top Rated ${activeTab === 'home' ? 'Titles' : activeTab === 'movies' ? 'Movies' : 'TV Shows'}`}
                  movies={topRatedList}
                  onMovieClick={setSelectedMovieDetail}
                  id="grid-toprated"
                />

                {/* Upcoming Grid */}
                <MovieGrid
                  title={`Upcoming ${activeTab === 'home' ? 'Releases' : activeTab === 'movies' ? 'Movies' : 'TV Shows'}`}
                  movies={upcomingList}
                  onMovieClick={setSelectedMovieDetail}
                  id="grid-upcoming"
                />
              </>
            )}
          </>
        )}
      </main>

      {/* Footer Section */}
      <Footer setActiveTab={setActiveTab} setSearchQuery={setSearchQuery} />

      {/* Full-screen Trailer Overlay Modal */}
      {selectedMovie && (
        <TrailerModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}

      {/* Auth Form Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(userData) => setUser(userData)}
      />
    </div>
  );
}

export default App;
