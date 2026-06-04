import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Star, Download, Play, Check, X, Calendar, Film } from 'lucide-react';

export default function MovieDetailsPage({ movie, onBack, onPlayNow }) {
  const [downloadProgress, setDownloadProgress] = useState(null); // null or 0-100
  const [downloadSpeed, setDownloadSpeed] = useState('');
  const [eta, setEta] = useState(0);
  const downloadTimer = useRef(null);

  // Hardcoded cast database
  const getCastDetails = (id) => {
    const castDb = {
      'lost': { director: 'J.J. Abrams', stars: 'Matthew Fox, Evangeline Lilly, Jorge Garcia' },
      'dark': { director: 'Baran bo Odar', stars: 'Louis Hofmann, Lisa Vicari, Oliver Masucci' },
      'stranger-things': { director: 'The Duffer Brothers', stars: 'Millie Bobby Brown, Winona Ryder, David Harbour' },
      'money-heist': { director: 'Álex Pina', stars: 'Álvaro Morte, Úrsula Corberó, Itziar Ituño' },
      'game-of-thrones': { director: 'David Benioff, D.B. Weiss', stars: 'Emilia Clarke, Kit Harington, Peter Dinklage' },
      'breaking-bad': { director: 'Vince Gilligan', stars: 'Bryan Cranston, Aaron Paul, Anna Gunn' },
      'chernobyl': { director: 'Craig Mazin', stars: 'Jared Harris, Stellan Skarsgård, Emily Watson' },
      'better-call-saul': { director: 'Vince Gilligan, Peter Gould', stars: 'Bob Odenkirk, Rhea Seehorn, Jonathan Banks' },
      'the-boys': { director: 'Eric Kripke', stars: 'Karl Urban, Jack Quaid, Antony Starr' },
      'severance': { director: 'Ben Stiller', stars: 'Adam Scott, Patricia Arquette, John Turturro' },
      'narcos': { director: 'José Padilha', stars: 'Wagner Moura, Boyd Holbrook, Pedro Pascal' },
      'black-mirror': { director: 'Charlie Brooker', stars: 'Jesse Plemons, Cristin Milioti, Bryce Dallas Howard' },
      'the-office': { director: 'Greg Daniels', stars: 'Steve Carell, John Krasinski, Jenna Fischer' },
      'rick-and-morty': { director: 'Dan Harmon, Justin Roiland', stars: 'Justin Roiland, Chris Parnell, Spencer Grammer' },
      'succession': { director: 'Jesse Armstrong', stars: 'Brian Cox, Jeremy Strong, Sarah Snook' },
      'friends': { director: 'David Crane, Marta Kauffman', stars: 'Jennifer Aniston, Courteney Cox, Matthew Perry' },
      'the-last-of-us': { director: 'Craig Mazin, Neil Druckmann', stars: 'Pedro Pascal, Bella Ramsey, Gabriel Luna' },
      'wednesday': { director: 'Tim Burton', stars: 'Jenna Ortega, Gwendoline Christie, Riki Lindhome' },
      'dune-2': { director: 'Denis Villeneuve', stars: 'Timothée Chalamet, Zendaya, Rebecca Ferguson' },
      'dark-knight': { director: 'Christopher Nolan', stars: 'Christian Bale, Heath Ledger, Gary Oldman' },
      'interstellar': { director: 'Christopher Nolan', stars: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain' },
      'spiderman-verse': { director: 'Bob Persichetti, Peter Ramsey', stars: 'Shameik Moore, Jake Johnson, Hailee Steinfeld' },
      'oppenheimer': { director: 'Christopher Nolan', stars: 'Cillian Murphy, Emily Blunt, Matt Damon' },
      'bladerunner-2049': { director: 'Denis Villeneuve', stars: 'Ryan Gosling, Harrison Ford, Ana de Armas' },
      'avatar-water': { director: 'James Cameron', stars: 'Sam Worthington, Zoe Saldana, Sigourney Weaver' },
      'gladiator-2': { director: 'Ridley Scott', stars: 'Paul Mescal, Pedro Pascal, Denzel Washington' },
      'inception': { director: 'Christopher Nolan', stars: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page' },
      'pulp-fiction': { director: 'Quentin Tarantino', stars: 'John Travolta, Uma Thurman, Samuel L. Jackson' },
      'the-matrix': { director: 'Lana Wachowski, Lilly Wachowski', stars: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss' },
      'shawshank-redemption': { director: 'Frank Darabont', stars: 'Tim Robbins, Morgan Freeman, Bob Gunton' },
      'parasite': { director: 'Bong Joon Ho', stars: 'Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong' },
      'avengers-endgame': { director: 'Anthony Russo, Joe Russo', stars: 'Robert Downey Jr., Chris Evans, Mark Ruffalo' },
      'joker': { director: 'Todd Phillips', stars: 'Joaquin Phoenix, Robert De Niro, Zazie Beetz' },
      'arcane': { director: 'Christian Linke, Alex Yee', stars: 'Hailee Steinfeld, Ella Purnell, Kevin Alejandro' }
    };
    return castDb[id] || { director: 'Unknown', stars: 'Various Cast Members' };
  };

  const cast = getCastDetails(movie.id);

  // Trigger simulated download sequence
  const startDownload = () => {
    setDownloadProgress(0);
    setDownloadSpeed('25.1 MB/s');
    setEta(12);

    let progress = 0;
    downloadTimer.current = setInterval(() => {
      progress += Math.floor(Math.random() * 6) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(downloadTimer.current);
      }
      setDownloadProgress(progress);
      
      const speed = (Math.random() * 8 + 22).toFixed(1);
      setDownloadSpeed(`${speed} MB/s`);
      
      const remainingPct = 100 - progress;
      const secondsLeft = Math.ceil(remainingPct / 8);
      setEta(secondsLeft);
    }, 300);
  };

  const cancelDownload = () => {
    if (downloadTimer.current) {
      clearInterval(downloadTimer.current);
    }
    setDownloadProgress(null);
  };

  useEffect(() => {
    return () => {
      if (downloadTimer.current) clearInterval(downloadTimer.current);
    };
  }, []);

  return (
    <div className="pt-24 pb-12 container mx-auto px-4 md:px-8 min-h-screen relative animate-in fade-in duration-500">
      {/* Back Button */}
      <button 
        className="inline-flex items-center gap-2 text-text-muted hover:text-primary font-semibold mb-8 transition-all hover:-translate-x-1 duration-200 cursor-pointer"
        onClick={onBack}
      >
        <ArrowLeft size={18} />
        <span>Back to Browse</span>
      </button>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-12 mb-16">
        {/* Left Column: Poster & CTA */}
        <div className="flex flex-col gap-6 max-w-[300px] mx-auto md:mx-0 w-full">
          <img 
            src={movie.posterUrl} 
            alt={movie.title} 
            className="w-full rounded-2xl border border-text-main/10 shadow-xl shadow-black/40"
          />
          
          <div className="flex flex-col gap-3">
            <button 
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white py-3.5 rounded-lg font-bold transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/25 cursor-pointer"
              onClick={() => onPlayNow(movie)}
            >
              <Play size={18} className="fill-white" />
              <span>Play Now</span>
            </button>
            
            <button 
              className="w-full flex items-center justify-center gap-2 bg-text-main/5 border border-text-main/10 text-text-main hover:bg-primary/10 hover:border-primary hover:text-primary py-3.5 rounded-lg font-bold transition-all hover:-translate-y-0.5 cursor-pointer"
              onClick={startDownload} 
              disabled={downloadProgress !== null}
            >
              <Download size={18} />
              <span>{downloadProgress !== null ? 'Downloading...' : 'Download'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Full Details */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl md:text-5xl font-extrabold text-text-main leading-tight tracking-tight font-display">
              {movie.title}
            </h1>
            <div className="flex items-center flex-wrap gap-4 text-sm text-text-muted font-body">
              <span>{movie.releaseYear}</span>
              <span>{movie.duration}</span>
              <span className="border border-primary text-text-main px-2 py-0.5 rounded text-xs uppercase font-bold">
                {movie.type === 'tv' ? 'TV Series' : 'Movie'}
              </span>
              <div className="flex gap-2 flex-wrap">
                {movie.genres.map((genre) => (
                  <span key={genre} className="bg-text-main/5 border border-text-main/10 px-2.5 py-0.5 rounded text-xs">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Panel */}
          <div className="grid grid-cols-3 gap-6 bg-surface border border-text-main/10 p-5 rounded-xl">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-text-dim uppercase tracking-wider font-semibold">Rating</span>
              <span className="text-base md:text-lg font-bold text-accent flex items-center gap-1">
                <Star size={16} className="fill-accent" />
                <span>{movie.rating.toFixed(1)}/10</span>
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-text-dim uppercase tracking-wider font-semibold">Viewer Approval</span>
              <span className="text-base md:text-lg font-bold text-emerald-500">
                {Math.floor(movie.rating * 10 + (10 - movie.rating))}%
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-text-dim uppercase tracking-wider font-semibold">Votes</span>
              <span className="text-sm md:text-base font-bold text-text-main">
                {(movie.rating * 1234).toFixed(0)} Reviews
              </span>
            </div>
          </div>

          {/* Overview */}
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-bold text-text-main font-display">Overview</h3>
            <p className="text-text-muted leading-relaxed font-body">{movie.overview}</p>
          </div>

          {/* Cast */}
          <div className="border-t border-text-main/10 pt-6 flex flex-col gap-2 font-body text-sm md:text-base">
            <p>
              <strong className="text-text-main">Director:</strong>{' '}
              <span className="text-text-muted">{cast.director}</span>
            </p>
            <p>
              <strong className="text-text-main">Starring:</strong>{' '}
              <span className="text-text-muted">{cast.stars}</span>
            </p>
          </div>

          {/* YouTube Trailer */}
          <div className="border-t border-text-main/10 pt-6 flex flex-col gap-4">
            <h3 className="text-xl font-bold text-text-main font-display">Watch Official Trailer</h3>
            <div className="w-full max-w-[640px] aspect-video rounded-xl overflow-hidden border border-text-main/10 bg-black shadow-lg">
              <iframe
                src={`https://www.youtube.com/embed/${movie.trailerId}?rel=0`}
                title={`${movie.title} Trailer`}
                className="w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* Simulated Download Progress Modal */}
      {downloadProgress !== null && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[1000] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="w-full max-w-[440px] p-8 bg-surface border border-text-main/10 rounded-2xl text-center flex flex-col gap-6 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-text-main font-display">
                {downloadProgress === 100 ? 'Download Completed' : 'Downloading Title'}
              </h3>
              {downloadProgress === 100 && (
                <button 
                  onClick={() => setDownloadProgress(null)}
                  className="text-text-muted hover:text-primary transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <p className="text-text-muted text-sm text-left font-body">
              {movie.title} ({movie.duration})
            </p>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-text-main/10 rounded-full overflow-hidden relative">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-100 ease-out shadow-[0_0_10px_rgba(225,29,72,0.4)]" 
                style={{ width: `${downloadProgress}%` }} 
              />
            </div>

            <div className="flex justify-between text-xs text-text-muted font-body">
              {downloadProgress < 100 ? (
                <>
                  <span>{downloadProgress}% completed</span>
                  <div className="flex gap-4">
                    <span>{downloadSpeed}</span>
                    <span>{eta}s remaining</span>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2 text-emerald-500 font-semibold w-full justify-center mt-2">
                  <Check size={18} />
                  <span>Success! Saved to Offline Library</span>
                </div>
              )}
            </div>

            {downloadProgress < 100 && (
              <button 
                className="flex items-center justify-center gap-2 bg-text-main/5 border border-text-main/10 text-text-main hover:bg-primary hover:border-primary hover:text-white px-6 py-2.5 rounded-lg font-semibold w-fit mx-auto mt-2 cursor-pointer text-xs" 
                onClick={cancelDownload}
              >
                Cancel Download
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
