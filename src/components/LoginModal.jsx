import React, { useState, useEffect } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  // Reset fields on modal open/close
  useEffect(() => {
    if (isOpen) {
      setEmail('');
      setPassword('');
      setName('');
      setError('');
      setIsSignUp(false);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (isSignUp && !name)) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const mockUser = {
      name: isSignUp ? name : email.split('@')[0],
      email: email,
    };

    onLoginSuccess(mockUser);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-[1000] flex items-center justify-center p-6 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-[420px] p-8 bg-surface border border-text-main/10 rounded-2xl relative shadow-2xl animate-in zoom-in-95 duration-300" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Modal */}
        <button 
          className="absolute top-4 right-4 text-text-muted hover:text-primary transition-colors cursor-pointer p-1 rounded-full hover:bg-text-main/5"
          onClick={onClose} 
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-text-main font-display">{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
          <p className="text-text-muted text-xs font-body mt-1">{isSignUp ? 'Join MovieHub to track your watchlists' : 'Login to stream trailers and rate movies'}</p>
        </div>

        {/* Form Body */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {error && (
            <div className="text-primary text-xs text-center bg-primary/10 p-2.5 rounded-lg border border-primary/25 font-body">
              {error}
            </div>
          )}

          {isSignUp && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-muted">Full Name</label>
              <div className="relative flex items-center">
                <User size={16} className="absolute left-3 text-text-dim" />
                <input
                  type="text"
                  className="w-full bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-2.5 rounded-lg outline-none focus:border-primary text-sm font-body focus:ring-1 focus:ring-primary/20"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-text-muted">Email Address</label>
            <div className="relative flex items-center">
              <Mail size={16} className="absolute left-3 text-text-dim" />
              <input
                type="email"
                className="w-full bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-2.5 rounded-lg outline-none focus:border-primary text-sm font-body focus:ring-1 focus:ring-primary/20"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-text-muted">Password</label>
            <div className="relative flex items-center">
              <Lock size={16} className="absolute left-3 text-text-dim" />
              <input
                type="password"
                className="w-full bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-2.5 rounded-lg outline-none focus:border-primary text-sm font-body focus:ring-1 focus:ring-primary/20"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-bold shadow-lg shadow-primary/25 cursor-pointer mt-2 text-sm">
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        {/* Toggle */}
        <div className="text-center mt-5 text-xs text-text-muted font-body">
          <span>{isSignUp ? 'Already have an account?' : "Don't have an account?"}</span>
          <button 
            type="button" 
            className="text-primary font-semibold ml-1 hover:underline cursor-pointer"
            onClick={() => { setIsSignUp(!isSignUp); setError(''); }}
          >
            {isSignUp ? 'Sign In' : 'Sign Up Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
