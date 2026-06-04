import React from 'react';
import { Play, Star } from 'lucide-react';

export default function MovieGrid({ title, movies, onMovieClick, id }) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="py-10 container mx-auto px-4 md:px-8" id={id}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-main relative pb-1 after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-10 after:bg-primary after:rounded-full font-display">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-2">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="group relative rounded-xl overflow-hidden bg-surface border border-text-main/10 shadow-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:rotate-[0.5deg] hover:border-primary hover:shadow-[0_12px_24px_rgba(0,0,0,0.35),0_0_15px_rgba(225,29,72,0.25)] cursor-pointer"
            onClick={() => onMovieClick(movie)}
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <img 
                src={movie.posterUrl} 
                alt={movie.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                loading="lazy" 
              />
              
              {/* Card Hover Detail Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-20">
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary hover:bg-white hover:text-primary text-white w-11 h-11 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 hover:scale-110 transition-all duration-300 ease-out z-30">
                  <Play size={18} className="fill-current" />
                </span>
                
                <div className="flex items-center gap-1 text-accent text-sm font-semibold mb-1">
                  <Star size={14} className="fill-accent" />
                  <span>{movie.rating.toFixed(1)}</span>
                </div>
                <h3 className="text-white text-base font-semibold leading-tight mb-1 truncate">{movie.title}</h3>
                <div className="flex justify-between text-xs text-zinc-300">
                  <span>{movie.releaseYear}</span>
                  <span>{movie.duration}</span>
                </div>
              </div>
            </div>

            {/* Static Information Footer */}
            <div className="p-3 transition-colors duration-200">
              <h3 className="text-sm font-semibold text-text-main truncate font-body">{movie.title}</h3>
              <div className="flex justify-between items-center text-xs text-text-muted mt-1 font-body">
                <span>{movie.releaseYear}</span>
                <div className="flex items-center gap-0.5 text-accent font-medium">
                  <Star size={12} className="fill-current" />
                  <span>{movie.rating.toFixed(1)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
