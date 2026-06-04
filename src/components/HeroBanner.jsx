import React from 'react';
import { Play, Info, Star } from 'lucide-react';

export default function HeroBanner({ movie, onWatchTrailer }) {
  if (!movie) return null;

  return (
    <header className="relative h-[80vh] md:h-[85vh] w-full flex items-center overflow-hidden bg-black">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-10 w-full h-full">
        <img
          src={movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover opacity-45 md:opacity-50 animate-slow-zoom"
          loading="eager"
        />
        {/* Double gradient overlay for seamless blending */}
        <div className="hero-gradient-overlay" />
      </div>

      {/* Content Overlay */}
      <div className="container mx-auto px-4 md:px-8 w-full">
        <div className="relative z-30 w-full max-w-[800px] pt-24 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-1.5 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Star size={11} className="fill-white stroke-white" />
            <span>Top Featured</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main leading-tight mb-4 tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            {movie.title}
          </h1>

          <div className="flex items-center flex-wrap gap-4 mb-6 text-sm md:text-base">
            {/* Rating */}
            <div className="flex items-center gap-1 text-accent font-semibold">
              <Star size={16} className="fill-accent" />
              <span>{movie.rating.toFixed(1)}/10</span>
            </div>

            {/* Year & Duration */}
            <span className="text-text-muted">{movie.releaseYear}</span>
            <span className="text-text-muted">{movie.duration}</span>

            {/* Type badge */}
            <span className="border border-primary text-text-main px-2 py-0.5 rounded text-xs uppercase font-bold">
              {movie.type === 'tv' ? 'TV Series' : 'Movie'}
            </span>

            {/* Genres */}
            <div className="flex gap-2 flex-wrap">
              {movie.genres.map((genre) => (
                <span key={genre} className="bg-text-main/5 border border-text-main/10 px-2.5 py-0.5 rounded text-xs text-text-muted">
                  {genre}
                </span>
              ))}
            </div>
          </div>

          <p className="text-sm md:text-base text-text-muted mb-8 leading-relaxed max-w-[650px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
            {movie.overview}
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <button 
              className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-7 py-3 rounded-lg font-bold text-sm md:text-base shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-primary/40 duration-200 cursor-pointer"
              onClick={() => onWatchTrailer(movie)}
            >
              <Play size={18} className="fill-white" />
              <span>Watch Trailer</span>
            </button>
            <button
              className="flex items-center gap-2 bg-text-main/5 border border-text-main/10 text-text-main hover:bg-text-main/10 px-7 py-3 rounded-lg font-bold text-sm md:text-base transition-all hover:-translate-y-0.5 duration-200 cursor-pointer"
              onClick={() => {
                const section = document.getElementById('trending-section') || document.getElementById('grid-popular');
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <Info size={18} />
              <span>Explore Titles</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
