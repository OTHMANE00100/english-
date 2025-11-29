import React from 'react';
import { BookOpen, User } from 'lucide-react';

interface HeaderProps {
  onProgressClick: () => void;
  onHomeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onProgressClick, onHomeClick }) => {
  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-red-800 text-white shadow-lg sticky top-0 z-50 border-b border-white/10 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-6xl mx-auto px-4 h-18 py-4 flex items-center justify-between">
        <button 
          onClick={onHomeClick}
          className="flex items-center gap-3 hover:opacity-90 transition-opacity group"
        >
          <div className="p-2 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col items-start">
             <span className="font-bold text-lg md:text-xl leading-none">ATMANE ZARKAOUI</span>
             <span className="text-xs md:text-sm text-blue-200 font-medium tracking-wider uppercase">English Master Challenge</span>
          </div>
        </button>
        
        <button 
          onClick={onProgressClick}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full transition-all text-sm font-medium shadow-sm hover:shadow-md"
        >
          <User className="w-4 h-4" />
          <span>My Progress</span>
        </button>
      </div>
    </header>
  );
};

export default Header;