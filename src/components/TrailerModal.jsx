import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function TrailerModal({ movie, onClose }) {
  if (!movie) return null;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-[1000] flex items-center justify-center p-4 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-[900px] aspect-video bg-black border border-text-main/10 rounded-xl relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          className="absolute top-4 right-4 bg-black/60 border border-white/10 hover:border-primary hover:bg-primary text-white w-9 h-9 rounded-full flex items-center justify-center transition-all hover:rotate-90 duration-300 cursor-pointer z-50"
          onClick={onClose} 
          aria-label="Close trailer"
        >
          <X size={18} />
        </button>

        {/* Embedded Iframe */}
        <iframe
          src={`https://www.youtube.com/embed/${movie.trailerId}?autoplay=1&rel=0`}
          title={`${movie.title} Trailer`}
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
