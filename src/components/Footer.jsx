import React, { useState } from 'react';
import { Film, Send } from 'lucide-react';

export default function Footer({ setActiveTab, setSearchQuery }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleFooterLink = (tab) => {
    setActiveTab(tab);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface/20 border-t border-text-main/10 pt-16 pb-8 mt-20 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-8">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_2fr] gap-12 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 font-display text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-text-main to-primary">
              <Film size={26} className="text-primary stroke-primary" />
              <span>MovieHub</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-[320px] font-body">
              Your ultimate destination for discovering blockbuster trailers, trending movies, TV shows, and upcoming releases. Keep track of what you love, all in one sleek platform.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-text-main text-sm font-bold font-display uppercase tracking-wider">Explore</h4>
            <ul className="flex flex-col gap-2.5 list-none font-body">
              <li>
                <a href="#home" onClick={() => handleFooterLink('home')} className="text-text-muted text-sm hover:text-primary hover:pl-1 transition-all duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#movies" onClick={() => handleFooterLink('movies')} className="text-text-muted text-sm hover:text-primary hover:pl-1 transition-all duration-200">
                  Movies
                </a>
              </li>
              <li>
                <a href="#tvshows" onClick={() => handleFooterLink('tv')} className="text-text-muted text-sm hover:text-primary hover:pl-1 transition-all duration-200">
                  TV Shows
                </a>
              </li>
              <li>
                <a href="#trending" onClick={() => handleFooterLink('trending')} className="text-text-muted text-sm hover:text-primary hover:pl-1 transition-all duration-200">
                  Trending
                </a>
              </li>
            </ul>
          </div>

          {/* Legal / Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-text-main text-sm font-bold font-display uppercase tracking-wider">Support</h4>
            <ul className="flex flex-col gap-2.5 list-none font-body">
              <li><a href="#" className="text-text-muted text-sm hover:text-primary hover:pl-1 transition-all duration-200">Help Center</a></li>
              <li><a href="#" className="text-text-muted text-sm hover:text-primary hover:pl-1 transition-all duration-200">Terms of Use</a></li>
              <li><a href="#" className="text-text-muted text-sm hover:text-primary hover:pl-1 transition-all duration-200">Privacy Policy</a></li>
              <li><a href="#" className="text-text-muted text-sm hover:text-primary hover:pl-1 transition-all duration-200">Cookies</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="text-text-main text-sm font-bold font-display uppercase tracking-wider">Newsletter</h4>
            <p className="text-text-muted text-sm leading-relaxed font-body">
              Subscribe to get the latest cinematic news and updates sent straight to your inbox.
            </p>
            <form className="flex gap-2 w-full max-w-[360px]" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="bg-text-main/5 border border-text-main/10 text-text-main px-4 py-2 rounded-lg outline-none focus:border-primary text-sm flex-grow font-body"
                placeholder="Enter email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center cursor-pointer" aria-label="Subscribe">
                <Send size={15} />
              </button>
            </form>
            {subscribed && (
              <span className="text-xs text-emerald-500 font-medium font-body mt-1">
                🎉 Successfully subscribed to newsletter!
              </span>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-text-main/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 mt-8">
          <p className="text-text-dim text-xs font-body">
            &copy; {new Date().getFullYear()} MovieHub. All rights reserved. Made for presentation purposes.
          </p>

          <div className="flex items-center gap-5 text-text-dim">
            <a href="#" className="hover:text-primary transition-all hover:-translate-y-0.5 duration-200" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="hover:text-primary transition-all hover:-translate-y-0.5 duration-200" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" className="hover:text-primary transition-all hover:-translate-y-0.5 duration-200" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" className="hover:text-primary transition-all hover:-translate-y-0.5 duration-200" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
