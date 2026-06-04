import React, { useState, useEffect } from 'react';
import { Search, Film, User, LogOut, Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onLoginClick,
  user,
  onLogout,
  theme,
  toggleTheme,
  setSelectedMovieDetail
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll for styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setSearchQuery('');
    if (setSelectedMovieDetail) setSelectedMovieDetail(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 h-[70px] z-50 flex items-center transition-all duration-300 ${
          scrolled 
            ? 'bg-surface/75 backdrop-blur-md border-b border-text-main/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center w-full">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 font-display text-2xl font-extrabold" onClick={() => handleTabClick('home')}>
            <Film size={26} className="text-primary" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-text-main to-primary">
              MovieHub
            </span>
          </a>

          {/* Nav Links - Desktop */}
          <ul className="hidden lg:flex items-center gap-8 list-none">
            {['home', 'movies', 'tv', 'trending', 'subscription'].map((tab) => (
              <li key={tab}>
                <a
                  href={`#${tab}`}
                  className={`font-medium text-text-muted hover:text-text-main relative py-1 transition-colors duration-200 capitalize after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-primary after:transition-all after:duration-200 ${
                    activeTab === tab && !searchQuery 
                      ? 'text-text-main after:w-full' 
                      : 'after:w-0 hover:after:w-full'
                  }`}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab === 'tv' ? 'TV Shows' : tab}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Search & Auth & Theme */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="text-text-muted hover:text-primary p-2 rounded-full transition-colors duration-200 hover:bg-text-main/5 flex items-center justify-center"
              aria-label="Toggle dark/light mode"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Search Input */}
            <div className="relative hidden sm:flex items-center">
              <input
                type="text"
                className="peer bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-1.5 rounded-full outline-none w-48 transition-all duration-300 focus:w-64 focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm font-body"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3.5 text-text-muted pointer-events-none peer-focus:text-primary transition-colors duration-200" size={16} />
            </div>

            {/* Auth status */}
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-text-main/5 border border-text-main/10 px-4 py-1.5 rounded-full cursor-pointer hover:bg-text-main/10 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-xs font-bold text-white uppercase">
                    {user.name[0]}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium text-text-main">{user.name}</span>
                </div>
                <button className="text-text-muted hover:text-primary flex items-center transition-colors duration-200" onClick={onLogout} title="Log Out">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button 
                className="flex items-center gap-2 bg-text-main/5 border border-text-main/10 text-text-main px-5 py-1.5 rounded-full font-medium transition-all duration-200 hover:bg-primary hover:border-primary hover:text-white hover:shadow-[0_0_12px_rgba(225,29,72,0.35)] cursor-pointer text-sm"
                onClick={onLoginClick}
              >
                <User size={16} />
                <span>Login</span>
              </button>
            )}

            {/* Mobile Menu Trigger */}
            <button 
              className="lg:hidden text-text-main p-1 hover:text-primary transition-colors" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu - Full Screen Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background z-[999] flex flex-col justify-center items-center gap-8 px-8 py-12 animate-in fade-in slide-in-from-top-4 duration-300">
          {/* Header Actions */}
          <div className="absolute top-6 right-6 flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="text-text-main hover:text-primary p-2 rounded-full transition-colors hover:bg-text-main/5 flex items-center justify-center"
              aria-label="Toggle dark/light mode"
            >
              {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            
            <button 
              className="text-text-main hover:text-primary p-2 rounded-full transition-colors hover:bg-text-main/5 flex items-center justify-center" 
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={26} />
            </button>
          </div>

          {/* Search */}
          <div className="relative flex items-center w-full max-w-[320px]">
            <input
              type="text"
              className="w-full bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-2.5 rounded-full outline-none focus:border-primary text-sm font-body"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3.5 text-text-muted pointer-events-none" size={18} />
          </div>

          {/* Links */}
          <ul className="flex flex-col gap-6 items-center text-center list-none">
            {['home', 'movies', 'tv', 'trending', 'subscription'].map((tab) => (
              <li key={tab}>
                <a
                  href={`#${tab}`}
                  className={`text-xl font-semibold transition-colors py-1 capitalize ${
                    activeTab === tab && !searchQuery 
                      ? 'text-primary' 
                      : 'text-text-muted hover:text-text-main'
                  }`}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab === 'tv' ? 'TV Shows' : tab}
                </a>
              </li>
            ))}
          </ul>

          {/* Auth in Mobile Drawer */}
          {user ? (
            <div className="flex flex-col gap-4 items-center w-full max-w-[320px] border-t border-text-main/10 pt-8 mt-4">
              <div className="flex items-center gap-2 bg-text-main/5 border border-text-main/10 px-6 py-2 rounded-full">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-xs font-bold text-white uppercase">
                  {user.name[0]}
                </div>
                <span className="text-sm font-semibold text-text-main">{user.name}</span>
              </div>
              <button 
                className="text-text-muted hover:text-primary flex items-center gap-2 font-medium transition-colors cursor-pointer"
                onClick={() => { onLogout(); setMobileMenuOpen(false); }}
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <button 
              className="flex items-center justify-center gap-2 bg-text-main/5 border border-text-main/10 text-text-main px-8 py-3 rounded-full font-semibold transition-all duration-200 hover:bg-primary hover:border-primary hover:text-white w-full max-w-[280px] mt-4 cursor-pointer text-sm"
              onClick={() => { onLoginClick(); setMobileMenuOpen(false); }}
            >
              <User size={18} />
              <span>Login</span>
            </button>
          )}
        </div>
      )}
    </>
  );
}
