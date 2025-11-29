import React from 'react';
import { LEVELS } from '../constants';
import { LevelConfig, UserProgress } from '../types';
import { Star, Trophy, ArrowRight, Lock } from 'lucide-react';

interface LevelSelectorProps {
  onSelectLevel: (level: LevelConfig) => void;
  progress: UserProgress;
}

const LevelSelector: React.FC<LevelSelectorProps> = ({ onSelectLevel, progress }) => {
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-white mb-3 drop-shadow-md">Select Your Level</h2>
        <p className="text-blue-100 text-lg font-light">Start your journey to English mastery</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {LEVELS.map((level) => {
          const levelStats = progress.levelProgress[level.id] || { correct: 0, total: 0 };
          const accuracy = levelStats.total > 0 
            ? Math.round((levelStats.correct / levelStats.total) * 100) 
            : 0;
            
          return (
            <button
              key={level.id}
              onClick={() => onSelectLevel(level)}
              className="relative overflow-hidden flex flex-col text-left bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 hover:border-blue-400 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 p-6 group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="w-24 h-24 text-blue-900" />
              </div>

              <div className="flex justify-between items-start w-full mb-3 z-10">
                <span className="bg-gradient-to-r from-blue-700 to-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-sm">
                  Level {level.id}
                </span>
                {levelStats.total > 0 && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>{accuracy}% Mastered</span>
                  </div>
                )}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors z-10">
                {level.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2 mb-6 line-clamp-3 z-10 leading-relaxed font-medium">
                {level.description}
              </p>
              
              <div className="mt-auto pt-4 border-t border-gray-200/60 w-full flex items-center justify-between text-sm text-blue-700 font-bold z-10 group-hover:text-blue-800">
                <span>Start Practice</span>
                <div className="bg-blue-50 p-2 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelector;